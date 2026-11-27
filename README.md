# Portfolio Genie

Portfolio Genie is a beginner-friendly portfolio builder for students and new graduates. It includes a guided editor, live preview, three portfolio layouts, HTML export, share links, account login, and per-account portfolio storage.


## Requirements
- Node.js 22.13 or newer (Node 22 is recommended because the server uses Node's built-in SQLite module).
- npm.

## Quick start on Windows
1. Extract this ZIP into a normal folder (not inside OneDrive if possible).
2. Open the folder in VS Code.
3. In the VS Code terminal, run `npm install` and wait until it finishes.
4. Copy `.env.example` to `.env`. AI text suggestions are optional; add your Gemini key to `.env` if you have one.
5. Double-click `start.bat`. It opens the API and frontend in two terminal windows.
6. Open the local Vite address shown in the Frontend window (usually `http://localhost:5173`).

## Quick start (manual)
Terminal 1: `npm run api`
Terminal 2: `npm run dev`
Open the Vite URL shown in Terminal 2.

## Build check
Run `npm run build` to type-check and create the production build.

## Features
- Register and sign in
- Passwords hashed with Node's built-in `scrypt`
- SQLite database for accounts, sessions, and portfolio data
- Step-by-step portfolio builder
- AI writing helper (optional; requires a Gemini API key)
- Minimal, Bento, and Notebook templates
- Desktop, tablet, and mobile preview
- Portfolio HTML download and shareable links
- Dark mode

## Data and account security
- SQLite creates the database at `server/data/portfolio-genie.sqlite` automatically.
- Passwords are stored as `scrypt` hashes, not plain text.
- Login cookies are HttpOnly and SameSite=Lax; production cookies also use Secure.
- Login and registration requests have a small in-memory rate limit.
- Portfolio and AI endpoints require an authenticated session.
- Do not commit `.env`, database files, or API keys.


## AI helper
The AI writing helper requires a signed-in user and a valid `GEMINI_API_KEY` in `.env`. If no key is configured, account and portfolio features still work; AI rewriting is unavailable. The API key belongs in `.env` and must never be placed in frontend code.


## Common troubleshooting
- **Login page doesn't finish loading:** check that both API and frontend windows are open.
- **Port 8787 is already in use:** stop the other Portfolio Genie API process before running another.
- **AI helper says the key is missing:** add a valid `GEMINI_API_KEY` to `.env`, then restart the API window.
- **Build errors:** make sure `npm install` completed successfully, then run `npm run build` again.
- **The database is created automatically:** it is stored in `server/data`. Keep the folder writable.
