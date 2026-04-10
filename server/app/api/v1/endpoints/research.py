from uuid import UUID

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db_session
from app.core.rate_limit import check_research_rate_limit
from app.schemas.research import (
    CompetitorRequest,
    ResearchListResponse,
    ResearchResponse,
    TrendingRequest,
    ViralRequest,
)
from app.services.research_service import (
    analyze_competitor,
    analyze_trending,
    analyze_viral,
    list_reports,
)

router = APIRouter(prefix="/research", tags=["research"])


@router.post("/trending", response_model=ResearchResponse)
async def trending(
    data: TrendingRequest,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
    _rate: None = Depends(check_research_rate_limit),
):
    return await analyze_trending(db, UUID(current_user["id"]), data.query, data.track)


@router.post("/competitor", response_model=ResearchResponse)
async def competitor(
    data: CompetitorRequest,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
    _rate: None = Depends(check_research_rate_limit),
):
    return await analyze_competitor(
        db, UUID(current_user["id"]), data.account_name, data.track
    )


@router.post("/viral", response_model=ResearchResponse)
async def viral(
    data: ViralRequest,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
    _rate: None = Depends(check_research_rate_limit),
):
    return await analyze_viral(db, UUID(current_user["id"]), data.query, data.track)


@router.get("/reports", response_model=ResearchListResponse)
async def reports(
    report_type: str | None = None,
    limit: int = Query(20, ge=1, le=100),
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    items, total = await list_reports(db, UUID(current_user["id"]), report_type, limit)
    return ResearchListResponse(items=items, total=total)
