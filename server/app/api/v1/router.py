from fastapi import APIRouter

from app.api.v1.endpoints import ai, auth, calendar, content, cover, publish, research

api_router = APIRouter(prefix="/api/v1")

api_router.include_router(auth.router)
api_router.include_router(content.router)
api_router.include_router(ai.router)
api_router.include_router(cover.router)
api_router.include_router(calendar.router)
api_router.include_router(research.router)
api_router.include_router(publish.router)
