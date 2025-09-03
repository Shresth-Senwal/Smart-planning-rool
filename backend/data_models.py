"""
Helios Data Models
Purpose: Define Python data models for tasks, employees, and instruments based on sample CSVs.
Structure: Pydantic models for FastAPI validation.
"""
from pydantic import BaseModel, Field
from typing import List, Optional


class Task(BaseModel):
    """
    Lab task model.
    Attributes:
        id (int): Unique task identifier.
        name (str): Task name.
        duration (float): Task duration in hours.
        required_instruments (List[str]): Instrument names/types required.
        assigned_employee (Optional[int]): Assigned employee ID.
        earliest_start (Optional[str]): ISO datetime for earliest start.
        latest_end (Optional[str]): ISO datetime for latest end.
    """
    id: int
    name: str
    duration: float
    required_instruments: List[str]
    assigned_employee: Optional[int] = None
    earliest_start: Optional[str] = None
    latest_end: Optional[str] = None


class Employee(BaseModel):
    """
    Lab employee model.
    Attributes:
        id (int): Unique employee identifier.
        name (str): Employee name.
        skills (List[str]): List of skills.
        availability (List[str]): ISO datetimes for available time slots.
    """
    id: int
    name: str
    skills: List[str]
    availability: List[str]  # ISO datetimes


class Instrument(BaseModel):
    """
    Lab instrument model.
    Attributes:
        id (int): Unique instrument identifier.
        name (str): Instrument name.
        type (str): Instrument type/category.
        availability (List[str]): ISO datetimes for available time slots.
    """
    id: int
    name: str
    type: str
    availability: List[str]  # ISO datetimes
