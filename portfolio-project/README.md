# 🚀 Yuva's Full-Stack Portfolio

A modern, responsive personal portfolio website with a working contact form, built with a vanilla HTML/CSS/JS frontend and a Node.js + Express + MySQL backend.

## 📁 Folder Structure

```
portfolio-project/
├── frontend/
│   ├── index.html       # Main page (Home, About, Skills, Projects, Contact)
│   ├── style.css         # All styling, dark/light theme, responsive layout
│   └── script.js         # Theme toggle, mobile menu, form validation, API calls
│
├── backend/
│   ├── server.js          # Express app entry point
│   ├── package.json       # Backend dependencies
│   ├── .env.example        # Environment variable template
│   ├── schema.sql          # MySQL database + table schema
│   ├── config/
│   │   └── db.js            # MySQL connection pool
│   └── routes/
│       └── contact.js        # POST /contact and GET /messages endpoints
│
└── README.md
```

## 🎨 Features

- Responsive, card-based UI with smooth animations
- Dark / Light mode toggle (saved in localStorage)
- Mobile hamburger navigation
- Sections: Home, About, Skills, Projects, Contact
- Contact form with **frontend + backend validation**
- Loading spinner and success/error messages on submit
- REST API with MySQL persistence
- SEO-friendly meta tags
- Beginner-friendly comments throughout the code

## 🧰 Tech Stack

| Layer    | Technology              |
|----------|--------------------------|
| Frontend | HTML5, CSS3, JavaScript |
| Backend  | Node.js, Express.js     |
| Database | MySQL                   |
| Validation | express-validator      |

---

## ⚙️ Local Setup Instructions

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MySQL](https://dev.mysql.com/downloads/) installed and running

### 2. Set up the database
Open your MySQL client (CLI, Workbench, or phpMyAdmin) and run:

```bash
mysql -u root -p < backend/schema.sql
```
Or manually copy-paste the contents of `backend/schema.sql` into your MySQL client.

### 3. Configure backend environment variables
```bash
cd backend
cp .env.example .env
```
Edit `.env` and set your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=portfolio_db
DB_PORT=3306
PORT=5000
CLIENT_ORIGIN=http://localhost:3000
```

### 4. Install backend dependencies and run the server
```bash
npm install
npm start
```
You should see:
```
🚀 Server running on http://localhost:5000
✅ MySQL connected successfully.
```

### 5. Run the frontend
The frontend is plain HTML/CSS/JS, so no build step is required.

**Option A — Open directly:**
Just open `frontend/index.html` in your browser.

**Option B — Serve with a local server (recommended, avoids CORS quirks):**
```bash
cd frontend
npx serve .
```
Then visit the URL it gives you (e.g. `http://localhost:3000`).

> ⚠️ Make sure `API_BASE_URL` in `frontend/script.js` matches your backend URL (`http://localhost:5000` by default).

---

## 🔌 API Endpoints

| Method | Endpoint     | Description                          |
|--------|--------------|---------------------------------------|
| GET    | `/`          | Health check                          |
| POST   | `/contact`   | Submit a contact form message         |
| GET    | `/messages`  | Retrieve all stored messages (admin)  |

**POST /contact** — request body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hi, I'd love to connect!"
}
```

**Success response (201):**
```json
{
  "success": true,
  "message": "Your message has been sent successfully!",
  "data": { "id": 1, "name": "John Doe", "email": "john@example.com" }
}
```

---

## ☁️ Deployment Guide (Optional)

**Frontend:**
- Deploy `frontend/` folder to [Netlify](https://netlify.com), [Vercel](https://vercel.com), or GitHub Pages.

**Backend:**
- Deploy `backend/` folder to [Render](https://render.com), [Railway](https://railway.app), or any Node.js host.
- Set the same environment variables from `.env` in your host's dashboard.
- Use a managed MySQL service (e.g. PlanetScale, Railway MySQL, AWS RDS).

**Connect them:**
- After deploying the backend, update `API_BASE_URL` in `frontend/script.js` to your live backend URL.
- Update `CLIENT_ORIGIN` in the backend's environment variables to your live frontend URL (for CORS).

---

## ✏️ Customization Tips

- Replace placeholder project links (`#`) in `index.html` with your real GitHub/demo links.
- Update social links in the Contact section.
- Swap the emoji icons in `.project-thumb` with real screenshots if you'd like.
- Update the resume/internship details in the About section to match your story.

---

Built as a beginner-friendly, internship/placement-ready full-stack portfolio project. 🎯
