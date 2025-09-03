# Helios Laboratory Scheduling Tool — Project Context

## Purpose
Helios is a full-stack laboratory scheduling tool for managing laboratory tasks, resources (employees, instruments), and optimizing schedules using a Python-based rule engine and Gemini Flash LLM.

## Architecture
- **frontend/**: Next.js, Tailwind CSS, Framer Motion — UI, CSV upload, schedule visualization
- **backend/**: Python (FastAPI/Flask), rule engine, Gemini Flash LLM integration, REST APIs
- **data/**: Sample/test CSVs, data processing scripts
- **tests/**: Unit/integration tests
- **context.md**: Project context, requirements, design notes, outstanding issues

## Data Models
- **Task**: id, name, duration, required_instruments, assigned_employee, etc.
- **Employee**: id, name, skills, availability, etc.
- **Instrument**: id, name, type, availability, etc.



## Features (MVP)
- CSV upload (tasks, employees, instruments) — implemented in frontend (CsvUpload.js) and backend API endpoints (upload/{entity})
- Schedule visualization — SchedulePreview.js component (frontend)
- REST APIs for data ingestion, scheduling, optimization — FastAPI endpoints in backend/api.py
- Python rule engine for scheduling — basic_schedule implemented in backend/rule_engine.py and wired to /schedule endpoint
- Gemini Flash LLM for optimization — integrated in /schedule endpoint via llm_client.py, API key via .env (never committed)


## Recent Updates
- Project structure scaffolded (frontend, backend, tests, context.md)
- Frontend: CSV upload, schedule preview, dashboard integration
- Backend: FastAPI endpoints for CSV ingestion and scheduling; rule engine (basic_schedule) implemented and integrated
- Tests: Initial backend API tests (test_api.py)


## Test Coverage
- Backend API endpoints: upload, schedule (unit tests in tests/test_api.py)
- Frontend: CsvUpload, SchedulePreview, and dashboard page (unit tests in frontend/__tests__)


## Outstanding Issues
- Frontend: Schedule visualization is basic; add Framer Motion and accessibility enhancements

## Technical Debt
- None (initial setup)

## Dependencies
- Frontend: next, react, react-dom, tailwindcss, autoprefixer, postcss, framer-motion
- Backend: fastapi, uvicorn, pandas, python-multipart, httpx, requests, python-dotenv

## Outstanding Issues
- Frontend: Schedule visualization is basic; add Framer Motion and accessibility enhancements
- Backend: Dynamic time slot and duration handling not yet implemented
- Backend: Advanced optimization (LLM-driven, multi-objective) pending
- Test coverage: Needs expansion for new features and edge cases

## Next Features & Design Notes (July 2025)
- Dynamic time slot and duration handling: Update rule engine and data models to support flexible scheduling windows and variable task durations.
- Advanced optimization: Integrate multi-objective optimization via Gemini Flash LLM; document data contracts and error handling.
- Enhanced schedule visualization: Use Framer Motion for animations, improve accessibility (ARIA, keyboard navigation).
- Internationalization: Prepare frontend for i18n, externalize user-facing strings.
- Test coverage: Add regression, edge case, and integration tests for all new features.

## Technical Debt
- None (as of July 2025)

## Dependencies
- Frontend: next, react, react-dom, tailwindcss, autoprefixer, postcss, framer-motion
- Backend: fastapi, uvicorn, pandas, python-multipart, httpx, requests, python-dotenv

## Dependency Notes
- All dependencies are LTS, non-deprecated, and cross-platform. Document new dependencies and their purposes here as features are implemented.
