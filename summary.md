# Helios Laboratory Scheduling Tool — Project Summary

## Overview
Helios is a full-stack, cross-platform laboratory scheduling and optimization tool designed to manage laboratory tasks, resources (employees, instruments), and generate optimal schedules using a Python-based rule engine and Gemini Flash LLM. The project is engineered for maintainability, scalability, security, and accessibility, following strict coding, documentation, and testing standards.

---

## 1. Purpose & Vision
- **Goal:** Streamline laboratory operations by automating task scheduling, resource allocation, and conflict detection.
- **Key Features:**
  - CSV-based data ingestion for tasks, employees, and instruments
  - Automated, constraint-aware scheduling
  - Schedule visualization and user-friendly dashboard
  - LLM-powered optimization and summarization
  - Robust error handling, accessibility, and security

---

## 2. Architecture & Code Structure

### Directory Layout
- `frontend/` — Next.js app (UI, CSV upload, schedule preview, dashboard)
- `backend/` — Python FastAPI app (rule engine, REST APIs, LLM integration)
- `data/` — Sample/test CSVs, data processing scripts
- `tests/` — Unit/integration tests for backend and frontend
- `context.md` — Project context, requirements, design notes, outstanding issues
- `summary.md` — (This file) Comprehensive project summary

### Backend Structure
- `backend/app.py` — FastAPI app entry point
- `backend/api.py` — REST API endpoints (CSV upload, scheduling)
- `backend/data_models.py` — Pydantic models for Task, Employee, Instrument
- `backend/rule_engine.py` — Core scheduling logic (uses rule_constraints.py)
- `backend/rule_constraints.py` — Pure functions for skills, availability, and conflict detection
- `backend/llm_client.py` — Gemini Flash LLM integration (API key via .env)
- `backend/requirements.txt` — Dependency list
- `.env.example` — Environment variable template
- `.gitignore` — Excludes secrets and unnecessary files

### Frontend Structure
- `frontend/pages/index.js` — Dashboard, CSV upload, schedule preview
- `frontend/pages/_app.js` — App wrapper, error boundary
- `frontend/pages/404.js`, `500.js` — Custom error pages
- `frontend/components/CsvUpload.js` — CSV upload UI
- `frontend/components/SchedulePreview.js` — Schedule visualization
- `frontend/components/ErrorBoundary.js` — Robust error handling
- `frontend/__tests__/` — Unit tests for all major components/pages

### Data & Tests
- `data/` — employees-sample.csv, instruments-sample.csv, tasks-sample.csv
- `tests/` — test_api.py (backend API tests), frontend/__tests__ (React component tests)

---

## 3. Data Models
- **Task:** id, name, duration, required_instruments, assigned_employee, etc.
- **Employee:** id, name, skills, availability, etc.
- **Instrument:** id, name, type, availability, etc.

---

## 4. Technology Stack
- **Frontend:**
  - Next.js (v14.2.30+)
  - React (v18+)
  - Tailwind CSS
  - Framer Motion
  - Jest, React Testing Library (unit tests)
- **Backend:**
  - Python 3.10+
  - FastAPI (v0.110.2)
  - Pydantic
  - requests, httpx, python-dotenv
  - Gemini Flash LLM (REST API)
  - pandas, python-multipart
  - pytest (unit/integration tests)
- **DevOps & Tooling:**
  - .env for secrets
  - .gitignore for secret management
  - Prettier, Black (formatting)

---

## 5. Features & Progress

### Implemented (MVP)
- [x] Project structure scaffolded (frontend, backend, tests, context.md)
- [x] CSV upload (frontend/backend)
- [x] Schedule visualization (frontend)
- [x] REST APIs for data ingestion, scheduling (backend)
- [x] Python rule engine (basic_schedule) with constraint checks
- [x] Gemini Flash LLM integration (backend)
- [x] Error handling (frontend/backend)
- [x] Secret management (.env, .gitignore)
- [x] Unit tests for backend API and frontend components

### In Progress / Next Steps
- [ ] Dynamic time slot and duration handling in scheduling
- [ ] Advanced optimization (LLM-driven, multi-objective)
- [ ] Enhanced schedule visualization (Framer Motion, accessibility)
- [ ] More comprehensive test coverage (edge cases, integration)
- [ ] Internationalization (i18n) and localization
- [ ] Performance profiling and optimization

---

## 6. Rule Engine & Constraints
- All scheduling logic passes through `backend/rule_engine.py`.
- Constraint checks (skills, availability, conflicts) are pure functions in `backend/rule_constraints.py`.
- LLM integration is handled in `backend/llm_client.py` (API key via .env, never committed).
- Data contracts and error handling are documented in code and context.md.

---

## 7. Security, Privacy, and Compliance
- All user input is validated and sanitized.
- Secrets are stored in .env (never committed).
- Dependencies are cross-platform, secure, and well-maintained.
- No deprecated or vulnerable packages are used.
- Error logs redact sensitive information.

---

## 8. Accessibility & Usability
- UI is designed for accessibility (WCAG 2.1 AA+), keyboard/screen reader friendly.
- Semantic HTML and ARIA attributes are used.
- Error messages are clear and actionable.

---

## 9. Testing & Quality Assurance
- Unit, integration, and end-to-end tests for all features
- TDD where feasible; automated tests on every commit/PR
- Realistic, anonymized test data in `data/`
- Test coverage tracked in context.md

---

## 10. Outstanding Issues & Technical Debt
- **Outstanding:**
  - Frontend: Schedule visualization is basic; needs Framer Motion and accessibility enhancements
  - Dynamic time slot and advanced optimization not yet implemented
- **Technical Debt:**
  - None (as of initial setup)

---

## 11. Collaboration & Workflow
- All code is peer-reviewed before merging
- context.md is updated after every change
- Atomic commits with descriptive messages
- Issue tracking for bugs, enhancements, and technical debt
- Code of conduct and collaboration guidelines enforced

---

## 12. Dependencies
- **Frontend:** next, react, react-dom, tailwindcss, autoprefixer, postcss, framer-motion
- **Backend:** fastapi, uvicorn, pandas, python-multipart, httpx, requests, python-dotenv
- All dependencies are LTS, non-deprecated, and cross-platform

---

## 13. References
- See `context.md` for up-to-date requirements, design notes, and outstanding issues.
- See `tests/` and `frontend/__tests__/` for test coverage.
- See `backend/rule_engine.py` and `backend/rule_constraints.py` for core scheduling logic.

---

*This summary is up-to-date as of July 15, 2025. For the latest project context and technical details, always refer to `context.md`.*
