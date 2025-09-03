"""
Helios Rule Engine
Purpose: Implements scheduling logic for laboratory tasks, employees, and instruments using constraint checks.
Structure: Uses rule_constraints.py for skills, availability, and conflict detection.
"""

from typing import List, Dict, Any
from .rule_constraints import check_employee_skills, check_availability, detect_conflicts

def basic_schedule(
    tasks: List[Dict[str, Any]],
    employees: List[Dict[str, Any]],
    instruments: List[Dict[str, Any]]
) -> List[Dict[str, Any]]:
    """
    Assigns tasks to qualified, available employees and instruments.

    Args:
        tasks: List of task dicts.
        employees: List of employee dicts.
        instruments: List of instrument dicts.

    Returns:
        List of scheduled task dicts with assignments and conflict notes if any.

    Limitations:
        - Greedy assignment, no optimization.
        - Placeholder time slots.
    """
    from datetime import datetime, timedelta
    schedule = []
    # Helper: parse ISO string
    def parse_time(s):
        return datetime.fromisoformat(s) if s else None
    # For each task, try to find a valid slot and resources
    # Track used slots for employees and instruments
    used_emp_slots = set()
    used_inst_slots = set()
    for task in tasks:
        assigned = False
        duration = timedelta(hours=task.get("duration", 1))
        earliest = parse_time(task.get("earliest_start"))
        latest = parse_time(task.get("latest_end"))
        # Try all combinations for fair assignment
        for emp in employees:
            if not check_employee_skills(task, emp):
                continue
            for emp_slot in emp.get("availability", []):
                emp_start = parse_time(emp_slot)
                if earliest and emp_start < earliest:
                    continue
                if latest and emp_start + duration > latest:
                    continue
                if not check_availability(emp, emp_slot):
                    continue
                if (emp["id"], emp_slot) in used_emp_slots:
                    continue
                for inst in instruments:
                    # Instrument must match required type or name
                    if not any(
                        req in [inst.get("type"), inst.get("name")] for req in task.get("required_instruments", [])
                    ):
                        continue
                    for inst_slot in inst.get("availability", []):
                        inst_start = parse_time(inst_slot)
                        if inst_start != emp_start:
                            continue
                        if not check_availability(inst, inst_slot):
                            continue
                        if (inst["id"], inst_slot) in used_inst_slots:
                            continue
                        # Assign
                        end_time = (emp_start + duration).isoformat()
                        schedule.append({
                            "task_name": task.get("name", ""),
                            "employee_name": emp.get("name", ""),
                            "instrument_name": inst.get("name", ""),
                            "start_time": emp_start.isoformat(),
                            "end_time": end_time
                        })
                        used_emp_slots.add((emp["id"], emp_slot))
                        used_inst_slots.add((inst["id"], inst_slot))
                        assigned = True
                        break
                    if assigned:
                        break
                if assigned:
                    break
            if assigned:
                break
        if not assigned:
            schedule.append({
                "task_name": task.get("name", ""),
                "employee_name": None,
                "instrument_name": None,
                "start_time": task.get("earliest_start", ""),
                "end_time": task.get("latest_end", ""),
                "note": "No qualified/available resources or time slot"
            })
    # Conflict detection
    conflicts = detect_conflicts(schedule)
    if conflicts:
        for c in conflicts:
            schedule.append({"conflict": c})
    return schedule
