# AI Market Research Platform

A comprehensive AI-powered market research platform that allows users to upload financial documents and analyze them using advanced AI technology. The platform consists of a Node.js backend with AI integration and a modern Next.js frontend.

## 🚀 Features

### Backend (Node.js + Express)
- **Document Processing**: Support for PDF, DOCX, XLSX, and TXT files
- **AI Integration**: Google Gemini AI for document analysis
- **Vector Database**: Pinecone for document embedding and similarity search
- **Text Processing**: LangChain for document chunking and processing
- **File Upload**: Multer for handling file uploads

### Frontend (Next.js + TypeScript)
- **Modern UI**: Built with Tailwind CSS and responsive design
- **File Upload**: Drag-and-drop interface with progress indicators
- **AI Chat Interface**: Real-time chat for document queries
- **Error Handling**: Comprehensive error handling and user feedback
- **Dark Mode**: Built-in dark mode support

## 🏗️ Architecture

```
ai-market-research/
├── ai-market-research-backend/     # Node.js backend
│   ├── controlers/                 # API controllers
│   ├── routes/                     # API routes
│   ├── uploads/                    # File upload directory
│   └── app.js                      # Main server file
├── frontend/                       # Next.js frontend
│   ├── src/
│   │   ├── app/                    # Next.js app directory
│   │   ├── components/             # React components
│   │   └── lib/                    # API utilities
│   └── package.json
└── README.md
```

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **AI**: Google Gemini AI
- **Database**: Pinecone (Vector Database)
- **File Processing**: PDF-parse, Mammoth, XLSX
- **Text Processing**: LangChain
- **Authentication**: JWT (ready for implementation)

### Frontend
- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **File Upload**: React Dropzone
- **HTTP Client**: Axios

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Pinecone account and API key
- Google AI API key

### Backend Setup

1. Navigate to the backend directory:
```bash
cd ai-market-research-backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with your API keys:
```env
GEMINI_API_KEY=your_gemini_api_key
PINECONE_API_KEY=your_pinecone_api_key
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 📖 API Endpoints

### Upload Document
- **POST** `/api/upload`
- **Content-Type**: `multipart/form-data`
- **Body**: File upload
- **Response**: Upload status and processing info

### Analyze Document
- **POST** `/api/analyze`
- **Content-Type**: `application/json`
- **Body**: `{ "question": "your question" }`
- **Response**: AI-generated answer

## 🎯 Usage

1. **Upload Documents**: Use the frontend to upload financial documents (PDF, DOCX, XLSX, TXT)
2. **Wait for Processing**: Documents are automatically processed and chunked
3. **Ask Questions**: Use the chat interface to ask questions about your documents
4. **Get AI Insights**: Receive intelligent answers based on document content

## 🔧 Configuration

### Backend Configuration
- Port: 8000 (configurable via `PORT` environment variable)
- File upload directory: `uploads/`
- Supported file types: PDF, DOCX, XLSX, XLS, TXT
- Chunk size: 1000 characters with 200 character overlap

### Frontend Configuration
- Port: 3000
- API Base URL: `http://localhost:8000/api` (configurable via `NEXT_PUBLIC_API_URL`)

## 🚀 Deployment

### Backend Deployment
- Deploy to platforms like Heroku, Railway, or AWS
- Ensure environment variables are set
- Configure file storage for production

### Frontend Deployment
- Deploy to Vercel, Netlify, or any Next.js hosting platform
- Update API URL for production backend

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

