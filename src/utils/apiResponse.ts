import { ERRORS } from "@/constants/errors";
import { ApiResponse, ErrorResponse } from "@/types/api.types";
import { Response } from "express";

type SendSuccessOptions<T> = {
	res: Response;
	message: string;
	result?: T;
	statusCode?: number;
};

export const sendSuccess = <T>(data: SendSuccessOptions<T>): void => {
	const { result, res, message = "Success", statusCode = 200 } = data;
	const response: ApiResponse<T> = {
		success: true,
		status: statusCode,
		message,
		...(result && { result }),
	};

	res.status(statusCode).json(response);
};

export const createError = (statusCode: number, message: string, code?: string, details?: unknown): ErrorResponse => ({
	statusCode,
	message,
	code,
	details,
});

export const sendError = (res: Response, error: Error | ErrorResponse, defaultMessage: string = "Something went wrong"): void => {
	const statusCode = "statusCode" in error ? error.statusCode : 500;
	const code = "code" in error ? error.code : undefined;
	const details = "details" in error ? error.details : undefined;
	const message = error.message || defaultMessage;

	const response: ApiResponse<null> = {
		success: false,
		message,
		error: {
			code,
			message,
			...(details ? { details } : {}),
		},
	};

	res.status(statusCode).json(response);
};

export const errors = {
	badRequest: (message: string, code?: string, details?: unknown) => createError(400, message, code || ERRORS.BAD_REQUEST || "BAD_REQUEST", details),
	unauthorized: (message: string, code?: string, details?: unknown) => createError(401, message, code || ERRORS.UNAUTHORIZED || "UNAUTHORIZED", details),
	forbidden: (message: string, code?: string, details?: unknown) => createError(403, message, code || ERRORS.FORBIDDEN || "FORBIDDEN", details),
	notFound: (message: string, code?: string, details?: unknown) => createError(404, message, code || ERRORS.NOT_FOUND || "NOT_FOUND", details),
	conflict: (message: string, code?: string, details?: unknown) => createError(409, message, code || ERRORS.CONFLICT || "CONFLICT", details),
	validation: (message: string, details?: unknown) => createError(422, message, ERRORS.VALIDATION_ERROR || "VALIDATION_ERROR", details),
	internal: (message: string = "Internal server error", code?: string, details?: unknown) => createError(500, message, code || ERRORS.INTERNAL_ERROR || "INTERNAL_ERROR", details),
};
