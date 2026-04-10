import time
from collections import defaultdict

from fastapi import Depends, HTTPException, status

from app.api.deps import get_current_user

# In-memory per-user daily counters: {user_id: {"count": int, "reset_at": float}}
_ai_counters: dict[str, dict] = defaultdict(lambda: {"count": 0, "reset_at": 0.0})
_research_counters: dict[str, dict] = defaultdict(lambda: {"count": 0, "reset_at": 0.0})

AI_DAILY_LIMIT = 30
RESEARCH_DAILY_LIMIT = 20
DAY_SECONDS = 86400


def _check_limit(counters: dict, user_id: str, limit: int) -> None:
    now = time.time()
    entry = counters[user_id]
    if now >= entry["reset_at"]:
        entry["count"] = 0
        entry["reset_at"] = now + DAY_SECONDS
    if entry["count"] >= limit:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail=f"已达到每日使用上限（{limit}次/天），请明天再试",
        )
    entry["count"] += 1


async def check_ai_rate_limit(current_user: dict = Depends(get_current_user)) -> None:
    _check_limit(_ai_counters, current_user["id"], AI_DAILY_LIMIT)


async def check_research_rate_limit(current_user: dict = Depends(get_current_user)) -> None:
    _check_limit(_research_counters, current_user["id"], RESEARCH_DAILY_LIMIT)
