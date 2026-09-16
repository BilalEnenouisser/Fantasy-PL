# ⚽ Touchline Pro — FPL Multi-Strategy AI, 5-GW Fixture Solver & Match Center

A modern web dashboard and AI strategist for **Fantasy Premier League (FPL)**. It pulls live player statistics, gameweek fixtures, and difficulty ratings directly from the official FPL API to generate multi-strategy squad recommendations, custom squad building, fixture run optimizations, and match calendar tracking.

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
├── package.json               # Root helper scripts (npm start)
├── HOW_TO_RUN.md              # Quick start run guide
└── README.md                  # Project documentation
```

---

## 🚀 How to Run in Terminal (Single Command)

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

## 🌟 Key Features & Views

### 1. 🎯 Next 5 GWs Squad Optimizer (`Tachkila 5 GWs`)
- **Full Formation Control (`Badal Formation`)**: 1-click instant switching between **3-4-3**, **3-5-2**, **4-3-3**, **4-4-2**, **4-5-1**, **5-3-2**, **5-4-1**, and **5-2-3**! The tactical pitch and bench automatically reorganize and recalculate.
- **Match Horizon Selection**: Choose between **Next 3**, **Next 5 (Recommended)**, or **Next 8** Gameweeks.
- **Fixture Badges on Player Cards**: Every player on the pitch displays their upcoming 5 opponent badges with color-coded FDR ratings (`[SOU(H) 🟢] [EVE(A) 🟢] [IPS(H) 🟢] [WOL(A) 🟢] [LEI(H) 🟢]`).
- **Premier League 20 Clubs Schedule Ease Ticker**: Ranks all 20 clubs from #1 easiest upcoming schedule (most green FDR) to #20 hardest schedule (most red FDR).

### 2. 📅 Premier League Match Center & Fixtures Calendar (`Kola Matchat`)
- **All 380 Matches of the Season**: Browse upcoming fixtures and past results across all 38 Gameweeks.
- **Interactive Gameweek Selector**: Fast-switch between GW 1 and GW 38 using arrows or dropdown.
- **Filters**: Filter by club, match status (Upcoming, Finished, Live), or search by team name.
- **Match Cards**: Display Home vs Away teams, live/final scores, FDR difficulty ratings (1 to 5), and kickoff date/time.

### 3. ⚡ Multi-Strategy AI Engine (`7timalat`)
- 4 tactical squad models: **In-Form Kings**, **Fixture Predictor**, **Balanced Hybrid**, and **Differential Gems**.

### 4. 🩺 Squad Doctor & Rate My Team
- Analyzes fixture run difficulties, captaincy advice, injury flags, and calculates your squad grade (0 - 100).

### 5. 👑 Big 6 Giants Hub
- Dedicated breakdown for Arsenal, Man City, Liverpool, Man United, Chelsea, and Tottenham, including penalty takers and upcoming 5 matches.

### 6. 🛠️ Interactive Custom Squad Builder
- Pitch builder with budget tracking, manual player picker drawer, captain/vice-captain selectors, and club limits.
