import uvicorn

from config import ENVIRONMENT

if __name__ == "__main__":
    uvicorn.run(
        "app.app:app",
        host="0.0.0.0",
        port=8000,
        forwarded_allow_ips="*",
        proxy_headers=True,
        reload=ENVIRONMENT == "development",
        log_level="info",
    )
