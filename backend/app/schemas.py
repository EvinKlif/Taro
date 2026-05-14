# app/schemas.py
from pydantic import BaseModel, ConfigDict, Field
from typing import Optional, List

class CardBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=200)
    image_url: str = Field(..., max_length=500)
    description: str = Field(..., min_length=1)
    reversed_description: str = Field(..., min_length=1)

class CardCreate(CardBase):
    pass

class CardUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=200)
    image_url: Optional[str] = Field(None, max_length=500)
    description: Optional[str] = Field(None, min_length=1)
    reversed_description: str = Field(..., min_length=1)

class CardResponse(CardBase):
    id: int
    model_config = ConfigDict(from_attributes=True)

class RandomCardsResponse(BaseModel):
    cards: List[CardResponse]