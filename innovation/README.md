# Road Traffic Accident Analysis: React + Express + Oracle (Phase VII Innovation)

**Student:** Shema Eric (20252SEN321), Group B, INSY 8311 Database Development with PL/SQL, AUCA

A web application that reads the real Oracle 19c pluggable database `B_20252SEN321_ERIC_ROADACC_DB` (UK STATS19 collisions, vehicles and casualties) and shows dashboards, analytics, record management and the Phase VI audit log. It replaces Power BI.

## Technologies
| Layer | Tools |
|---|---|
| Frontend | React 18, Vite 6, Tailwind CSS 4, Recharts 2, React Router 6, Axios |
| Backend | Node.js 18+ (20 LTS recommended), Express 4, node-oracledb 6 (Thin mode), Helmet, CORS |
| Database | Oracle 19c, existing PL/SQL procedures, functions, triggers, AUDIT_LOG |

## Architecture
```
React (5173) --/api--> Express (5000) --node-oracledb pool--> Oracle 19c (localhost:1522)
```
- React never connects to Oracle. Vite proxies `/api` to Express.
- Express holds the credentials (`.env`), uses bind variables and calls the existing PL/SQL procedures.
- Oracle enforces every business and security rule (procedures and triggers).
- `backend/src/config/schemaMap.js` is the single place where table, column and procedure names are written. At start-up the server compares them with the real data dictionary and reports anything missing. Procedure parameters are read from `ALL_ARGUMENTS`, so nothing is guessed.

## Installation
```powershell
cd D:\ROAD_TRAFFIC_ACCIDENT_ANALYSIS\innovation\backend
npm install
Copy-Item .env.example .env
notepad .env          # fill ORACLE_USER and ORACLE_PASSWORD
npm run check-schema  # compares schemaMap.js with your real Oracle schema
npm run dev           # API on http://localhost:5000

# second PowerShell window
cd D:\ROAD_TRAFFIC_ACCIDENT_ANALYSIS\innovation\frontend
npm install
npm run dev           # app on http://localhost:5173
```
Check the connection: `Invoke-RestMethod http://localhost:5000/api/health`

## Environment variables (`backend/.env`)
`PORT`, `ORACLE_USER`, `ORACLE_PASSWORD`, `ORACLE_HOST=localhost`, `ORACLE_PORT=1522`, `ORACLE_SERVICE=B_20252SEN321_ERIC_ROADACC_DB`, `ORACLE_SCHEMA=SHEMA_ADMIN`, `FRONTEND_ORIGIN`. The `.env` file is ignored by Git. Only `.env.example` is committed.

## API endpoints
| Method | Path | Purpose |
|---|---|---|
| GET | /api/health | Oracle connection check (PDB name, user, schema warnings) |
| GET | /api/dashboard/summary | Totals, average age, severity, yearly trend |
| GET | /api/analytics/{collisions-by-year, severity, severity-by-year, casualties-by-year, casualties-by-severity, avg-age-by-year, vehicles-by-type} | Chart data. Filters: `year`, `severity`, other collision columns |
| GET | /api/meta/filters/:entity | Distinct values for filter drop-downs |
| GET | /api/collisions, /api/collisions/:id | List (page, pageSize, q, filters) and details with vehicles and casualties |
| POST | /api/collisions | Calls `PRC_REGISTER_COLLISION` |
| PUT | /api/collisions/:id | Calls `PRC_UPDATE_COLLISION` |
| POST | /api/reports/collision | Calls `PRC_COLLISION_REPORT` and returns its DBMS_OUTPUT |
| GET | /api/vehicles, /api/casualties | Lists with pagination and filters |
| GET | /api/audit-logs | AUDIT_LOG rows, ALLOWED / DENIED counts |
| GET | /api/procedures/:action | Real parameter list of the register / update procedure |

There is **no delete endpoint** on purpose. `PRC_DELETE_COLLISION` must be reviewed (restrictions, authorization) first.

## Security
- Credentials only in `.env`.
- All values use bind variables. Table and column names come from config or the data dictionary, never from users.
- Input validation (page size, ids, numbers, dates, unknown fields rejected).
- Centralised error handler: no stack traces or credentials reach the browser. Oracle `ORA-20xxx` messages from procedures and triggers are shown as 403 / 422 messages.
- Helmet headers, CORS limited to the frontend origin, JSON body limit 100 KB.
- No trigger or rule is bypassed. Denied operations are logged by Oracle and shown on the Audit page.

## Test plan and results (fill in before the demo)
| # | Test | How | Expected | Result |
|---|---|---|---|---|
| 1 | Connection | `GET /api/health` | status ok, correct PDB | |
| 2 | Totals match SQL | Compare dashboard with `SELECT COUNT(*)` | Same numbers | |
| 3 | Invalid input | `/api/collisions?page=abc` | 400 | |
| 4 | SQL injection | `/api/collisions/1' OR '1'='1` | 400 / 404, nothing executed | |
| 5 | Register via procedure | Use the form | Row inserted by PRC_REGISTER_COLLISION | |
| 6 | Update via procedure | Edit a row | Row changed | |
| 7 | Trigger enforcement | Try a forbidden action | 403 and DENIED in AUDIT_LOG | |
| 8 | Audit page | Open /audit | Real rows and counts | |

## Screenshots
Add screenshots to `screenshots/` and list them here after running the app.

## Why React + Express instead of Power BI
- Live connection to the real PDB, demonstrable on any machine without a licence or gateway.
- Can call the PL/SQL procedures (register, update), which Power BI cannot do.
- Shows the full stack: Oracle rules stay in the database and the web layer only calls them.
- Open source, versioned in Git, and easy to defend because every query is visible in the code.
