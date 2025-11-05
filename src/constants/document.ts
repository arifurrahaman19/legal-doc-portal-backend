import { DocumentType } from "@/types/document.types";

export const DOCUMENT_TYPES: Record<string, DocumentType> = {
	EMPLOYMENT: "employment",
	NDA: "nda",
	LEASE: "lease",
	CONTRACT: "contract",
	IP: "ip",
	PRIVACY: "privacy",
	PARTNERSHIP: "partnership",
	SLA: "sla",
	TERMS: "terms",
} as const;

export const DOCUMENT_TYPE_LABELS: Record<DocumentType, string> = {
	employment: "Employment Agreement",
	nda: "Non-Disclosure Agreement",
	lease: "Lease Agreement",
	contract: "Contract",
	ip: "Intellectual Property",
	privacy: "Privacy Policy",
	partnership: "Partnership Agreement",
	sla: "Service Level Agreement",
	terms: "Terms of Service",
};
