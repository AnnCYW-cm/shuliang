from datetime import datetime

from pydantic import BaseModel


class CoverTemplateResponse(BaseModel):
    id: str
    name: str
    category: str
    thumbnail_url: str | None
    background_url: str | None
    default_canvas_json: dict | None
    sort_order: int

    model_config = {"from_attributes": True}


class CoverTemplateListResponse(BaseModel):
    items: list[CoverTemplateResponse]
