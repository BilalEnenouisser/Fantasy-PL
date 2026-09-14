# ⚽ Touchline Pro — FPL Multi-Strategy AI & Squad Doctor

A modern web dashboard and AI strategist for **Fantasy Premier League (FPL)**. It pulls live player statistics, gameweek fixtures, and difficulty ratings directly from the official FPL API to generate multi-strategy squad recommendations, custom squad building, and team diagnostics.

---

## 📁 Project Structure

```text
Fantasy-PL/
│
├── Fantasy-PL/                # Frontend Application (HTML/JS/CSS)
│   ├── index.html             # Main Touchline Pro dashboard
│   └── index (5).html         # Backup/alternative version
│
├── fpl-proxy/                 # Backend Web Server + CORS Proxy
│   ├── proxy.js               # Unified server (Serves UI + CORS Proxy on port 3001)
│   ├── package.json           # Server dependencies
│   └── node_modules/          # Installed dependencies
│
├── package.json               # Root scripts (npm start)
└── README.md                  # Project documentation & run guide
```

---

## 🚀 How to Run in Terminal (1 Single Command)

### Step 1: Start the Application

In your terminal (inside the `Fantasy-PL` directory), run:

```powershell
npm start
```

You will see:
```text
====================================================
🚀 Touchline FPL App is running at: http://localhost:3001
📡 CORS Proxy is live at: http://localhost:3001/proxy?url=
====================================================
```

### Step 2: Open in Your Browser

Click or visit:
👉 **[http://localhost:3001](http://localhost:3001)**

---

## ⚠️ Troubleshooting `EADDRINUSE: port 3001 already in use`

If you encounter:
```text
Error: listen EADDRINUSE: address already in use :::3001
```
This simply means **Node is already running** on port 3001 in another terminal tab or background window.

**Fix:**
1. Switch to the active terminal tab and press `Ctrl + C` to stop it, OR
2. In PowerShell, terminate all running Node processes:
   ```powershell
   Stop-Process -Name node -Force
   ```
3. Then run `npm start` again.

---

## ✨ Features

- 🧠 **Multi-Strategy AI Solvers:** Optimal squad builders for **Form-Driven**, **Fixture Difficulty (FDR)**, **Balanced**, and **Differential** plays within the £100.0m budget.
- 🩺 **Squad Doctor & Rate My Team:** Deep team analysis, fixture run evaluation, clean sheet probabilities, captaincy picks, and warning flags.
- 🏟️ **Big 6 Hub:** Dedicated analysis and set-piece/penalty taker tracking for Arsenal, Manchester City, Liverpool, Manchester United, Chelsea, and Tottenham.
- 📋 **Interactive Squad Builder & Pitch:** Drag-and-drop / click-to-swap player selector with formation shifting and budget tracking.
- 📊 **Complete Player Database:** Real-time searchable and sortable table with xG, xA, xGI, ICT Index, Form, and upcoming fixtures.
