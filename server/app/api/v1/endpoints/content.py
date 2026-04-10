from uuid import UUID

from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db_session
from app.schemas.content import (
    ContentCreate,
    ContentListResponse,
    ContentResponse,
    ContentStatusUpdate,
    ContentUpdate,
)
from app.services.content_service import (
    create_content,
    delete_content,
    get_content,
    list_contents,
    update_content,
    update_status,
)

router = APIRouter(prefix="/contents", tags=["contents"])


@router.get("", response_model=ContentListResponse)
async def list_endpoint(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    status: str | None = None,
    track: str | None = None,
    search: str | None = None,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    items, total = await list_contents(
        db, UUID(current_user["id"]), page, page_size, status, track, search
    )
    return ContentListResponse(items=items, total=total, page=page, page_size=page_size)


@router.get("/{content_id}", response_model=ContentResponse)
async def get_endpoint(
    content_id: UUID,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    return await get_content(db, content_id, UUID(current_user["id"]))


@router.post("", response_model=ContentResponse, status_code=status.HTTP_201_CREATED)
async def create_endpoint(
    data: ContentCreate,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    return await create_content(db, UUID(current_user["id"]), data)


@router.put("/{content_id}", response_model=ContentResponse)
async def update_endpoint(
    content_id: UUID,
    data: ContentUpdate,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    return await update_content(db, content_id, UUID(current_user["id"]), data)


@router.delete("/{content_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_endpoint(
    content_id: UUID,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    await delete_content(db, content_id, UUID(current_user["id"]))


@router.put("/{content_id}/status", response_model=ContentResponse)
async def update_status_endpoint(
    content_id: UUID,
    data: ContentStatusUpdate,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    return await update_status(db, content_id, UUID(current_user["id"]), data.status)


@router.get("/{content_id}/copy-data")
async def get_copy_data(
    content_id: UUID,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    content = await get_content(db, content_id, UUID(current_user["id"]))
    tags_str = " ".join(f"#{tag}" for tag in (content.tags or []))
    full_text = f"{content.title}\n\n{content.body or ''}"
    if tags_str:
        full_text += f"\n\n{tags_str}"
    return {
        "title": content.title,
        "body": content.body or "",
        "tags": content.tags or [],
        "tags_formatted": tags_str,
        "full_text": full_text,
    }
