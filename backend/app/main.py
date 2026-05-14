# app/main.py
import random
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from typing import List
from pathlib import Path
from .database import engine, get_db
from fastapi import FastAPI, Depends
from app.models_analytics import Event
from app.schemas_analytics import EventCreate
from app.analytics_db import get_analytics_db
from .schemas import CardResponse, CardCreate, CardUpdate
from .crud import (
    get_random_cards,
    get_card_by_id,
    get_all_cards,
    create_card,
    update_card,
    delete_card,
    check_duplicate_by_name
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("Starting application...")

    # Создаём папку для изображений, если её нет
    images_path = Path("images")
    images_path.mkdir(exist_ok=True)

    async with engine.connect() as conn:
        print("Database connection OK")
    yield
    print("Shutting down...")
    await engine.dispose()


app = FastAPI(
    title="Cards API",
    description="Simple API for managing cards",
    version="1.0.0",
    lifespan=lifespan
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[  # Разрешённые источники
        "http://localhost:5173",
        "http://127.0.0.1:5173",

    ],
    allow_credentials=True,  # Разрешить куки и авторизацию
    allow_methods=["*"],     # Разрешить все HTTP методы (GET, POST, PUT, DELETE и т.д.)
    allow_headers=["*"],     # Разрешить все заголовки
)

# Монтируем папку с изображениями для статической отдачи
app.mount("/images", StaticFiles(directory="images"), name="images")


# ========== API ЭНДПОИНТЫ ==========

@app.get("/")
async def root():
    return {
        "message": "Cards API is running",
        "endpoints": {
            "POST /cards": "Create a new card",
            "GET /cards": "Get all cards",
            "PUT /cards/{id}": "Update a card",
            "DELETE /cards/{id}": "Delete a card",
            "GET /card/random": "Get random card",
            "GET /images/{filename}": "Get image by filename"
        }
    }


@app.post("/api/track")
async def track_event(
        event_data: EventCreate,
        db: AsyncSession = Depends(get_analytics_db)
):

    db_event = Event(
        anon_id=event_data.anon_id,
        event_name=event_data.event_name
    )
    db.add(db_event)
    await db.commit()
    await db.refresh(db_event)
    return {"status": "ok", "id": db_event.id}


# 1. СОЗДАТЬ КАРТУ
@app.post("/cards", response_model=CardResponse, status_code=status.HTTP_201_CREATED)
async def create_card_endpoint(
        card_data: CardCreate,
        db: AsyncSession = Depends(get_db)
):
    """Create a new card"""
    existing = await check_duplicate_by_name(db, card_data.name)
    if existing:
        raise HTTPException(
            status_code=409,
            detail=f"Card with name '{card_data.name}' already exists"
        )

    try:
        new_card = await create_card(db, card_data)
        return new_card
    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Error creating card: {str(e)}"
        )


# 2. ПОЛУЧИТЬ ВСЕ КАРТЫ
@app.get("/cards", response_model=List[CardResponse])
async def get_all_cards_endpoint(
        skip: int = 0,
        limit: int = 100,
        db: AsyncSession = Depends(get_db)
):
    """Get all cards with pagination"""
    cards = await get_all_cards(db, skip=skip, limit=limit)
    return cards if cards else []


# 3. ОБНОВИТЬ КАРТУ
@app.put("/cards/{card_id}", response_model=CardResponse)
async def update_card_endpoint(
        card_id: int,
        card_data: CardUpdate,
        db: AsyncSession = Depends(get_db)
):
    """Update an existing card"""
    try:
        updated_card = await update_card(db, card_id, card_data)

        if not updated_card:
            raise HTTPException(status_code=404, detail="Card not found")

        return updated_card
    except ValueError as e:
        raise HTTPException(status_code=409, detail=str(e))


# 4. УДАЛИТЬ КАРТУ
@app.delete("/cards/{card_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_card_endpoint(
        card_id: int,
        db: AsyncSession = Depends(get_db)
):
    """Delete a card by ID"""
    deleted = await delete_card(db, card_id)

    if not deleted:
        raise HTTPException(status_code=404, detail="Card not found")

    return None


# 5. ПОЛУЧИТЬ СЛУЧАЙНУЮ КАРТУ
@app.get("/card/random")
async def get_random_cards_endpoint(db: AsyncSession = Depends(get_db)):
    """Get 3 random cards with reversal logic"""

    try:
        # 1. Получаем карты
        cards_list = await get_random_cards(db, count=3)

        if not cards_list:
            raise HTTPException(status_code=404, detail="No cards found")

        result = []

        # 2. Обрабатываем каждую карту
        for card in cards_list:
            # Генерируем случайный переворот
            is_reversed = random.choice([True, False])

            # Логика выбора описания
            # Если карта перевернута И у нее заполнено поле reversed_description в БД
            if is_reversed and card.reversed_description:
                final_description = card.reversed_description
            else:
                final_description = card.description

            # Создаем словарь вручную
            card_dict = {
                "id": card.id,
                "name": card.name,
                "image_url": card.image_url,
                "description": final_description,
                "is_reversed": is_reversed
            }
            result.append(card_dict)

        return result

    except Exception as e:
        # Это поможет увидеть ошибку в терминале, если она еще есть
        print(f"ERROR in /card/random: {str(e)}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))


# 6. ПОЛУЧИТЬ ФОТО ПО ИМЕНИ
@app.get("/images/{filename}")
async def get_image(filename: str):
    """Get image by filename. Example: /images/card.jpg"""
    if ".." in filename or filename.startswith("/") or filename.startswith("\\"):
        raise HTTPException(status_code=400, detail="Invalid filename")

    file_path = Path("images") / filename

    if not file_path.exists():
        raise HTTPException(status_code=404, detail="Image not found")

    # Определяем MIME тип
    ext = filename.split('.')[-1].lower()
    media_type = "image/jpeg"
    if ext == "png":
        media_type = "image/png"
    elif ext == "gif":
        media_type = "image/gif"
    elif ext == "webp":
        media_type = "image/webp"

    return FileResponse(
        path=file_path,
        media_type=media_type,
        headers={"Content-Disposition": "inline"}
    )