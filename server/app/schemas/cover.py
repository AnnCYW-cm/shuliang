from pydantic import BaseModel


class CoverTemplateResponse(BaseModel):
    id: str
    name: str
    category: str
    thumbnail_url: str
    background_url: str
    default_canvas_json: dict
    sort_order: int

    model_config = {"from_attributes": True}


class CoverTemplateListResponse(BaseModel):
    items: list[CoverTemplateResponse]
