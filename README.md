<!-- PREVIEW & BRANDING SHIELDS -->
<p align="center">
  <a href="https://github.com/HarshalNavale45/Smart-Expense-Tracker-Web-App">
    <img src="https://img.shields.io/badge/AuraFinance-Smart%20Expense%20Tracker-8B5CF6?style=for-the-badge&logo=codeforces&logoColor=white" alt="AuraFinance Logo"/>
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/github/stars/HarshalNavale45/Smart-Expense-Tracker-Web-App?style=social" alt="Stars"/>
  <img src="https://img.shields.io/github/forks/HarshalNavale45/Smart-Expense-Tracker-Web-App?style=social" alt="Forks"/>
  <img src="https://img.shields.io/github/license/HarshalNavale45/Smart-Expense-Tracker-Web-App?style=flat-square" alt="License"/>
</p>

<p align="center">
  <a href="https://github.com/HarshalNavale45"><img src="https://img.shields.io/badge/Author-HARSHAL%20NAVALE-8B5CF6?style=for-the-badge&logo=github&logoColor=white" alt="Author"/></a>
  <img src="https://img.shields.io/badge/Stack-MERN-10B981?style=for-the-badge&logo=mongodb&logoColor=white" alt="MERN Stack"/>
  <img src="https://img.shields.io/badge/Currency-₹%20INR-F59E0B?style=for-the-badge" alt="INR"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React"/>
  <img src="https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node"/>
  <img src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB"/>
  <img src="https://img.shields.io/badge/Tailwind%20CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind"/>
  <img src="https://img.shields.io/badge/Vite-5.x-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite"/>
  <img src="https://img.shields.io/badge/JWT-Auth-000000?style=flat-square&logo=jsonwebtokens&logoColor=white" alt="JWT"/>
  <img src="https://img.shields.io/badge/Recharts-2.x-FF6384?style=flat-square" alt="Recharts"/>
  <img src="https://img.shields.io/badge/Lucide-Icons-F56565?style=flat-square" alt="Lucide"/>
</p>

---

# 🚀 AuraFinance — Smart Expense & Budget Tracker

**AuraFinance** is an industry-grade, production-ready **Full-Stack (MERN)** Personal Finance and Smart Expense Tracking Application. Built from scratch with robust **stateless JWT authentication**, high-performance **MongoDB aggregations**, and an immersive **glassmorphic dark UI** styled with Tailwind CSS, Recharts, and Lucide React, this project is specifically engineered to act as an elite **Proof of Work** portfolio project for full-stack developer, frontend/backend engineer, and FinTech roles.

Fully localized for the Indian market, all monetary computations, dashboards, seeding scripts, and interactive tools utilize **Indian Rupees (₹)**.

---

