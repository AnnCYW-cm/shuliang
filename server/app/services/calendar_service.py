from datetime import date
from uuid import UUID

from sqlalchemy import extract, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.content import Content


async def get_calendar_contents(
    db: AsyncSession, user_id: UUID, year: int, month: int
) -> list[Content]:
    """Get contents for a specific month (by planned_publish_date or published_at)."""
    query = (
        select(Content)
        .where(Content.user_id == user_id)
        .where(
            or_(
                # Has a planned date in this month
                (
                    (extract("year", Content.planned_publish_date) == year)
                    & (extract("month", Content.planned_publish_date) == month)
                ),
                # Was published in this month
                (
                    (extract("year", Content.published_at) == year)
                    & (extract("month", Content.published_at) == month)
                ),
            )
        )
        .order_by(Content.planned_publish_date.asc().nullslast())
    )

    result = await db.execute(query)
    return list(result.scalars().all())
