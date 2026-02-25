## Smart Reward Bin Monorepo

Foundational boilerplate for a "Smart Reward Bin" web application used by a student team.  
This monorepo contains a React (Vite) + Tailwind CSS frontend and a FastAPI + SQLAlchemy backend prepared to use PostgreSQL.

---

### Tech Stack

- **Frontend**: React 18, Vite 5, Tailwind CSS
- **Backend**: FastAPI, SQLAlchemy, Uvicorn
- **Database**: PostgreSQL (via SQLAlchemy + `psycopg2-binary`)
- **Language**: TypeScript-ready frontend (JSX today), Python 3.10+ backend

---

### Directory Structure

```text
.
├── client/                     # React (Vite) + Tailwind frontend
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── postcss.config.cjs
│   ├── tailwind.config.js
│   └── src/
│       ├── main.jsx           # React entrypoint
│       ├── App.jsx            # Main application shell
│       └── index.css          # Tailwind entry + global styles
│
├── server/                     # FastAPI backend
│   ├── main.py                # FastAPI app + /health endpoint
│   └── requirements.txt       # Backend Python dependencies
│
├── docs/
│   └── api.md                 # Placeholder for API documentation
│
├── .gitignore                 # Node + Python + editor ignores
└── README.md                  # This file
```

---

### Getting Started (For Students)

#### 1. Prerequisites

- **Node.js**: v18+ (recommended)
- **Python**: 3.10+ (3.11 recommended)
- **PostgreSQL**: local instance or remote DB (optional to start; required for real data)
- **Git**: to clone and work on feature branches

---

### Backend Setup (FastAPI + SQLAlchemy)

From the project root:

```bash
cd server
python -m venv .venv
# Windows PowerShell
.venv\\Scripts\\Activate.ps1
# or Windows cmd
.venv\\Scripts\\activate.bat

pip install --upgrade pip
pip install -r requirements.txt
```

#### Configure Database

The backend is prepared to talk to PostgreSQL using SQLAlchemy.  
Create a `.env` file in `server/` (not committed because of `.gitignore`) with something like:

```env
DATABASE_URL=postgresql+psycopg2://postgres:postgres@localhost:5432/smart_reward_bin
```

> Note: No models or migrations are defined yet; this is intentionally left for students to implement.

#### Run the Backend

From `server/`:

```bash
uvicorn server.main:app --reload --host 0.0.0.0 --port 8000
```

Then open:

- **Swagger UI**: `http://localhost:8000/docs`
- **Health check**: `http://localhost:8000/health`

---

### Frontend Setup (React + Vite + Tailwind)

From the project root:

```bash
cd client
npm install
npm run dev
```

Then open the URL shown in the terminal (by default `http://localhost:5173`).

The main entry points for students are:

- `client/src/App.jsx` – top-level React component and layout
- `server/main.py` – FastAPI app and routing entry

---

### Suggested Work Split for 5 Students

- **Student 1 – Frontend Shell & Routing**
  - Create basic pages (Dashboard, Bin Detail, Rewards, Settings)
  - Add React Router and layout components
- **Student 2 – Frontend Data & State**
  - Implement API client wrappers
  - Manage global state (e.g. Context or a state library)
- **Student 3 – Backend API Design**
  - Design and document endpoints in `docs/api.md`
  - Implement FastAPI routers (e.g. `/api/v1/bins`, `/api/v1/rewards`)
- **Student 4 – Database & Models**
  - Define SQLAlchemy models (Bins, Users, Events, Rewards)
  - Set up Alembic or other migration tooling (optional stretch)
- **Student 5 – Integration & DevOps**
  - Wire frontend to real backend endpoints
  - Add environment handling, basic testing, and CI later if desired

---

### Health Check Endpoint (Backend)

The backend currently exposes:

```bash
GET /health  ->  {"status": "ok", "service": "smart-reward-bin-api"}
```

Use this to verify that the backend is running correctly before building features.

---

### Notes for Future Enhancements

- Add dedicated `app/` package in `server/` for routers, models, and services.
- Introduce environment-specific settings (dev/test/prod) using `pydantic-settings`.
- Add tests (e.g. `pytest`) and linters/formatters (e.g. Ruff, Black, ESLint, Prettier).
- Consider a root-level `docker-compose.yml` to spin up PostgreSQL + backend + frontend quickly.

