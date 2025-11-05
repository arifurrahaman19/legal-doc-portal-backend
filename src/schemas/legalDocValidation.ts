import { z } from "zod";

export const generateSchema = {
	body: z.object({
		query: z.string().min(3, "Query must be at least 3 characters").max(500, "Query must be less than 500 characters").trim(),
	}),
};

export const searchSchema = {
	query: z.object({
		keyword: z.string().max(100, "Keyword must be less than 100 characters").trim(),
		page: z.number().int().positive().optional().default(1),
		limit: z.number().int().positive().max(100).optional().default(10),
	}),
};

export type GenerateDocInput = z.infer<typeof generateSchema.body>;
export type SearchDocInput = z.infer<typeof searchSchema.query>;
