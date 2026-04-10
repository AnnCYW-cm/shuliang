import uuid
from datetime import datetime

from sqlalchemy import Column, DateTime, String, Text
from sqlalchemy.dialects.postgresql import JSONB, UUID

from app.core.database import Base


class ResearchReport(Base):
    __tablename__ = "research_reports"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), nullable=False, index=True)
    report_type = Column(String(30), nullable=False)
    query_input = Column(Text, nullable=False)
    track = Column(String(50))
    result_data = Column(JSONB, nullable=False)
    search_sources = Column(JSONB)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
