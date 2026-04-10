from datetime import datetime
from uuid import UUID

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import ForbiddenException, NotFoundException
from app.models.content import Content
from app.schemas.content import ContentCreate, ContentStatusUpdate, ContentUpdate

# Valid status transitions
VALID_TRANSITIONS = {
    "draft": ["ready"],
    "ready": ["draft", "published"],
    "published": ["draft"],
}


async def list_contents(
    db: AsyncSession,
    user_id: UUID,
    page: int = 1,
    page_size: int = 20,
    status: str | None = None,
    track: str | None = None,
    search: str | None = None,
) -> tuple[list[Content], int]:
    query = select(Content).where(Content.user_id == user_id)
    count_query = select(func.count()).select_from(Content).where(Content.user_id == user_id)

    if status:
        query = query.where(Content.status == status)
        count_query = count_query.where(Content.status == status)
    if track:
        query = query.where(Content.track == track)
        count_query = count_query.where(Content.track == track)
    if search:
        search_filter = Content.title.ilike(f"%{search}%")
        query = query.where(search_filter)
        count_query = count_query.where(search_filter)

    query = query.order_by(Content.updated_at.desc())
    query = query.offset((page - 1) * page_size).limit(page_size)

    result = await db.execute(query)
    items = list(result.scalars().all())

    count_result = await db.execute(count_query)
    total = count_result.scalar() or 0

    return items, total


async def get_content(db: AsyncSession, content_id: UUID, user_id: UUID) -> Content:
    result = await db.execute(
        select(Content).where(Content.id == content_id)
    )
    content = result.scalar_one_or_none()
    if not content:
        raise NotFoundException("Content not found")
    if content.user_id != user_id:
        raise ForbiddenException()
    return content


async def create_content(db: AsyncSession, user_id: UUID, data: ContentCreate) -> Content:
    content = Content(user_id=user_id, **data.model_dump())
    db.add(content)
    await db.flush()
    await db.refresh(content)
    return content


async def update_content(db: AsyncSession, content_id: UUID, user_id: UUID, data: ContentUpdate) -> Content:
    content = await get_content(db, content_id, user_id)
    update_data = data.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(content, key, value)
    content.updated_at = datetime.utcnow()
    await db.flush()
    await db.refresh(content)
    return content


async def update_status(db: AsyncSession, content_id: UUID, user_id: UUID, data: ContentStatusUpdate) -> Content:
    content = await get_content(db, content_id, user_id)
    new_status = data.status
    valid = VALID_TRANSITIONS.get(content.status, [])
    if new_status not in valid:
        raise ForbiddenException(f"Cannot transition from '{content.status}' to '{new_status}'")

    content.status = new_status
    if new_status == "published":
        content.published_at = datetime.utcnow()
    content.updated_at = datetime.utcnow()
    await db.flush()
    await db.refresh(content)
    return content


async def delete_content(db: AsyncSession, content_id: UUID, user_id: UUID) -> None:
    content = await get_content(db, content_id, user_id)
    await db.delete(content)
    await db.flush()
