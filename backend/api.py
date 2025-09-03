"""
Helios Backend API Endpoints
Purpose: FastAPI endpoints for CSV ingestion and schedule optimization.
Structure: /upload (CSV ingestion), /schedule (scheduling request)
"""
from fastapi import FastAPI, UploadFile, File, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import pandas as pd
from .data_models import Task, Employee, Instrument
from .rule_engine import basic_schedule
from .llm_client import call_gemini_llm


from fastapi.responses import JSONResponse
from fastapi.exception_handlers import RequestValidationError
from fastapi.exceptions import RequestValidationError

app = FastAPI(title="Helios Laboratory Scheduling API")

# Custom handler to print validation errors
@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    print("VALIDATION ERROR:", exc.errors())
    print("BODY:", await request.body())
    return JSONResponse(
        status_code=422,
        content={"detail": exc.errors(), "body": (await request.body()).decode()}
    )

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/upload/{entity}")
async def upload_csv(entity: str, file: UploadFile = File(...)):
    """
    Ingest a CSV file for tasks, employees, or instruments.
    Args:
        entity (str): 'tasks', 'employees', or 'instruments'.
        file (UploadFile): CSV file to ingest.
    Returns:
        dict: Parsed data or error message.
    Raises:
        HTTPException: If file is invalid or entity is unknown.
    """
    if not file.filename.endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only CSV files are allowed.")
    try:
        df = pd.read_csv(file.file)
        # TODO: Validate and convert to models
        return {"rows": df.head(5).to_dict(orient="records")}
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to parse CSV: {str(e)}")


from fastapi import Body
from typing import Optional

@app.post("/schedule")
async def schedule_tasks(
    tasks: List[Task] = Body(...),
    employees: List[Employee] = Body(...),
    instruments: List[Instrument] = Body(...),
    optimize: Optional[bool] = Body(False, description="If true, use LLM for advanced optimization."),
):
    # DEBUG: Log incoming request data for troubleshooting 422 errors
    print(f"DEBUG /schedule request: tasks={tasks}, employees={employees}, instruments={instruments}, optimize={optimize}")
    """
    Schedule tasks using rule engine and optionally advanced LLM optimization.
    Args:
        tasks (List[Task]): List of tasks.
        employees (List[Employee]): List of employees.
        instruments (List[Instrument]): List of instruments.
        optimize (bool): If true, use LLM for multi-objective optimization.
    Returns:
        dict: Optimized schedule and LLM summary.
    Data Contract:
        - Input: List[Task], List[Employee], List[Instrument], optimize (bool)
        - Output: schedule (list), llm_summary (str), message (str)
    Error Handling:
        - Returns HTTP 400 for invalid input or LLM errors.
    """
    # Convert Pydantic models to dicts for rule engine
    schedule = basic_schedule(
        [t.dict() for t in tasks],
        [e.dict() for e in employees],
        [i.dict() for i in instruments]
    )
    # Prepare prompt for LLM
    if optimize:
        prompt = (
            "Given the following laboratory schedule and resource constraints, optimize the assignments for minimal conflicts, maximal resource utilization, and fairness. Return the improved schedule as a JSON list and a summary.\n"
            f"Schedule: {schedule}\n"
            f"Tasks: {[t.dict() for t in tasks]}\n"
            f"Employees: {[e.dict() for e in employees]}\n"
            f"Instruments: {[i.dict() for i in instruments]}"
        )
    else:
        prompt = (
            "Given the following laboratory schedule, provide a summary and highlight any potential conflicts or improvements.\n"
            f"Schedule: {schedule}"
        )
    try:
        llm_response = call_gemini_llm(prompt)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"LLM error: {str(e)}")
    return {"schedule": schedule, "llm_summary": llm_response, "message": "Scheduling and LLM summary complete."}
