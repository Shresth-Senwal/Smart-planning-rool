"""
Helios Backend API Tests
Purpose: Unit tests for FastAPI endpoints (CSV upload, scheduling).
Structure: Uses pytest and httpx.
"""
import pytest
from fastapi.testclient import TestClient
from backend.api import app

client = TestClient(app)

def test_upload_csv_invalid_file():
    response = client.post("/upload/tasks", files={"file": ("test.txt", b"not a csv")})
    assert response.status_code == 400
    assert "Only CSV files are allowed" in response.text

def test_upload_csv_valid_file():
    csv_content = b"id,name,duration,required_instruments\n1,Test Task,2.5,Microscope"
    response = client.post("/upload/tasks", files={"file": ("tasks.csv", csv_content)})
    assert response.status_code == 200
    assert "rows" in response.json()


def test_schedule_tasks_empty():
    response = client.post("/schedule", json={"tasks": [], "employees": [], "instruments": []})
    assert response.status_code == 200
    assert "schedule" in response.json()

def test_schedule_tasks_with_optimize_flag(monkeypatch):
    # Patch LLM call to avoid real API call
    def fake_llm(prompt):
        return "Optimized schedule: ..."
    monkeypatch.setattr("backend.llm_client.call_gemini_llm", fake_llm)
    # Minimal valid data
    tasks = [{"id": 1, "name": "T1", "duration": 1, "required_instruments": ["Microscope"], "earliest_start": "2025-07-15T09:00", "latest_end": "2025-07-15T12:00"}]
    employees = [{"id": 1, "name": "Alice", "skills": ["Microscope"], "availability": ["2025-07-15T09:00"]}]
    instruments = [{"id": 1, "name": "Microscope", "type": "Optical", "availability": ["2025-07-15T09:00"]}]
    response = client.post("/schedule", json={"tasks": tasks, "employees": employees, "instruments": instruments, "optimize": True})
    assert response.status_code == 200
    data = response.json()
    assert "llm_summary" in data
    assert "Optimized schedule" in data["llm_summary"]

def test_schedule_tasks_llm_error(monkeypatch):
    def fake_llm(prompt):
        raise RuntimeError("LLM failure")
    monkeypatch.setattr("backend.llm_client.call_gemini_llm", fake_llm)
    tasks = [{"id": 1, "name": "T1", "duration": 1, "required_instruments": ["Microscope"], "earliest_start": "2025-07-15T09:00", "latest_end": "2025-07-15T12:00"}]
    employees = [{"id": 1, "name": "Alice", "skills": ["Microscope"], "availability": ["2025-07-15T09:00"]}]
    instruments = [{"id": 1, "name": "Microscope", "type": "Optical", "availability": ["2025-07-15T09:00"]}]
    response = client.post("/schedule", json={"tasks": tasks, "employees": employees, "instruments": instruments, "optimize": True})
    assert response.status_code == 400
    assert "LLM error" in response.text
