# Portfolio Genie — Discussion Notes

## Project overview
Portfolio Genie is a web app that helps students and new graduates create a personal portfolio without needing to design or code a page manually. The user fills a guided form, previews the result, chooses a layout, and exports or shares the portfolio.


## Main user flow
1. Register or sign in.
2. Enter basic information (name and job title).
3. Write an About section (optionally improve it with AI).
4. Add skills.
5. Add projects and descriptions (optionally improve project wording with AI).
6. Select one of the templates.
7. Review the live preview.
8. Download a standalone HTML file or create a share link.

## Technology stack
- React + TypeScript: UI components and application state.
- Vite: local development server and frontend build tool.
- Tailwind CSS: utility-based styling.
- Node.js HTTP server: API routes for authentication, portfolio storage, and AI helper.
- SQLite: persistent account, session, and portfolio tables.
- Node `scrypt`: password hashing.
- Gemini API (optional): text rewriting helper.

## Architecture in simple words
The React frontend shows the screens and collects data. It sends authenticated API requests to the Node server. The server validates requests and uses SQLite to save/retrieve each account's portfolio. The AI helper sends only the text being improved and its limited context to Gemini when a key is configured. The templates render portfolio data into the selected design.

## Database tables
- `users`: user ID, name, email, password hash, created time.
- `sessions`: random session token, user ID, expiry.
- `portfolios`: user ID, JSON portfolio content, last updated time.

## Security points to explain
- Passwords are hashed with scrypt instead of saved as readable text.
- Session cookie is HttpOnly, SameSite=Lax and Secure in production.
- API endpoints that read or save portfolio data require a valid session.
- Basic rate limiting slows repeated login/register/AI requests.
- AI API key is kept in server-side environment variables, not in the frontend.

## Limitations / honest notes
- AI helper is optional and needs a Gemini API key.
- Share links encode portfolio data into the URL. Treat a share link as public to anyone who receives it; don't put private information into a portfolio.
- The API's rate limiting is in-memory, so it resets when the server restarts and is not a substitute for a production-grade reverse proxy limit.
- Node's SQLite support is built in and experimental in some Node 22 releases.
- A full frontend build could not be verified in this workspace because dependency installation was interrupted; run `npm install` and `npm run build` locally before presenting the project as fully tested.

## Demo checklist
- Create an account with a fresh email.
- Sign out and sign back in.
- Enter name and job title.
- Write a short About section.
- Add at least two skills and one project.
- Test AI suggestion if the API key is configured.
- Switch templates.
- Test desktop/tablet/mobile preview.
- Download HTML and open the downloaded file in a browser.
- Share a link and open it in a private/incognito window.
- Test dark mode.

## Suggested short presentation script
“Portfolio Genie is a portfolio builder designed for students and fresh graduates. Instead of coding a portfolio page, users enter their information through a guided form. They can improve text with an optional AI helper, preview the design live, choose a template, and download or share the result. The project uses React and TypeScript for the frontend, a Node.js API for account and save operations, and SQLite for persistent user data. The main goal is to make portfolio creation simpler and faster while keeping the steps easy to follow.”
