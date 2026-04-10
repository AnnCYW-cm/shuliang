from datetime import datetime
from uuid import UUID

from pydantic import BaseModel


class UserProfileResponse(BaseModel):
    id: UUID
    email: str | None
    display_name: str | None
    avatar_url: str | None
    default_track: str | None
    default_style: str | None
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class UserProfileUpdate(BaseModel):
    display_name: str | None = None
    avatar_url: str | None = None
    default_track: str | None = None
    default_style: str | None = None
