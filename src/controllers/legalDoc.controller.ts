import { ValidatedRequest } from "@/middleware/validationMiddleware";
import { GenerateDocInput } from "@/schemas/legalDocValidation";
import { generateLegalDocument, getAllDocuments, searchDocuments } from "@/services/legalDoc.service";
import { GeneratedDocumentResponse, LegalDocument } from "@/types/document.types";
import { sendError, sendSuccess } from "@/utils/apiResponse";
import { Request, Response } from "express";

export const generateLegalDoc = async (req: Request, res: Response): Promise<void> => {
	try {
		const validatedData = (req as ValidatedRequest<GenerateDocInput>).validatedData;
		const result: GeneratedDocumentResponse = await generateLegalDocument(validatedData);

		sendSuccess({
			res,
			message: "Legal document summary generated successfully",
			result,
			statusCode: 200,
		});
	} catch (error) {
		sendError(res, error as Error, "Failed to generate legal document summary");
	}
};

export const getAllLegalDocs = async (req: Request, res: Response): Promise<void> => {
	try {
		const documents: LegalDocument[] = await getAllDocuments();

		sendSuccess<LegalDocument[]>({
			res,
			message: "Legal documents retrieved successfully",
			result: documents,
			statusCode: 200,
		});
	} catch (error) {
		sendError(res, error as Error, "Failed to retrieve legal documents");
	}
};

export const searchLegalDocs = async (req: Request, res: Response): Promise<void> => {
	try {
		const { keyword } = req.query;
		const documents: LegalDocument[] = searchDocuments(keyword as string);
		sendSuccess<LegalDocument[]>({
			res,
			message: `Found ${documents.length} documents matching "${keyword}"`,
			result: documents,
			statusCode: 200,
		});
	} catch (error) {
		sendError(res, error as Error, "Failed to search legal documents");
	}
};
