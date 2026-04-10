from pydantic import BaseModel, Field


class AIGenerateRequest(BaseModel):
    topic: str = Field(..., min_length=2, max_length=200)
    track: str = Field(..., max_length=50)
    style: str = Field(..., max_length=50)
    extra_requirements: str | None = None
    reference: str | None = None


class AIGenerateResponse(BaseModel):
    titles: list[str]
    body: str
    slides: list[dict] | None = None
    tags: list[str]
    cover_suggestion: str


class AIRegenerateTitlesRequest(BaseModel):
    topic: str = Field(..., min_length=2, max_length=200)
    track: str = Field(..., max_length=50)
    style: str = Field(..., max_length=50)


class AIRegenerateTitlesResponse(BaseModel):
    titles: list[str]


class AIRegenerateBodyRequest(BaseModel):
    title: str = Field(..., min_length=2, max_length=100)
    topic: str = Field(..., min_length=2, max_length=200)
    track: str = Field(..., max_length=50)
    style: str = Field(..., max_length=50)


class AIRegenerateBodyResponse(BaseModel):
    body: str
    tags: list[str]
