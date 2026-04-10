from fastapi import HTTPException, status


class NotFoundException(HTTPException):
    def __init__(self, detail: str = "Resource not found"):
        super().__init__(status_code=status.HTTP_404_NOT_FOUND, detail=detail)


class ForbiddenException(HTTPException):
    def __init__(self, detail: str = "Access denied"):
        super().__init__(status_code=status.HTTP_403_FORBIDDEN, detail=detail)


class AIGenerationError(HTTPException):
    def __init__(self, detail: str = "AI generation failed"):
        super().__init__(status_code=status.HTTP_502_BAD_GATEWAY, detail=detail)
