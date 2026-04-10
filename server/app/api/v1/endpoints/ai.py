from fastapi import APIRouter, Depends

from app.api.deps import get_current_user
from app.core.rate_limit import check_ai_rate_limit
from app.schemas.ai import (
    AIGenerateRequest,
    AIGenerateResponse,
    AIRegenerateBodyRequest,
    AIRegenerateBodyResponse,
    AIRegenerateTitlesRequest,
    AIRegenerateTitlesResponse,
)
from app.services.ai_service import generate_content, regenerate_body, regenerate_titles

router = APIRouter(prefix="/ai", tags=["ai"])


@router.post("/generate", response_model=AIGenerateResponse)
async def ai_generate(
    data: AIGenerateRequest,
    current_user: dict = Depends(get_current_user),
    _rate: None = Depends(check_ai_rate_limit),
):
    result = await generate_content(
        topic=data.topic,
        track=data.track,
        style=data.style,
        extra_requirements=data.extra_requirements,
        reference=data.reference,
    )
    return AIGenerateResponse(**result)


@router.post("/regenerate-titles", response_model=AIRegenerateTitlesResponse)
async def ai_regenerate_titles(
    data: AIRegenerateTitlesRequest,
    current_user: dict = Depends(get_current_user),
    _rate: None = Depends(check_ai_rate_limit),
):
    result = await regenerate_titles(topic=data.topic, track=data.track, style=data.style)
    return AIRegenerateTitlesResponse(**result)


@router.post("/regenerate-body", response_model=AIRegenerateBodyResponse)
async def ai_regenerate_body(
    data: AIRegenerateBodyRequest,
    current_user: dict = Depends(get_current_user),
    _rate: None = Depends(check_ai_rate_limit),
):
    result = await regenerate_body(
        title=data.title, topic=data.topic, track=data.track, style=data.style
    )
    return AIRegenerateBodyResponse(**result)
