from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(
    title="Smart Reward Bin API",
    version="0.1.0",
    description="Backend service for the Smart Reward Bin web application.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", tags=["health"])
def health_check() -> dict:
    """
    Simple health check endpoint to verify that the API is running.
    """
    return {"status": "ok", "service": "smart-reward-bin-api"}


@app.get("/", tags=["meta"])
def root() -> dict:
    """
    Basic root endpoint for sanity checks.
    """
    return {"message": "Smart Reward Bin API is up. See /docs for Swagger UI."}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("server.main:app", host="0.0.0.0", port=8000, reload=True)

