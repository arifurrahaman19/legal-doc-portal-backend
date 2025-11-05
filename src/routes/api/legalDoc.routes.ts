import { generateLegalDoc, getAllLegalDocs, searchLegalDocs } from "@/controllers/legalDoc.controller";
import { validateData } from "@/middleware/validationMiddleware";
import { generateSchema, searchSchema } from "@/schemas/legalDocValidation";
import express from "express";

let router = express.Router();

router.post("/generate", validateData(generateSchema), generateLegalDoc);
router.get("/documents", getAllLegalDocs);
router.get("/search", validateData(searchSchema), searchLegalDocs);

export default router;
