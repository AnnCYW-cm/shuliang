from datetime import date, datetime
from uuid import UUID

from pydantic import BaseModel, Field


class ContentCreate(BaseModel):
    title: str = Field(..., max_length=100)
    body: str | None = None
    tags: list[str] = []
    track: str = Field(..., max_length=50)
    style: str | None = None
    topic: str | None = None
    ai_generated: bool = False
    ai_titles: list[str] = []
    ai_cover_suggestion: str | None = None
    cover_template_id: str | None = None
    cover_canvas_json: dict | None = None
    planned_publish_date: date | None = None


class ContentUpdate(BaseModel):
    title: str | None = Field(None, max_length=100)
    body: str | None = None
    tags: list[str] | None = None
    track: str | None = None
    style: str | None = None
    cover_image_url: str | None = None
    cover_template_id: str | None = None
    cover_canvas_json: dict | None = None
    planned_publish_date: date | None = None


class ContentStatusUpdate(BaseModel):
    status: str = Field(..., pattern="^(draft|ready|published)$")


class ContentResponse(BaseModel):
    id: UUID
    user_id: UUID
    title: str
    body: str | None
    tags: list[str]
    track: str
    style: str | None
    topic: str | None
    ai_generated: bool
    ai_titles: list[str]
    ai_cover_suggestion: str | None
    cover_image_url: str | None
    cover_template_id: str | None
    cover_canvas_json: dict | None
    status: str
    planned_publish_date: date | None
    published_at: datetime | None
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class ContentListResponse(BaseModel):
    items: list[ContentResponse]
    total: int
    page: int
    page_size: int
