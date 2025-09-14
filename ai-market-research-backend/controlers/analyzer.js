import fs from "fs";
import pdfParse from "pdf-parse";
import mammoth from "mammoth";
import XLSX from "xlsx";
import { Pinecone } from "@pinecone-database/pinecone";
import path from "path";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
import { v4 as uuidv4 } from 'uuid';
import dotenv from 'dotenv'
dotenv.config()

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const embeddingModel = genAI.getGenerativeModel({ model: "embedding-001" });
const pc = new Pinecone({ 
  apiKey: process.env.PINECONE_API_KEY,
  maxRetries: 5 
});
const financeDocs = pc.index("finance-docs");

export const getEmbedding = async (text) => {
  const result = await embeddingModel.embedContent(text);
  return result.embedding.values; 
};

export const uploadFile = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: "File is required" });
    }

    try {
        const filePath = path.resolve(req.file.path);
        const originalName = req.file.originalname;

        console.log(`Processing file: ${filePath} (${originalName})`);

        // extract text
        const text = await extractText(filePath, originalName);

        // split into chunks
        const splitter = new RecursiveCharacterTextSplitter({
            chunkSize: 1000,
            chunkOverlap: 200,
        });
        const docs = await splitter.createDocuments([text]);

        // generate embeddings
        const vectors = [];
        for (let i = 0; i < docs.length; i++) {
            const embedding = await getEmbedding(docs[i].pageContent);
            vectors.push({
                id: uuidv4(),
                values: embedding,
                metadata: {
                    text: docs[i].pageContent,
                    file: originalName
                }
            });
        }

        // store in Pinecone
        await financeDocs.upsert(vectors);

        return res.status(200).json({
            message: "File processed successfully",
            file: originalName,
            chunks: docs.length,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message,
        });
    }
};

const extractText = async (filePath, originalName) => {
  const name = originalName.toLowerCase();

  try {
    if (name.endsWith(".pdf")) {
      const pdfBuffer = new Uint8Array(fs.readFileSync(filePath));
      const data = await pdfParse(pdfBuffer);
      return data.text;
    } else if (name.endsWith(".docx")) {
      const result = await mammoth.extractRawText({ path: filePath });
      return result.value;
    } else if (name.endsWith(".xlsx") || name.endsWith(".xls")) {
      const workbook = XLSX.readFile(filePath);
      let text = "";
      workbook.SheetNames.forEach((sheet) => {
        text += XLSX.utils.sheet_to_csv(workbook.Sheets[sheet]);
      });
      return text;
    } else if (name.endsWith(".txt")) {
      return fs.readFileSync(filePath, "utf-8");
    } else {
      throw new Error("Unsupported file type");
    }
  } catch (err) {
    if (name.endsWith(".pdf")) {
      throw new Error(`PDF parse error: ${err.message}`);
    }
    throw err;
  }
};

export const queryDocs = async (req, res) => {
  const { question } = req.body;
  if(!question){
    return res.status(400).json({ error: "Question is required" });
  }

  try {
    // embed user question
    const queryEmbedding = await getEmbedding(question);

    // search Pinecone for similar chunks
    const searchResponse = await financeDocs.query({
      vector: queryEmbedding,
      topK: 5,               
      includeMetadata: true
    });

    // collect retrieved text chunks
    const retrivedChunks = searchResponse.matches?.map(m => m.metadata.text) || [];

    // pass data to gemini
    const context = retrivedChunks.join("\n\n");
    const prompt = `
    You are a financial assistant. Use the following context from financial documents to answer the question.
    Question: ${question}
    Context: ${context}
    Answer clearly, cite numbers exactly as in the context, and if possible mention the source file name.
    `;
    const model = genAI.getGenerativeModel({ model:"gemini-1.5-flash-8b" });
    const result = await model.generateContent(prompt);
    let answer = result.response.candidates[0].content.parts[0].text;
    answer = answer.replace(/\n+/g, " ").trim(); 

    return res.status(200).json({
      question,
      answer,
    });
  } catch (error) {
      return res.status(500).json({
        message: "Internal server error",
        error: error.message,
      });
  }
};