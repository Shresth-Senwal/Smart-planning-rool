# Helios Laboratory Scheduling Tool

This repository contains Helios — a full-stack laboratory scheduling tool combining a React/Next.js frontend with a Python FastAPI backend and a simple rule engine (with optional Gemini LLM optimization).

## Quick summary
- Frontend: `frontend/` (Next.js, Tailwind CSS)
- Backend: `backend/` (FastAPI, Pydantic models, rule engine)
- Sample data: `sample data/`
- Tests: `tests/` and `frontend/__tests__/`

## Checklist (what this README covers)
- Prerequisites
- Create & activate Python virtualenv
- Install backend and frontend dependencies
- Run backend and frontend locally (PowerShell commands included)
- CSV data format and samples
- API contract examples (`/upload/{entity}` and `/schedule`)
- Running tests
- Troubleshooting and next steps

---

## Prerequisites
- Git (local repo already supported)
- Python 3.10+ (or latest 3.x LTS)
- Node.js 18+ and npm
- PowerShell (examples below are for Windows PowerShell; on macOS/Linux, adapt activation commands)

If you intend to use the Gemini LLM integration, obtain an API key and store it in the backend `.env` (see "Environment variables").

## Environment variables
Create `backend/.env` (do NOT commit) with at least:

GEMINI_API_KEY="your_api_key_here"

The backend code uses `python-dotenv` to read `.env`. Alternatively set the env var for your session:

PowerShell example:

```powershell
setx GEMINI_API_KEY "your_api_key_here"
```

Restart the terminal after `setx` so new processes see the variable.

---

## Local setup (PowerShell)

1) Create and activate Python virtual environment, install backend deps

```powershell
cd C:\D_Drive\Projects\Innominds\v2
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install --upgrade pip
pip install -r backend/requirements.txt
```

2) Install frontend dependencies and run the dev server

```powershell
cd frontend
npm install
npm run dev
```

The frontend dev server typically runs at http://localhost:3000
Start the backend (new terminal / activated venv):

```powershell
cd C:\D_Drive\Projects\Innominds\v2
uvicorn backend.api:app --reload --host 127.0.0.1 --port 8000
```

The backend listens by default at http://127.0.0.1:8000

---

## CSV Data formats
Place your sample CSV files in `sample data/` or upload via the frontend UI. The CSVs should use these headers (case-insensitive matching is implemented in the frontend):

- Tasks CSV (example headers):

```
id,title,estimatedTime,requiredSkills
1,API Purity Analysis,4,HPLC
2,Tablet Dissolution Profile,6,Dissolution
```

- Employees CSV (example headers):

```
id,name,skills,availability
1,Dr. Sarah Johnson,HPLC,"2025-07-15T09:00,2025-07-15T13:00"
```

- Instruments CSV (example headers):

```
id,name,type,availability
1,HPLC-001 Agilent 1260,HPLC,"2025-07-15T09:00,2025-07-15T13:00"
```

Notes:
- `estimatedTime` (or `duration`) is a number (hours). Rows missing a numeric duration are ignored by the frontend mapping to avoid validation errors.
- `availability` must be ISO-like datetime strings (YYYY-MM-DDTHH:MM). Multiple slots comma-separated.
- `requiredSkills` / `required_instruments` in tasks map to employee `skills` for qualification matching.

---

## API Endpoints (backend)

- `POST /upload/{entity}`
  - entity: `tasks`, `employees`, or `instruments`
  - Accepts a CSV upload (multipart/form-data). The endpoint reads CSV and returns parsed rows for quick preview (internal use by the frontend).

- `POST /schedule`
  - Body: JSON with three arrays: `tasks`, `employees`, `instruments`. Each array item must match the Pydantic models defined in `backend/data_models.py`.
  - Example body (short):

```json
{
  "tasks": [{"id":1, "name":"API Purity Analysis", "duration":4, "required_instruments":["HPLC"]}],
  "employees": [{"id":1, "name":"Dr. Sarah Johnson", "skills":["HPLC"], "availability":["2025-07-15T09:00"]}],
  "instruments": [{"id":1, "name":"HPLC-001 Agilent 1260","type":"HPLC","availability":["2025-07-15T09:00"]}]
}
```

The backend returns a `schedule` list and an `llm_summary` string (LLM may be used depending on `optimize` flag and API key availability).

---

## Running tests

- Backend tests (pytest):

```powershell
cd C:\D_Drive\Projects\Innominds\v2
.\.venv\Scripts\Activate.ps1
pip install pytest
pytest -q
```

- Frontend tests (Jest):

```powershell
cd frontend
npm test
```

---

## Troubleshooting

- 422 validation errors when calling `/schedule` usually mean invalid or missing fields. Ensure `duration` is numeric and `availability` is ISO-like datetime strings.
- If tasks are unassigned:
  - Confirm at least one employee has the skill listed in the task's `requiredSkills`/`required_instruments`.
  - Confirm employee and instrument availability slots match and are not double-booked.
- LLM errors: ensure `GEMINI_API_KEY` is set in `backend/.env` or environment.

Logs and debug prints are available in the backend console (FastAPI validation handler prints incoming request body on validation errors).

---

## Contribution & Workflow

- Branching: create feature branches from `main`. Use atomic commits and descriptive messages.
- Tests: add unit tests for new features and edge cases.
- Update `context.md` after significant design changes.

---

## Next steps and improvements
- Implement dynamic time windows and duration handling in the rule engine.
- Improve scheduling fairness and optimization (LLM-driven multi-objective or MILP solver).
- Enhance frontend visualization with Framer Motion and full accessibility checks.

---

If you want, I can also:
- add a short `Makefile` or PowerShell script to simplify bootstrapping;
- add CI configuration (GitHub Actions) to run tests on each PR;
- or create a small example `backend/.env.example` file with keys documented.

Happy to implement any of the above.
