import pytest
from fastapi import HTTPException

from app.core.rate_limit import (
    AI_DAILY_LIMIT,
    _ai_counters,
    _check_limit,
)


def test_rate_limit_allows_under_threshold():
    counters = {}
    counters.setdefault("user-test", {"count": 0, "reset_at": 0.0})
    for _ in range(5):
        _check_limit(counters, "user-test", limit=10)
    assert counters["user-test"]["count"] == 5


def test_rate_limit_blocks_at_threshold():
    counters = {}
    counters.setdefault("user-test", {"count": 0, "reset_at": 0.0})
    for _ in range(10):
        _check_limit(counters, "user-test", limit=10)
    with pytest.raises(HTTPException) as exc:
        _check_limit(counters, "user-test", limit=10)
    assert exc.value.status_code == 429


def test_ai_daily_limit_constant_is_reasonable():
    assert AI_DAILY_LIMIT >= 10
    assert AI_DAILY_LIMIT <= 1000


def teardown_function():
    _ai_counters.clear()
