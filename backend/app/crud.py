# app/crud.py
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from app.models import Card
from app.schemas import CardCreate, CardUpdate


async def get_random_card(db: AsyncSession) -> Card | None:
    """Get random card"""
    stmt = select(Card).order_by(func.random()).limit(1)
    result = await db.execute(stmt)
    return result.scalar_one_or_none()


async def get_random_cards(db: AsyncSession, count: int = 3) -> list[Card]:
    stmt = select(Card).order_by(func.random()).limit(count)
    result = await db.execute(stmt)
    return result.scalars().all()


async def get_all_cards(db: AsyncSession, skip: int = 0, limit: int = 100) -> list[Card]:
    """Get all cards with pagination"""
    stmt = select(Card).offset(skip).limit(limit)
    result = await db.execute(stmt)
    return result.scalars().all()


async def get_card_by_id(db: AsyncSession, card_id: int) -> Card | None:
    """Get card by ID"""
    stmt = select(Card).where(Card.id == card_id)
    result = await db.execute(stmt)
    return result.scalar_one_or_none()


async def check_duplicate_by_name(db: AsyncSession, name: str) -> Card | None:
    """Check if card with name exists"""
    stmt = select(Card).where(Card.name == name)
    result = await db.execute(stmt)
    return result.scalar_one_or_none()


async def create_card(db: AsyncSession, card_data: CardCreate) -> Card:
    """Create new card"""
    new_card = Card(
        name=card_data.name,
        image_url=card_data.image_url,
        description=card_data.description,
        reversed_description=card_data.reversed_description  # <-- Добавлено
    )
    db.add(new_card)
    await db.commit()
    await db.refresh(new_card)
    return new_card


async def update_card(db: AsyncSession, card_id: int, card_data: CardUpdate) -> Card | None:
    """Update card"""
    card = await get_card_by_id(db, card_id)
    if not card:
        return None

    if card_data.name is not None:
        card.name = card_data.name
    if card_data.image_url is not None:
        card.image_url = card_data.image_url
    if card_data.description is not None:
        card.description = card_data.description
    # <-- Добавлено обновление перевернутого описания
    if card_data.reversed_description is not None:
        card.reversed_description = card_data.reversed_description

    await db.commit()
    await db.refresh(card)
    return card


async def delete_card(db: AsyncSession, card_id: int) -> bool:
    """Delete card"""
    card = await get_card_by_id(db, card_id)
    if not card:
        return False

    await db.delete(card)
    await db.commit()
    return True