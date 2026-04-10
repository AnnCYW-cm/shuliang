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
        .where(CoverTemplate.is_active == True)
        .order_by(CoverTemplate.sort_order.asc())
    )
    templates = list(result.scalars().all())
    return CoverTemplateListResponse(items=templates)


@router.get("/templates/{template_id}", response_model=CoverTemplateResponse)
async def get_template(
    template_id: str,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    template = await db.get(CoverTemplate, template_id)
    if not template or not template.is_active:
        raise NotFoundException("Template not found")
    return template
