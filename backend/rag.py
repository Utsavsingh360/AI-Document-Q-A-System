import os
from tempfile import NamedTemporaryFile

from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain_community.vectorstores import Chroma
from langchain.chains import create_retrieval_chain
from langchain.chains.combine_documents import create_stuff_documents_chain
from langchain_core.prompts import ChatPromptTemplate
from dotenv import load_dotenv

load_dotenv()

# We will store multiple collections in Chroma
# Alternatively, store in one collection with metadata for document ID.
# Let's use a single default collection but filter by file_id metadata.
# Oh, langchain Chroma doesn't support filtering easily in retrieval without extra kwargs.
# Let's just create a new collection conceptually, or use a persist directory.

CHROMA_PERSIST_DIR = "./chroma_db"
embeddings = OpenAIEmbeddings()

def init_chroma():
    # Just to create the dir
    if not os.path.exists(CHROMA_PERSIST_DIR):
        os.makedirs(CHROMA_PERSIST_DIR, exist_ok=True)

def process_pdf(file_path: str, file_id: str) -> str:
    # 1. Extract text from PDF
    loader = PyPDFLoader(file_path)
    docs = loader.load()
    
    # Add file_id metadata to each document
    for doc in docs:
        doc.metadata["file_id"] = file_id

    # 2. Chunk text (1000 tokens, 200 overlap)
    text_splitter = RecursiveCharacterTextSplitter.from_tiktoken_encoder(
        chunk_size=1000, 
        chunk_overlap=200
    )
    splits = text_splitter.split_documents(docs)

    # 3. Store embeddings in ChromaDB
    Chroma.from_documents(
        documents=splits, 
        embedding=embeddings, 
        persist_directory=CHROMA_PERSIST_DIR
    )
    
    return file_id

def ask_question(collection_id: str, question: str) -> str:
    vectorstore = Chroma(
        persist_directory=CHROMA_PERSIST_DIR, 
        embedding_function=embeddings
    )
    
    # Ensure retrieval is matching the file_id
    retriever = vectorstore.as_retriever(
        search_kwargs={
            "k": 4,
            "filter": {"file_id": collection_id}
        }
    )

    # Implement RAG logic with strict prompt
    system_prompt = (
        "You are an AI assistant that answers questions based on the provided document context.\n"
        "You must ONLY use the provided context to answer the user's question.\n"
        "If the answer is not found in the context, you must respond EXACTLY with:\n"
        "\"The information is not available in the uploaded document.\"\n"
        "Do not include any other text if the answer is not found.\n"
        "Context:\n"
        "{context}"
    )

    prompt = ChatPromptTemplate.from_messages([
        ("system", system_prompt),
        ("human", "{input}"),
    ])

    llm = ChatOpenAI(model="gpt-4o")
    
    question_answer_chain = create_stuff_documents_chain(llm, prompt)
    rag_chain = create_retrieval_chain(retriever, question_answer_chain)
    
    response = rag_chain.invoke({"input": question})
    
    answer = response.get("answer", "")
    return answer
