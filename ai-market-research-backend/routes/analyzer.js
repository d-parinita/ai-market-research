import express from 'express'
import multer from "multer";
import { queryDocs, uploadFile } from '../controlers/analyzer.js';
const router = express.Router();
const upload = multer({ dest: "uploads/" }); // temp folder

router.post("/upload", upload.single("file"), uploadFile);
router.post("/analyze", queryDocs)

export default router;