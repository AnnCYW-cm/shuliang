from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, Field


class TrendingRequest(BaseModel):
    query: str = Field(..., min_length=2, max_length=200)
    track: str | None = None


class CompetitorRequest(BaseModel):
    account_name: str = Field(..., min_length=2, max_length=100)
    track: str | None = None


class ViralRequest(BaseModel):
    query: str = Field(..., min_length=2, max_length=200)
    track: str | None = None


class ResearchResponse(BaseModel):
    id: UUID
    report_type: str
    query_input: str
    track: str | None
    result_data: dict
    search_sources: dict | None
    created_at: datetime

    model_config = {"from_attributes": True}


class ResearchListResponse(BaseModel):
    items: list[ResearchResponse]
    total: int
