# LifeLink AI — Milestone 2

A responsive Next.js + React + Tailwind CSS student project for blood donor registration, donor search, emergency requests and AI-assisted donor-record summaries.

## Requirements
- Node.js 20.9 or newer
- npm
- Internet connection for package installation and Gemini API

## Run locally
1. Extract the ZIP.
2. Open the `lifelink-ai` folder in VS Code.
3. Open Terminal in that folder.
4. Run `npm install`.
5. Optional: copy `.env.example` to `.env.local` and add your Gemini API key:
   `GEMINI_API_KEY=your_key_here`
6. Run `npm run dev`.
7. Open `http://localhost:3000`.

Without a Gemini key, the AI page uses a basic transparent matching explanation based on demo availability, same listed blood group and city. With a key, the server route calls Gemini and returns an AI-generated summary. The API key stays on the server and must never be committed to GitHub.

## Main features
- Overview dashboard with statistics
- Donor registration
- Donor search and filters
- Availability update and donor deletion
- Emergency request creation
- Request status update and deletion
- AI-assisted donor-record summary through `/api/match`
- React Context API for shared state
- `useState`, `useEffect`, `useMemo`, event handlers and controlled forms
- Browser localStorage persistence for demo data
- Responsive desktop and mobile layout

## Folder structure
```
lifelink-ai/
  app/
    api/match/route.js
    globals.css
    layout.jsx
    page.jsx
  components/                 (reserved for additional reusable UI components)
  context/LifeLinkContext.jsx
  .env.example
  .gitignore
  package.json
  postcss.config.mjs
  README.md
```

## Important limitations
- This is an educational prototype, not a clinical or emergency service.
- Sample donors are fictional.
- Browser localStorage is not a secure multi-user database.
- Do not enter real patient or sensitive medical information.
- AI output is only an administrative summary. Blood group compatibility, donor eligibility, crossmatching, screening and final decisions must be verified by qualified healthcare professionals and the blood bank.
- For a real deployment, add authentication, database, server-side validation, consent, privacy controls, audit logs and secure access permissions.

## Assignment mapping
| Requirement | Implementation |
|---|---|
| React / Next.js | App Router, client-side React page |
| Functional components / JSX | `Home`, `Field`, `Stat`, `DonorCard`, `RequestCard` |
| Props and reusable components | `Field`, `Stat`, `DonorCard`, `RequestCard` |
| Conditional rendering | page navigation, availability, empty states, request statuses |
| Dynamic list rendering | `.map()` for navigation, donors, requests and technology list |
| Routing | Next.js App Router and `/api/match` route |
| useState / useEffect | form state, filters, localStorage |
| State objects and arrays | donor and request records |
| Controlled forms and validation | donor and emergency forms |
| Context API | `LifeLinkProvider`, `createContext`, `useContext` |
| Tailwind CSS | Tailwind imported in `app/globals.css`; responsive custom CSS |
| REST API / Fetch | browser calls `/api/match`; server calls Gemini |
| Loading and error handling | AI loading state and API error messages |
| CRUD | add, view, update, delete donors and requests |
| AI integration | Gemini-powered donor-record summary; basic fallback without key |

## Suggested project explanation
LifeLink AI is a blood donation coordination web application. It addresses the difficulty of finding available donors during urgent situations. Users can register donor profiles, search by blood group and city, create emergency requests and manage request status. The AI-assisted feature summarizes available donor records and highlights same-listed-blood-group and nearby-city leads. It does not make clinical compatibility decisions; hospital and blood bank staff must verify every donor.
