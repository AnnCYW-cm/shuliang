import uuid
from datetime import datetime

from sqlalchemy import Boolean, Column, DateTime, String, Text, Date
from sqlalchemy.dialects.postgresql import ARRAY, JSONB, UUID

from app.core.database import Base


class Content(Base):
    __tablename__ = "contents"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), nullable=False, index=True)
    title = Column(String(100), nullable=False)
    body = Column(Text)
    tags = Column(ARRAY(Text), default=list)
    track = Column(String(50), nullable=False)
    style = Column(String(50))
    topic = Column(String(200))
    ai_generated = Column(Boolean, default=False)
    ai_titles = Column(ARRAY(Text), default=list)
    ai_cover_suggestion = Column(Text)
    cover_image_url = Column(Text)
    cover_template_id = Column(String(50))
    cover_canvas_json = Column(JSONB)
    status = Column(String(20), nullable=False, default="draft")
    planned_publish_date = Column(Date)
    published_at = Column(DateTime(timezone=True))
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)
