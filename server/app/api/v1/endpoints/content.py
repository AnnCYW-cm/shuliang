from uuid import UUID

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db_session
from app.schemas.content import (
    ContentCreate,
    ContentListResponse,
    ContentResponse,
    ContentStatusUpdate,
    ContentUpdate,
)
from app.services import content_service

router = APIRouter(prefix="/contents", tags=["contents"])


@router.get("", response_model=ContentListResponse)
async def list_contents(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    status: str | None = None,
    track: str | None = None,
    search: str | None = None,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    items, total = await content_service.list_contents(
        db, current_user["id"], page, page_size, status, track, search
    )
    return ContentListResponse(items=items, total=total, page=page, page_size=page_size)


@router.get("/{content_id}", response_model=ContentResponse)
async def get_content(
    content_id: UUID,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    return await content_service.get_content(db, content_id, current_user["id"])


@router.post("", response_model=ContentResponse, status_code=201)
async def create_content(
    data: ContentCreate,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    return await content_service.create_content(db, current_user["id"], data)


@router.put("/{content_id}", response_model=ContentResponse)
async def update_content(
    content_id: UUID,
    data: ContentUpdate,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    return await content_service.update_content(db, content_id, current_user["id"], data)


@router.delete("/{content_id}", status_code=204)
async def delete_content(
    content_id: UUID,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    await content_service.delete_content(db, content_id, current_user["id"])


@router.put("/{content_id}/status", response_model=ContentResponse)
async def update_status(
    content_id: UUID,
    data: ContentStatusUpdate,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    return await content_service.update_status(db, content_id, current_user["id"], data)
