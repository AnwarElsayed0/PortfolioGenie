# Portfolio Genie

An AI-powered portfolio builder for students and fresh graduates. Users create an account, build a portfolio step by step, polish the text with AI, and share it with a short link.

## Features

- **Login / Sign up:** accounts with encrypted passwords and secure sessions.
- **Database:** every user's portfolio is saved in a SQLite database (auto-save while typing).
- **Portfolio Builder:** a 5-step form (Info, About, Skills, Projects, Publish).
- **AI Writing Assistant:** improves About Me and project descriptions with Google Gemini.
- **3 Templates:** Minimal, Bento Grid, Notebook, with a live preview (desktop / tablet / mobile).
- **Share:** a short public link (`#/p/<code>`) that anyone can open without logging in.
- **Download:** export the portfolio as a standalone HTML file.
- **Dark mode.**

## Tech stack

| Part | Technology |
|------|-----------|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS |
| Backend | Node.js (built-in `http` module, no framework) |
| Database | SQLite via Node's built-in `node:sqlite` |
| Security | `crypto.scrypt` password hashing, HttpOnly session cookie |
| AI | Google Gemini API (called only from the server) |

## Project structure

```
server/
  server.mjs    main server + routes (register, login, portfolio, AI)
  db.mjs        database tables and queries
  auth.mjs      password hashing, sessions, login protection
  validate.mjs  checks all incoming data
  ai.mjs        Gemini connection
  utils.mjs     small helpers
src/
  pages/        Landing, Login, Workspace, Builder, Shared
  components/   Header, Stepper, Preview, AISuggest, ui
  templates/    Minimal, Bento, Notebook
  lib/          api.ts (talks to server), usePortfolio.ts (load + auto-save)
```

## Database tables

`users` 1—1 `portfolios` 1—N `skills` / `projects`, plus `sessions` (login sessions).

## Installation

Requires **Node.js 22.13 or newer**.

```bash
npm install
cp .env.example .env      # then put your GEMINI_API_KEY inside .env
```

Run two terminals:

```bash
npm run api    # terminal 1: backend on http://localhost:8787
npm run dev    # terminal 2: frontend on http://localhost:5173
```

The database file is created automatically at `server/data/portfolio-genie.db`.
The app works without a Gemini key; only the "Improve with AI" buttons need it.

## Production build

```bash
npm run build
```

Set `NODE_ENV=production` for the API when using HTTPS so the cookie gets the `Secure` flag.

## Notes

- Never commit `.env` or the `server/data` folder (both are in `.gitignore`).
- Set `GEMINI_MODEL` in `.env` to change the Gemini model.
