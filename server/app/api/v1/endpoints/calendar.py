from datetime import date

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db_session
from app.schemas.content import ContentResponse
from app.services.calendar_service import get_calendar_contents

router = APIRouter(prefix="/calendar", tags=["calendar"])


@router.get("", response_model=list[ContentResponse])
async def get_calendar(
    year: int = Query(..., ge=2024, le=2030),
    month: int = Query(..., ge=1, le=12),
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    return await get_calendar_contents(db, current_user["id"], year, month)
