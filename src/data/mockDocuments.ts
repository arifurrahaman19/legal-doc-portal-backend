import { LegalDocument } from "../types/document.types";

export const mockLegalDocuments: LegalDocument[] = [
	{
		id: "1",
		title: "Employment Agreement - Software Engineer",
		type: "employment",
		content:
			"This Employment Agreement is entered into as of January 15, 2024, between TechCorp Inc. and John Doe. The Employee agrees to perform duties as a Senior Software Engineer, including but not limited to: developing scalable applications, code reviews, and mentoring junior developers. Compensation: $150,000 annually with benefits including health insurance, 401(k) matching, and 20 days PTO.",
		summary: "Full-time employment contract for software engineer position with competitive salary and comprehensive benefits package.",
		keywords: ["employment", "software", "salary", "benefits", "tech"],
		createdAt: new Date("2024-01-15"),
		updatedAt: new Date("2024-01-15"),
	},
	{
		id: "2",
		title: "Non-Disclosure Agreement - Product Development",
		type: "nda",
		content:
			"This Mutual Non-Disclosure Agreement is made effective as of March 3, 2024, by and between InnovateTech LLC and DesignStudio Partners. Both parties agree to protect confidential information related to the development of a new mobile application, including source code, user data analytics, marketing strategies, and product roadmaps. Term: 3 years from the effective date.",
		summary: "Bilateral NDA protecting proprietary information for collaborative mobile app development project.",
		keywords: ["nda", "confidential", "mobile app", "intellectual property", "partnership"],
		createdAt: new Date("2024-03-03"),
		updatedAt: new Date("2024-03-03"),
	},
	{
		id: "3",
		title: "Commercial Lease Agreement - Office Space",
		type: "lease",
		content:
			"Lease Agreement for commercial property located at 456 Business Plaza, Suite 200. Term: 5 years commencing April 1, 2024. Monthly rent: $8,500 with annual 3% increase. Tenant responsible for utilities, internet, and janitorial services. Landlord maintains HVAC, structural repairs, and common areas. Security deposit: $25,500 (3 months rent).",
		summary: "5-year commercial office lease with escalating rent and defined maintenance responsibilities.",
		keywords: ["lease", "commercial", "office", "rent", "property"],
		createdAt: new Date("2024-02-20"),
		updatedAt: new Date("2024-02-20"),
	},
];
