"""Test AI service utility functions (no API calls)."""
import pytest

from app.core.exceptions import AIGenerationError
from app.services.ai_service import _extract_json


def test_extract_json_direct():
    result = _extract_json('{"titles": ["a", "b"], "body": "test"}')
    assert result["titles"] == ["a", "b"]


def test_extract_json_markdown_block():
    text = '```json\n{"titles": ["a"], "body": "test"}\n```'
    result = _extract_json(text)
    assert result["body"] == "test"


def test_extract_json_with_prefix():
    text = '这是回复:\n```json\n{"key": "value"}\n```'
    result = _extract_json(text)
    assert result["key"] == "value"


def test_extract_json_inline_object():
    text = "Here it is: {\"key\": \"value\"} and more text"
    result = _extract_json(text)
    assert result["key"] == "value"


def test_extract_json_invalid_raises():
    with pytest.raises(AIGenerationError):
        _extract_json("not json at all")
