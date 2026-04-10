from datetime import date
from uuid import UUID

from sqlalchemy import extract, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.content import Content


async def get_month_contents(
    db: AsyncSession, user_id: UUID, year: int, month: int
) -> list[Content]:
    query = select(Content).where(
        Content.user_id == user_id,
        or_(
            (
                extract("year", Content.planned_publish_date) == year
            )
            & (extract("month", Content.planned_publish_date) == month),
            (
                extract("year", Content.published_at) == year
            )
            & (extract("month", Content.published_at) == month),
        ),
    )
    query = query.order_by(Content.planned_publish_date, Content.created_at)
    result = await db.execute(query)
    return list(result.scalars().all())
