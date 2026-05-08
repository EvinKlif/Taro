from pydantic import BaseModel

class EventCreate(BaseModel):
    anon_id: str
    event_name: str