from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # App
    APP_NAME: str = "RedNote Creator Studio API"
    DEBUG: bool = False

    # Database
    DATABASE_URL: str = "postgresql+asyncpg://postgres:postgres@localhost:5432/rednote"

    # Supabase
    SUPABASE_URL: str = ""
    SUPABASE_KEY: str = ""  # anon key
    SUPABASE_JWT_SECRET: str = ""
    SUPABASE_SERVICE_ROLE_KEY: str = ""

    # DashScope (百炼)
    DASHSCOPE_API_KEY: str = ""
    DASHSCOPE_GENERATION_MODEL: str = "qwen-max"
    DASHSCOPE_RESEARCH_MODEL: str = "qwen-plus"

    # CORS
    CORS_ORIGINS: list[str] = [
        "http://localhost:3000",
    ]

    model_config = {"env_file": ".env", "env_file_encoding": "utf-8"}


settings = Settings()
