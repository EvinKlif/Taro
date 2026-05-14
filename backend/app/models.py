from sqlalchemy import String, Text
from sqlalchemy.orm import Mapped, mapped_column
from .database import Base  # Относительный импорт


class Card(Base):
    __tablename__ = "cards"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    image_url: Mapped[str] = mapped_column(String(500), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    reversed_description: Mapped[str | None] = mapped_column(Text, nullable=True)

    def __repr__(self):
        return f"<Card(id={self.id}, name='{self.name}')>"