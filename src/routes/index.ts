import express from "express";
import legalDoc from "./api/legalDoc.routes";

let router = express.Router();

router.use("/", legalDoc);

export default router;
