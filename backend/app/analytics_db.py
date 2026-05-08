from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
import os
from pathlib import Path

# Определяем корневую папку проекта (предполагаем, что этот файл лежит в /backend/app)
# BASE_DIR будет указывать на /backend
BASE_DIR = Path(__file__).resolve().parent.parent

# Путь к базе: /backend/analytics.db
DB_PATH = BASE_DIR / "analytics.db"

# URL для aiosqlite
DATABASE_URL = f"sqlite+aiosqlite:///{DB_PATH}"

print(f"Connecting to DB at: {DB_PATH}") # Для отладки, можно убрать потом

engine = create_async_engine(
    DATABASE_URL,
    echo=False,
    future=True
)

async_session_maker = async_sessionmaker(
    engine,
    class_=AsyncSession,
    expire_on_commit=False
)

async def get_analytics_db():
    async with async_session_maker() as session:
        try:
            yield session
        finally:
            await session.close()