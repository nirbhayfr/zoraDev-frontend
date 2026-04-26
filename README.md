# Task Manager — Frontend

React frontend for the ZoraDev Task Manager selection task.

---

## Live Link

**Frontend:** [https://zora-dev-frontend.vercel.app]

---

## How to Run Locally

### 1. Clone the repository

```bash
git clone - https://github.com/nirbhayfr/zoraDev-frontend.git
cd - zoraDev-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the dev server

```bash
npm run dev
```

Frontend runs at: `http://localhost:5173`

> **Note:** The app points to the deployed backend at `https://zoradev-backend.onrender.com/api/v1/task` by default. To use a local backend instead, update `BASE_URL` in `src/api/api.js`.

---

## Folder Structure

```
src/
├── api/
│   └── api.js              # All API calls (fetch, create, delete, toggle)
├── components/
│   └── TaskManager.jsx     # Main UI — task list, add form, delete & toggle
└── main.jsx                # React entry point
```

---

## Assumptions & Decisions

- **API layer is separate.** All fetch logic lives in `src/api/api.js` rather than inside the component, so the base URL is easy to change and the component stays focused on UI.
- **No state management library.** Plain `useState` and `useEffect` are sufficient for this scale.
- **Bonus toggle included.** Each task has a checkbox that calls `PATCH /task/:id/toggle` on the backend to mark it complete or incomplete.
- **Minimal styling.** Inline styles with a monospace font — no CSS file or UI library.
