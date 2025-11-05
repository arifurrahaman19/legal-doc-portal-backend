import { mockLegalDocuments } from "@/data/mockDocuments";
import { GenerateDocInput } from "@/schemas/legalDocValidation";
import { GeneratedDocumentResponse, LegalDocument, RelatedDocumentDTO } from "@/types/document.types";

export const generateLegalDocument = async (input: GenerateDocInput): Promise<GeneratedDocumentResponse> => {
	const { query } = input;

	const queryLower = query.toLowerCase();
	const matchedDocs = mockLegalDocuments.filter((doc) => doc.title.toLowerCase().includes(queryLower) || doc.keywords.some((k) => k.includes(queryLower)));

	if (matchedDocs.length > 0) {
		const relatedDocuments: RelatedDocumentDTO[] = [];
		let summary = "";

		matchedDocs.forEach((doc, index) => {
			relatedDocuments.push({
				id: doc.id,
				title: doc.title,
				type: doc.type,
				summary: doc.summary,
				keywords: doc.keywords,
			});
			summary += `(${index + 1}) ${doc.summary}`;
		});

		return {
			summary: `Summary for "${query}": ${summary}`,
			relatedDocuments,
			timestamp: new Date().toISOString(),
		};
	}

	return {
		summary: `No exact match found for "${query}". This appears to be a unique legal query.`,
		relatedDocuments: [],
		timestamp: new Date().toISOString(),
	};
};

export const getAllDocuments = async (): Promise<LegalDocument[]> => {
	return mockLegalDocuments;
};

export const searchDocuments = (keyword: string): LegalDocument[] => {
	const keywordLower = keyword.toLowerCase();
	return mockLegalDocuments.filter((doc) => doc.keywords.some((k) => k.toLowerCase().includes(keywordLower)) || doc.title.toLowerCase().includes(keywordLower) || doc.summary.toLowerCase().includes(keywordLower));
};
