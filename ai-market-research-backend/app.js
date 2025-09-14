
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import analyser from "./routes/analyzer.js"

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors())

// routes
app.use("/api", analyser)

const PORT = 8000 || process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})
