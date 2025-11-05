import { ERRORS } from "@/constants/errors";
import { sendError } from "@/utils/apiResponse";
import { NextFunction, Request, Response } from "express";
import { z, ZodError } from "zod";

export interface ValidatedRequest<T = unknown> extends Request {
	validatedData: T;
	parsedQuery?: Record<string, unknown>;
}

interface ValidationSchema {
	body?: z.ZodTypeAny;
	query?: z.ZodTypeAny;
	params?: z.ZodTypeAny;
}

interface NormalizedQuery {
	[key: string]: string | string[] | undefined;
}

function normalizeQueryParams(query: Record<string, unknown>): NormalizedQuery {
	const normalized: NormalizedQuery = {};
	for (const [key, value] of Object.entries(query)) {
		if (key.endsWith("[]")) {
			const normalizedKey = key.slice(0, -2);
			normalized[normalizedKey] = Array.isArray(value) ? value : [value];
		} else {
			normalized[key] = value as string | string[] | undefined;
		}
	}
	return normalized;
}

export function validateData<T extends z.ZodTypeAny | ValidationSchema>(schema: T) {
	return (req: Request, res: Response, next: NextFunction): void => {
		try {
			let validatedData: Record<string, unknown> = {};
			if (typeof schema === "object" && ("body" in schema || "query" in schema || "params" in schema)) {
				const validationSchema = schema as ValidationSchema;

				if (validationSchema.body) {
					const bodyData = validationSchema.body.parse(req.body) as Record<string, unknown>;
					validatedData = { ...validatedData, ...bodyData };
				}

				if (validationSchema.query) {
					let query = req.query;
					if (req.method === "GET" && Object.keys(query).length > 0) {
						query = normalizeQueryParams(query);
					}
					const queryData = validationSchema.query.parse(query) as Record<string, unknown>;
					validatedData = { ...validatedData, ...queryData };
				}

				if (validationSchema.params) {
					const paramsData = validationSchema.params.parse(req.params) as Record<string, unknown>;
					validatedData = { ...validatedData, ...paramsData };
				}
			} else {
				const body = req.body;
				let query = req.query;
				const params = req.params;

				if (req.method === "GET" && Object.keys(query).length > 0) {
					query = normalizeQueryParams(query);
				}

				const dataForValidation: Record<string, unknown> = {
					...body,
					...params,
					...query,
				};

				validatedData = (schema as z.ZodTypeAny).parse(dataForValidation) as Record<string, unknown>;
			}

			const validatedReq = req as ValidatedRequest<typeof validatedData>;
			validatedReq.validatedData = validatedData;
			next();
		} catch (error) {
			if (error instanceof ZodError) {
				const fieldErrors = error.issues.reduce((acc: Record<string, string>, curr) => {
					const field = curr.path.join(".") || "general";
					acc[field] = curr.message;
					return acc;
				}, {});
				const validationError = {
					statusCode: 400,
					message: ERRORS.INVALID_DATA,
					code: ERRORS.VALIDATION_ERROR,
					details: fieldErrors,
				};
				sendError(res, validationError, "Validation failed");
			} else {
				sendError(res, error as Error, "Internal Server Error");
			}
		}
	};
}
