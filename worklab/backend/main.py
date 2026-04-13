from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import logging

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create FastAPI app
app = FastAPI(
    title="WorkLab API",
    description="AI-powered learning platform API",
    version="0.1.0"
)

# Add CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class HealthResponse(BaseModel):
    status: str
    message: str
    version: str

class EchoRequest(BaseModel):
    text: str

class EchoResponse(BaseModel):
    text: str
    message: str

# Routes
@app.get("/health", response_model=HealthResponse)
async def health():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "message": "WorkLab backend is running successfully",
        "version": "0.1.0"
    }

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Welcome to WorkLab API",
        "docs": "/docs",
        "health": "/health"
    }

@app.post("/api/echo", response_model=EchoResponse)
async def echo(request: EchoRequest):
    """Echo endpoint for testing"""
    logger.info(f"Received echo request: {request.text}")
    return {
        "text": request.text,
        "message": f"Echoed back: {request.text}"
    }

@app.get("/api/test")
async def test():
    """Test endpoint"""
    return {
        "status": "ok",
        "message": "API is working correctly",
        "timestamp": __import__('datetime').datetime.now().isoformat()
    }

# Error handling
@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc):
    return {
        "error": exc.detail,
        "status_code": exc.status_code
    }

if __name__ == "__main__":
    import uvicorn
    logger.info("Starting WorkLab API server...")
    uvicorn.run(app, host="0.0.0.0", port=8000, log_level="info")
