# Medi-Sync 

This project serves as a practical demonstration of building responsive user interfaces, integrating backend services, and managing document-based data, completed across two distinct evaluation stages using contemporary web technologies.

---

## Approach

- **Frontend**: Uses React with Vite for fast development and Tailwind CSS for responsive, utility-first styling.
- **SVG & Assets**: Custom SVGs and images visually represent the flow of medical records.
- **Backend**: Simple Express.js server serves mock data from a JSON file and exposes RESTful endpoints.
- **Component Structure**: Main UI logic is in `AnimationSection.jsx`, with additional components for dashboard and sidebar.
- **Responsiveness**: Layout adapts to all screen sizes using Tailwind and custom CSS.


## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/SujalBhatt/Aarogya-ID_Task
cd Aarogya-ID_Task
```

### 2. Install dependencies

#### For the frontend:
```bash
cd client
npm install
```

#### For the backend:
```bash
cd ../server
npm install
```

### 3. Start the servers

#### Start the backend (Express API):
```bash
node server.js
# or
npm start
```
The backend will run on [http://localhost:4000](http://localhost:4000).

#### Start the frontend (Vite + React):
```bash
cd ../client
npm run dev
```
The frontend will run on [http://localhost:5173](http://localhost:5173) (or as indicated in your terminal).


---

## API Endpoints

| Method | Endpoint                | Description                                              | Response Example / Notes                |
|--------|------------------------ |---------------------------------------------------------|-----------------------------------------|
| GET    | `/api/documents`        | Returns all documents (excluding `extractedData`).       | `[ { id, name, ... }, ... ]`            |
| GET    | `/api/documents/:id`    | Returns `extractedData` for a specific document by `id`. | `{ ...extractedData fields... }`<br>404 if not found |


## Tech Stack

| Layer      | Technology         |
|------------|--------------------|
| Frontend   | React, Vite, Tailwind CSS |
| Backend    | Node.js, Express   |
| Styling    | Tailwind CSS, CSS  |
| Data Mock  | JSON files         |

---

## Folder Structure

```
medi-sync/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   │   ├── arrow.svg
│   │   │   ├── circle.svg
│   │   │   ├── footer.webp
│   │   │   ├── line.svg
│   │   │   ├── mobile.webp
│   │   │   └── screen.webp
│   │   ├── components/
│   │   │   ├── AnimationSection.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.js
│   ├── eslint.config.js
│   └── index.html
│
├── server/
│   ├── server.js
│   ├── mock-data.json
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

---
