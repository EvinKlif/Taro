from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.orm import DeclarativeBase
from datetime import datetime

# Используем стандартный базовый класс
class Base(DeclarativeBase):
    pass

class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    anon_id = Column(String, nullable=False, index=True)
    event_name = Column(String, nullable=False, index=True)
    created_at = Column(DateTime, default=datetime.utcnow)