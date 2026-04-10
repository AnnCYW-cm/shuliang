from uuid import UUID

from pydantic import BaseModel


class UserProfileResponse(BaseModel):
    id: UUID
    email: str | None = None
    display_name: str | None
    avatar_url: str | None
    default_track: str | None
    default_style: str | None

    model_config = {"from_attributes": True}


class UserProfileUpdate(BaseModel):
    display_name: str | None = None
    avatar_url: str | None = None
    default_track: str | None = None
    default_style: str | None = None
