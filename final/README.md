# Travel Wishlist App

## Deployed App

Render URL: https://csc336-final-travel.onrender.com  

This link serves both the React front-end and the Express back-end from a single Render Web Service.

---

## What the App Is

**Travel Wishlist** is a full-stack web application where users can keep track of destinations they want to visit.

The app allows users to:

- View a list of saved travel destinations with photos, country, trip type, and notes.
- Add a new destination through a form with client-side validation and helpful error messages.
- Delete destinations they no longer want to keep on the list.
- See a clean, professional-looking interface with navigation between pages (Home, Destinations, Add New).

The React front-end is built as a single-page application (SPA) that communicates with an Express API.  
Data is persisted on the server in a JSON file so that destinations remain saved across server restarts and deployments.

---

## How It Works (Front-End)

- **Framework**: React + TypeScript (Vite)
- **Routing**: `react-router-dom`
  - `/` – Home page with hero section and introduction.
  - `/destinations` – List view of all saved destinations.
  - `/add` – Form page for creating a new destination.
- **UI / Styling**:
  - Tailwind CSS via CDN for layout, spacing, colors, and responsive design.
  - Custom components such as `Navbar` and `DestinationCard` for a consistent layout.
- **Form & Validation**:
  - Add Destination form validates required fields (name, country, image URL, reason).
  - Shows inline error messages if validation fails.
  - On success, the user sees a toast notification and is redirected to the list view.
- **Notifications**:
  - `react-toastify` displays success / error messages for API requests and form submissions.

---

## How It Works (Back-End)

- **Server**: Node + Express
- **REST API**:
  - `GET /api/destinations`  
    Returns the full list of destinations as JSON.
  - `POST /api/destinations`  
    Validates incoming data and, if valid, appends a new destination to the JSON file.
  - `DELETE /api/destinations/:id`  
    Deletes a destination by ID (used from the Destinations list page).
- **Validation**:
  - Checks that `name`, `country`, and `reason` are non-empty.
  - Ensures `imageUrl` starts with `http`/`https`.
  - Returns sensible error messages and `400` status when validation fails.
- **Persistent Storage**:
  - Data is stored in `server/data/destinations.json`.
  - The file is read and written on each change so that data survives server restarts.

---

## External Libraries Used

Front-end:

- `react-router-dom` – SPA routing (multiple pages/views).
- `react-toastify` – Toast notifications for success and error messages.
- `lucide-react` – Icon set for navigation and feature cards.
- Tailwind CSS (via CDN) – Utility-first styling for a professional UI.

Back-end:

- `express` – HTTP server and routing.
- `cors` – Cross-origin support during local development.
- Node’s `fs/promises` – Reading and writing the JSON data file.

---

## Project Structure

```text
final/
  client/                 # React + Vite front-end
    index.html
    package.json
    tsconfig.json
    vite.config.ts
    src/
      App.tsx
      index.tsx
      types.ts
      components/
        Navbar.tsx
        DestinationCard.tsx
      pages/
        Home.tsx
        Destinations.tsx
        AddDestination.tsx
      services/
        api.ts

  server/                 # Express back-end
    index.js
    package.json
    data/
      destinations.json   # JSON file for persistence
    public/
      index.html          # Built React app
      assets/...          # Bundled JS/CSS

  README.md               # (this file)