"""Test request validation without needing real auth or DB."""
from app.schemas.ai import AIGenerateRequest
from app.schemas.content import ContentCreate, ContentStatusUpdate
from app.schemas.research import TrendingRequest
import pytest
from pydantic import ValidationError


def test_ai_generate_request_valid():
    req = AIGenerateRequest(topic="北京咖啡探店", track="lifestyle", style="storytelling")
    assert req.topic == "北京咖啡探店"
    assert req.reference is None


def test_ai_generate_request_topic_too_short():
    with pytest.raises(ValidationError):
        AIGenerateRequest(topic="x", track="lifestyle", style="storytelling")


def test_content_create_minimal():
    c = ContentCreate(title="测试笔记", track="lifestyle")
    assert c.tags == []
    assert c.ai_generated is False


def test_content_status_update_valid_values():
    for s in ("draft", "ready", "published"):
        ContentStatusUpdate(status=s)


def test_content_status_update_invalid_value():
    with pytest.raises(ValidationError):
        ContentStatusUpdate(status="invalid")


def test_trending_request_validation():
    req = TrendingRequest(query="露营", track="travel")
    assert req.query == "露营"
    assert req.track == "travel"