## 📌 Table of Contents
- [🎯 The Problem It Solves](#-the-problem-it-solves)
- [⚡ Key Innovations & Features](#-key-innovations--features)
- [🛠️ Technical Architecture](#%EF%B8%8F-technical-architecture)
- [📂 Repository Folder Structure](#-repository-folder-structure)
- [⚙️ Quick Start Installation Guide](#%EF%B8%8F-quick-start-installation-guide)
- [🔐 Environment Variables](#-environment-variables)
- [📡 API Documentation](#-api-documentation)
- [🔮 Virtual Simulation Guide](#-virtual-simulation-guide)
- [📸 Core Screen Checklist](#-core-screen-checklist)
- [🎓 Key Learning Outcomes](#-key-learning-outcomes)
- [👤 Contributor Profile](#-contributor-profile)

---

## 🎯 The Problem It Solves

Traditional personal finance tracking is plagued by rigid, complex systems or generic, boring spreadsheets. AuraFinance turns tracking into an interactive, visually rewarding experience:

*   **Financial Blindness:** Users don't know where their money goes. AuraFinance maps historical flows with interactive Recharts analytics.
*   **Budget Overruns:** Most trackers only tell you that you overspent *after* the month ends. AuraFinance implements a real-time **active budget threshold guard** with neon alert banners that slide in the moment a category budget limit is breached.
*   **Ad-hoc Calculations:** Tracking savings rate or daily burn rate usually requires complex manual formulas. AuraFinance computes your **Portfolio Health Score** and **Daily Burn Rate** dynamically on the server using advanced MongoDB aggregation engines.

---

## ⚡ Key Innovations & Features

### 🎨 1. Premium Glassmorphic UI/UX
*   **Spatial Void Aesthetic:** Designed with a curated, ultra-premium dark theme (`#0A0E17` to `#121824`) using frosted-glass containers (`backdrop-blur-md`).
*   **Micro-Animations:** Fluid transitions, focus ring glow overlays, and interactive charts that respond instantly to user interaction.

### 💰 2. Indian Rupee (₹) Localization
*   **Currency Customization:** Full integration of Indian Rupees (`₹`) across all dashboard cards, Recharts tooltip overlays, transaction logs, and database schemas.
*   **Realistic Seeding:** One-click demo data seeder compiles a diverse 6-month transaction history in ₹ (Rent, Freelance, Groceries, Dining Out) with a single click.

### 📊 3. High-Fidelity Data Visualizations
*   **Recharts Area Trend Line:** An interactive, smooth double-area chart mapping monthly income against expenses over the last 6 months.
*   **Expense Distribution Pie Chart:** Responsive donut chart mapping expense shares by category with customized glass tooltips.

### 💚 4. Portfolio Health Score & Savings Milestones
*   **Real-time Financial Health Meter:** Automatically analyzes your current savings rate `((income - expense) / income * 100)` and outputs highly customized ratings:
    *   `>= 40%`: 🟢 **Excellent Health** (Optimal savings velocity)
    *   `20% - 39%`: 🟡 **Stable Portfolio** (Healthy buffer)
    *   `0% - 19%`: 🟠 **Tight Budget** (Needs optimization)
    *   `< 0%`: 🔴 **Negative Bleed** (Active wealth destruction)
*   **Savings Goal Milestone Tracker:** Set dynamic target savings goals (e.g., ₹50,000) and track progress via interactive gradient progress bars.

### 📋 5. Contextual Logs & Fast Exporters
*   **Category-Specific Icons:** Dynamic badges mapping standard categories to modern SVG indicators (🏠 Rent, 🍽️ Food, 🚗 Travel, 🛍️ Shopping, 💼 Salary, 🎨 Freelance).
*   **Instant Client Filters:** Real-time character search and category drop-downs that filter hundreds of local logs instantly.
*   **One-Click CSV Exporter:** Generates and compiles recent transaction history into a standard, ready-to-use CSV spreadsheet file directly from the browser.

---

## 🛠️ Technical Architecture

AuraFinance follows a classic **MERN (MongoDB, Express, React, Node.js)** decoupled architecture designed for high scalability:

```
                  ┌──────────────────────────────┐
                  │      React client (Vite)     │
                  │   (Tailwind CSS + Recharts)   │
                  └──────────────┬───────────────┘
                                 │ HTTP / JSON
                                 │ stateless JWT
                                 ▼
                  ┌──────────────────────────────┐
                  │    Express Backend Server    │
                  │   (API Routes & Controller)  │
                  └──────────────┬───────────────┘
                                 │ Mongoose ODM
                                 ▼
                  ┌──────────────────────────────┐
                  │      MongoDB Database        │
                  │  (User / Transact / Budget)  │
                  └──────────────────────────────┘
```

### 🔒 Authentication System
*   Stateless **JSON Web Tokens (JWT)** generated securely on login and cached in client `localStorage`.
*   An API request helper in `client/src/services/api.js` acts as an outbound interceptor, injecting `Authorization: Bearer <token>` automatically for all protected endpoints.
*   Server-side middleware verifies and decodes the token signature, loading the user context directly into `req.user`.

### ⚡ MongoDB Aggregation Engine
To maintain high performance and low database load, the central dashboard computations are processed inside a single pipeline in `dashboardController.js`:
*   Filters logs matching the authenticated user ID and the current month.
*   Computes totals for Income, Expenses, and Savings rate.
*   Performs database-level joins with category budget documents to flags breaches.
*   Pulls historical 6-month trends using date grouping.

---

## 📂 Repository Folder Structure

```text
Smart-Expense-Tracker-Web-App/
├── client/                      # Frontend Application (React + Vite)
│   ├── public/                  # Static assets & icons
│   ├── src/
│   │   ├── components/          # Reusable Glassmorphic components (Navbar)
│   │   ├── pages/               # Routing screens (Dashboard, Login, Register)
│   │   ├── services/            # API interceptor adapter
│   │   ├── App.jsx              # Main React route coordinator
│   │   ├── index.css            # Custom CSS layers & scrollbars
│   │   └── main.jsx             # Mounting script
│   ├── tailwind.config.js       # Premium dark configurations Extended
│   ├── vite.config.js           # Server port bindings (3000)
│   └── package.json
│
├── server/                      # Backend API (Node + Express)
│   ├── config/                  # Database Mongoose handlers
│   ├── controllers/             # Core controllers (Auth, Budget, Dashboard, Transact)
│   ├── middleware/              # JWT validations
│   ├── models/                  # DB Schemas (User, Transaction, Budget)
│   ├── routes/                  # Express path bindings
│   ├── server.js                # System listener
│   └── package.json
│
├── .gitignore                   # Repository clean configurations
└── README.md                    # Core profile
```

---

## ⚙️ Quick Start Installation Guide

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v16+) and [MongoDB](https://www.mongodb.com/) (Local or Atlas URI) set up on your machine.

### Step 1: Configure Environment Variables
Navigate to `/server/` directory, copy `.env.example` into a new file named `.env`, and populate the configurations:
```bash
cd server
cp .env.example .env
```
*(See the [Environment Variables](#-environment-variables) section below for detailed key settings)*

### Step 2: Boot the Server (Backend)
Install dependencies and run the server using hot-reloading:
```bash
cd server
npm install
npm run dev
```
*Expected Output:*
```text
🚀 MongoDB Connected: 127.0.0.1
📡 Server running in development mode on port 5000
```

### Step 3: Boot the Client (Frontend)
Open a second terminal window, navigate to the `/client/` folder, install frontend dependencies, and launch Vite:
```bash
cd client
npm install
npm run dev
```
*Expected Output:*
```text
Vite dev server running locally on: http://localhost:3000/
```

---

## 🔐 Environment Variables

Create a `.env` file in the `/server` directory and add the following:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smart-expense-tracker
JWT_SECRET=supersecuresecretkeysmartexpensetracker2026
NODE_ENV=development
```

> [!WARNING]
> Keep the production database credentials secure. Never check `.env` into git. The workspace is configured with `.gitignore` to skip this file automatically.

---

## 📡 API Documentation

Protected routes require an `Authorization: Bearer <JWT_TOKEN>` header.

### 1. Authentication (`/api/auth`)
*   `POST /register` — Register a new account. Returns a JWT.
*   `POST /login` — Authenticate returning user. Returns a JWT.
*   `GET /me` — Retrieves validated user session profile.

### 2. Transactions (`/api/transactions`)
*   `GET /` — Fetch transaction logs (supports optional `?category=` and `?type=` query parameters).
*   `POST /` — Log an inflow/outflow transaction.
*   `PUT /:id` — Modify an existing log entry by ID.
*   `DELETE /:id` — Remove a log entry.

### 3. Budget Limits (`/api/budgets`)
*   `GET /` — Retrieve monthly category budget limits.
*   `POST /` — Upsert (create or update) a category budget target.
*   `DELETE /:id` — Remove a budget limit configuration.

### 4. Aggregated Dashboard (`/api/dashboard`)
*   `GET /summary` — Fetches current month financial stats, category pie charts, 6-month trends, and active budget overrun warnings in a single call.
*   `POST /seed` — Resets current records and generates 6 months of diverse historical log data in ₹.

---

## 🔮 Virtual Simulation Guide

Follow these steps to demonstrate the application to recruiters, evaluators, or professors:

1.  **Register User:** Go to [http://localhost:3000/register](http://localhost:3000/register) and create a test account.
2.  **Seed Simulated History:** Click **"Seed Demo Data"** in the floating glass navbar on top. Instantly, 6 months of data will compile in **Indian Rupees (₹)**, and charts will populate.
3.  **Review Dashboard Analytics:**
    *   Examine the **Portfolio Health Score** card (it should show a colored radial status based on your savings rate).
    *   Check the **Savings Goal Target** tracker progress bar.
    *   Examine budget limits inside the **Active Budget Tracker** panel.
4.  **Examine Budget Breach Alert:** Observe that the **Food** budget limit is configured at ₹8,000, but actual spending is ₹10,500. An animated yellow warning alert will slide in at the top of the dashboard highlighting a **Critical Budget Breach Alert**!
5.  **Test Real-Time Filter & Search:** Type "sushi" or "Rent" in the search filter to witness lightning-fast local search filtering.
6.  **Export Logs to CSV:** Click the **"CSV"** button in the recent entries row. Your browser will instantly trigger a download for `AuraFinance_Transactions.csv`.
7.  **Log a New Inflow:** Click **"Add Transaction"**, choose **Income**, set amount to **₹15,000**, category to **Freelance**, and submit. Watch the *Monthly Income* card, *Net Savings* card, and the progress bar increase dynamically!

---

## 📸 Core Screen Checklist

Compile the following screenshots for your final submission or to link within your repository:

*   [ ] 📝 **User Authentication Screen:** Glassmorphic registration form with validation rules.
*   [ ] 📊 **Primary Dashboard Overview:** Desktop layout showing standard MERN layout.
*   [ ] 📱 **Responsive Grid Layout:** Collapsed dashboard for small tablet or mobile screens.
*   [ ] 🥧 **Interactive Donut Graph:** Expense category breakdowns on hover tooltips.
*   [ ] 📈 **6-Month Area Chart:** Trend visualizations mapping income vs expenses.
*   [ ] ⚠️ **Active Budget Warnings:** Slide-in alert banner for categories that breach their budgets.
*   [ ] 📋 **Contextual Transaction Logs:** List displaying custom icons for each transaction category.
*   [ ] 📥 **CSV Spreadsheet File:** Visual of the downloaded transaction log spreadsheet.

---

## 🎓 Key Learning Outcomes

Building AuraFinance provides practical mastery of:
*   **State Management:** Structuring complex parent-child states in React to keep filters, modals, and aggregations synchronized.
*   **Advanced MongoDB Aggregations:** Understanding `$match`, `$group`, and date groupings to calculate financial trends directly on the DB server instead of relying on heavy client-side computations.
*   **Modern CSS:** Using backdrop-filter configurations, transition utilities, and responsive design concepts.
*   **Stateless Security:** Proper lifecycle management of stateless JWT tokens and CORS headers.
*   **Data Export Pipelines:** Dynamic CSV serialization and streaming compilation directly through browser downloads.

---

## 👤 Contributor Profile

<p align="center">
  <strong>HARSHAL NAVALE</strong><br/>
  <em>Full-Stack Developer · MERN Stack Engineer · Software Engineer</em>
</p>

<p align="center">
  <a href="https://github.com/HarshalNavale45">
    <img src="https://img.shields.io/badge/GitHub-HarshalNavale45-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Badge"/>
  </a>
</p>

---
<p align="center">
  <sub>⭐ If this project helped you or acted as a reference for your course, feel free to drop a star!</sub>
</p>
