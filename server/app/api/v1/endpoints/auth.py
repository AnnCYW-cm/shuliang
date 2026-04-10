from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db_session
from app.models.user_profile import UserProfile
from app.schemas.user import UserProfileResponse, UserProfileUpdate

router = APIRouter(prefix="/auth", tags=["auth"])


@router.get("/me", response_model=UserProfileResponse)
async def get_me(
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    profile = await db.get(UserProfile, current_user["id"])
    if not profile:
        # Auto-create profile on first access
        profile = UserProfile(id=current_user["id"])
        db.add(profile)
        await db.flush()
        await db.refresh(profile)

    return UserProfileResponse(
        id=profile.id,
        email=current_user.get("email"),
        display_name=profile.display_name,
        avatar_url=profile.avatar_url,
        default_track=profile.default_track,
        default_style=profile.default_style,
    )


@router.put("/profile", response_model=UserProfileResponse)
async def update_profile(
    data: UserProfileUpdate,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session),
):
    profile = await db.get(UserProfile, current_user["id"])
    if not profile:
        profile = UserProfile(id=current_user["id"])
        db.add(profile)

    update_data = data.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(profile, key, value)

    await db.flush()
    await db.refresh(profile)

    return UserProfileResponse(
        id=profile.id,
        email=current_user.get("email"),
        display_name=profile.display_name,
        avatar_url=profile.avatar_url,
        default_track=profile.default_track,
        default_style=profile.default_style,
    )
