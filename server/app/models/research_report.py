import uuid
from datetime import datetime

from sqlalchemy import DateTime, String, Text, func
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


class ResearchReport(Base):
    __tablename__ = "research_reports"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), index=True, nullable=False)
    report_type: Mapped[str] = mapped_column(String(30), nullable=False)
    query_input: Mapped[str] = mapped_column(Text, nullable=False)
    track: Mapped[str | None] = mapped_column(String(50))
    result_data: Mapped[dict] = mapped_column(JSONB, nullable=False)
    search_sources: Mapped[dict | None] = mapped_column(JSONB)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    def __repr__(self) -> str:
        return f"<ResearchReport {self.id} {self.report_type}>"
