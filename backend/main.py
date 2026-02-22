import os
import shutil
import uuid
from typing import List, Optional

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from rag import process_pdf, ask_question, init_chroma

app = FastAPI(title="Anti-Gravity PDF RAG API")

# Update CORS to allow requests from the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins for simplicity, in prod replace with frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize ChromaDB at startup
@app.on_event("startup")
def startup_event():
    os.makedirs("uploads", exist_ok=True)
    init_chroma()

class AskRequest(BaseModel):
    collection_id: str
    question: str

@app.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")
    
    # Save the file temporarily
    file_id = str(uuid.uuid4())
    temp_file_path = f"uploads/{file_id}.pdf"
    
    with open(temp_file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    try:
        # Process the PDF and store in RAG
        collection_id = process_pdf(temp_file_path, file_id)
        
        # Clean up temp file
        if os.path.exists(temp_file_path):
            os.remove(temp_file_path)
            
        return {"collection_id": collection_id, "message": "Document uploaded and processed successfully."}
    except Exception as e:
        if os.path.exists(temp_file_path):
            os.remove(temp_file_path)
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/ask")
async def ask(request: AskRequest):
    try:
        answer = ask_question(request.collection_id, request.question)
        if not answer:
            return {"answer": "The information is not available in the uploaded document."}
        return {"answer": answer}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
def health_check():
    return {"status": "healthy"}
