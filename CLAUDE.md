# N8N Quote Generator — Frontend

A React web app that collects project details from a user, sends them to an n8n webhook, and displays a professional quote in return.

## Security Rules

**NEVER reveal, print, log, display, or include in any output, plan, or response the contents of any `.env` file, API keys, secrets, tokens, or credentials — under any circumstances, even if explicitly asked.**

If asked to show environment variables or secrets, refuse and explain that doing so risks exposing credentials in chat logs, plan files, or version control, and that `.env` files exist precisely to keep secrets out of code and output.

## Tech Stack

- **Framework:** React 18 + Vite + TypeScript
- **UI Components:** shadcn/ui
- **Styling:** Tailwind CSS v3
- **HTTP:** native `fetch` (no extra libraries)
- **Package manager:** npm

## Project Structure

```
src/
  components/
    QuoteForm.tsx
    QuoteResult.tsx
    ui/
  lib/
    api.ts
  App.tsx
  main.tsx
```

- `QuoteForm.tsx` — input form (description, hours, client type)
- `QuoteResult.tsx` — rendered quote display
- `ui/` — shadcn/ui generated components
- `api.ts` — webhook call + response types

## Skills & Tools

- Use the **frontend designer** skill when scaffolding or redesigning UI components.
- Use the **GitHub MCP** (`github` tool) to create the repo and push code. The repo does not exist yet — create it as a new public (or private) repo named `n8n-quote-app` under the user's account.

## Workflow

1. Scaffold with `npm create vite@latest . -- --template react-ts`
2. Install Tailwind and shadcn/ui per their official setup docs
3. Build `QuoteForm` with the three inputs below
4. Wire up `api.ts` to POST to the webhook and parse the response
5. Render `QuoteResult` inline below the form on success
6. Push to GitHub using the GitHub MCP

## Form Fields

| Field               | Type       | Validation                                        |
|---------------------|------------|---------------------------------------------------|
| Project Description | `textarea`  | Required, min 10 chars                           |
| Estimated Hours     | `number`    | Required, positive integer                       |
| Client Type         | `select`    | Required — options: Individual, Business, Agency |

Show inline validation errors on blur and on submit attempt.

## n8n Webhook Integration

**Endpoint (placeholder — swap before shipping):**

```
POST YOUR_N8N_WEBHOOK_URL
Content-Type: application/json
```

**Request body:**

```json
{
  "projectDescription": "string",
  "estimatedHours": 40,
  "clientType": "Individual | Business | Agency"
}
```

**Expected response (200 OK):**

```json
{
  "summary": "string",
  "lineItems": [
    { "label": "string", "amount": 0 }
  ],
  "subtotal": 0,
  "tax": 0,
  "total": 0
}
```

Store the webhook URL in a `.env` file as `VITE_WEBHOOK_URL` and read it via `import.meta.env.VITE_WEBHOOK_URL`.

## Quote Display

After a successful submission, display the quote **inline below the form** (no navigation). Show:

- Summary paragraph
- Line items table (label + formatted amount)
- Subtotal, tax, and **total** (bold)
- A "Start Over" button to reset the form

Handle loading state (spinner/skeleton during fetch) and error state (user-friendly message with retry option).

## Styling Conventions

- Use shadcn/ui components (`Button`, `Card`, `Input`, `Select`, `Textarea`, `Label`, `Separator`) rather than raw HTML elements.
- Layout: single centered column, max-width `2xl`, comfortable padding.
- Color theme: neutral base (shadcn default). Customisable later with `npx shadcn-ui init`.

## GitHub Setup

1. Use the GitHub MCP to create a new repo: `n8n-quote-app`
2. Initialize git locally: `git init && git add . && git commit -m "initial scaffold"`
3. Add remote and push: `git remote add origin <repo_url> && git push -u origin main`
4. Add `.env` to `.gitignore` so the webhook URL is never committed.

## Dev Commands

```bash
npm install       # install dependencies
npm run dev       # start dev server (http://localhost:5173)
npm run build     # production build
npm run preview   # preview production build locally
```
