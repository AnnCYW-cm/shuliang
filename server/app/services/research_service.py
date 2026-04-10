import asyncio
from uuid import UUID

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.research_report import ResearchReport
from app.prompts.research_competitor import COMPETITOR_PROMPT
from app.prompts.research_trending import TRENDING_PROMPT
from app.prompts.research_viral import VIRAL_PROMPT
from app.services.ai_service import _call_dashscope_with_search


def _build_track_context(track: str | None) -> str:
    if track:
        return f"赛道/领域：{track}（请重点关注小红书上该领域的内容）"
    return "请重点关注小红书平台上的内容"


async def analyze_trending(
    db: AsyncSession, user_id: UUID, query: str, track: str | None = None
) -> ResearchReport:
    track_context = _build_track_context(track)
    prompt = TRENDING_PROMPT.format(query=query, track_context=track_context)
    result_data = await asyncio.to_thread(_call_dashscope_with_search, prompt)

    report = ResearchReport(
        user_id=user_id,
        report_type="trending",
        query_input=query,
        track=track,
        result_data=result_data,
    )
    db.add(report)
    await db.flush()
    await db.refresh(report)
    return report


async def analyze_competitor(
    db: AsyncSession, user_id: UUID, account_name: str, track: str | None = None
) -> ResearchReport:
    track_context = _build_track_context(track)
    prompt = COMPETITOR_PROMPT.format(account_name=account_name, track_context=track_context)
    result_data = await asyncio.to_thread(_call_dashscope_with_search, prompt)

    report = ResearchReport(
        user_id=user_id,
        report_type="competitor",
        query_input=account_name,
        track=track,
        result_data=result_data,
    )
    db.add(report)
    await db.flush()
    await db.refresh(report)
    return report


async def analyze_viral(
    db: AsyncSession, user_id: UUID, query: str, track: str | None = None
) -> ResearchReport:
    track_context = _build_track_context(track)
    prompt = VIRAL_PROMPT.format(query=query, track_context=track_context)
    result_data = await asyncio.to_thread(_call_dashscope_with_search, prompt)

    report = ResearchReport(
        user_id=user_id,
        report_type="viral",
        query_input=query,
        track=track,
        result_data=result_data,
    )
    db.add(report)
    await db.flush()
    await db.refresh(report)
    return report


async def list_reports(
    db: AsyncSession, user_id: UUID, report_type: str | None = None, limit: int = 20
) -> tuple[list[ResearchReport], int]:
    query = select(ResearchReport).where(ResearchReport.user_id == user_id)
    count_query = select(func.count()).select_from(ResearchReport).where(ResearchReport.user_id == user_id)

    if report_type:
        query = query.where(ResearchReport.report_type == report_type)
        count_query = count_query.where(ResearchReport.report_type == report_type)

    query = query.order_by(ResearchReport.created_at.desc()).limit(limit)

    result = await db.execute(query)
    items = list(result.scalars().all())

    count_result = await db.execute(count_query)
    total = count_result.scalar() or 0

    return items, total
