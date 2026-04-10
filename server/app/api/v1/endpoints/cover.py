from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db_session
from app.core.exceptions import NotFoundException
from app.models.cover_template import CoverTemplate
from app.schemas.cover import CoverTemplateListResponse, CoverTemplateResponse

router = APIRouter(prefix="/covers", tags=["covers"])


@router.get("/templates", response_model=CoverTemplateListResponse)
async def list_templates(
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    result = await db.execute(
        select(CoverTemplate)
        .where(CoverTemplate.is_active.is_(True))
        .order_by(CoverTemplate.sort_order)
    )
    return CoverTemplateListResponse(items=list(result.scalars().all()))


@router.get("/templates/{template_id}", response_model=CoverTemplateResponse)
async def get_template(
    template_id: str,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    result = await db.execute(select(CoverTemplate).where(CoverTemplate.id == template_id))
    template = result.scalar_one_or_none()
    if not template:
        raise NotFoundException("Template not found")
    return template
