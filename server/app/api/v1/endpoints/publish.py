from uuid import UUID

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db_session
from app.services.content_service import get_content

router = APIRouter(prefix="/contents", tags=["publish"])


@router.get("/{content_id}/copy-data")
async def get_copy_data(
    content_id: UUID,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    """Get formatted text for copying to RedNote (小红书)."""
    content = await get_content(db, content_id, current_user["id"])

    # Format tags as hashtags
    tags_str = " ".join(f"#{tag}" for tag in (content.tags or []))

    # Build copy text
    copy_text = f"{content.title}\n\n{content.body or ''}"
    if tags_str:
        copy_text += f"\n\n{tags_str}"

    return {
        "title": content.title,
        "body": content.body or "",
        "tags": content.tags or [],
        "tags_formatted": tags_str,
        "full_text": copy_text,
    }
