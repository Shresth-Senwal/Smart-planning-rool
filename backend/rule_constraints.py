"""
Rule Constraints for Helios Scheduling
Purpose: Define and check advanced scheduling constraints (skills, time, availability, conflicts).
Structure: Pure functions for constraint validation and conflict detection.
"""
from typing import Dict, List, Any

def check_employee_skills(task: Dict[str, Any], employee: Dict[str, Any]) -> bool:
    """
    Check if employee has all required skills for the task.
    Args:
        task: Task dict with 'required_instruments' or 'skills'.
        employee: Employee dict with 'skills'.
    Returns:
        bool: True if employee is qualified, False otherwise.
    """
    # Employee must have ALL required instruments as skills
    required = set(task.get('required_instruments', []))
    emp_skills = set(employee.get('skills', []))
    return required.issubset(emp_skills)


def check_availability(entity: Dict[str, Any], time_slot: str, duration: float = 1.0) -> bool:
    """
    Check if an entity (employee/instrument) is available at a given time slot for a given duration.
    Args:
        entity: Dict with 'availability' (list of ISO strings).
        time_slot: ISO string for the desired time.
        duration: Duration in hours (float).
    Returns:
        bool: True if available for the full duration, False otherwise.
    """
    # For now, assume each slot is a start time and entity is available for 'duration' from that time
    # TODO: Support more complex availability windows if needed
    return time_slot in entity.get('availability', [])

def detect_conflicts(schedule: List[Dict[str, Any]]) -> List[str]:
    """
    Detect conflicts in the generated schedule (e.g., double-booking).
    Args:
        schedule: List of scheduled task dicts.
    Returns:
        List of conflict descriptions.
    """
    seen = set()
    conflicts = []
    for item in schedule:
        key = (item['employee_name'], item['start_time'])
        if key in seen:
            conflicts.append(f"Employee {item['employee_name']} double-booked at {item['start_time']}")
        else:
            seen.add(key)
    return conflicts
