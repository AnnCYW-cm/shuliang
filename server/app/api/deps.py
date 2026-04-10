from fastapi import Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.security import bearer_scheme, verify_token


async def get_current_user(credentials=Depends(bearer_scheme)) -> dict:
    return verify_token(credentials)


async def get_db_session(session: AsyncSession = Depends(get_db)) -> AsyncSession:
    return session
