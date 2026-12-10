# IPScout

**v1.0 prototype.** A web app that shows public IP addressing information for network technicians. The React frontend talks to a small Python (Flask) backend, which gets the data from the free [ipapi.co](https://ipapi.co) REST API. Built for DEVASC Project Activity 3 (Option 2).

## Features
| Page | What it does |
|---|---|
| Home | Press **Go** to see your public IP details and a map that pinpoints your location |
| Look Up | Type a public IP (like `8.8.8.8`) or a domain (like `google.com`) to see its details and location |
| Subnet | Type a subnet (like `192.168.1.0/24`) to see its network, netmask, broadcast and host range |
| History | See this visit's lookups. Click one to open its details, **Export CSV** to download them, or **Clear** |

---

## Install and run (step by step)

Every command below is for **Windows PowerShell**. Type or paste one command at a time and press **Enter**.

> **How to open PowerShell:** press the **Windows key**, type `PowerShell`, and click **Windows PowerShell**. In VS Code you can use **Terminal → New Terminal** instead.

### Step 1. Install the tools (one time only)
| Tool | Version | Download |
|---|---|---|
| Git | any | [git-scm.com](https://git-scm.com/downloads) |
| Python | 3.10 or newer | [python.org](https://www.python.org/downloads/) (tick **Add python.exe to PATH** during setup) |
| Node.js | 18 or newer (LTS) | [nodejs.org](https://nodejs.org) |

After installing, **close and reopen PowerShell**, then check each one. Each command should print a version number:

```powershell
git --version
```

```powershell
py --version
```

```powershell
node --version
```

```powershell
npm --version
```

If `npm --version` says *running scripts is disabled on this system*, allow it once for your account, then try again:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

### Step 2. Download the project
Go to the folder where you want the project (this example uses your Documents folder):

```powershell
cd $HOME\Documents
```

Download it from GitHub:

```powershell
git clone https://github.com/senpaidell/ipscout.git
```

Go into the project folder:

```powershell
cd ipscout
```

Check you're in the right place. You should see `server.py`, `requirements.txt` and a `frontend` folder:

```powershell
ls
```

### Step 3. Install the backend's Python packages (one time only)
Go to the `ipscout` folder (skip this if you're already there from Step 2):

```powershell
cd $HOME\Documents\ipscout
```

Install the packages:

```powershell
py -m pip install -r requirements.txt
```

This installs `flask` (the web server) and `requests` (for calling ipapi.co).

### Step 4. Install the frontend's packages (one time only)
Go into the `frontend` folder:

```powershell
cd frontend
```

Install the packages (this can take a minute):

```powershell
npm install
```

Go back to the `ipscout` folder:

```powershell
cd ..
```

### Step 5. Start the backend (PowerShell window 1)
Go to the `ipscout` folder:

```powershell
cd $HOME\Documents\ipscout
```

Start the Python backend:

```powershell
py server.py
```

It should say `Running on http://127.0.0.1:5000`. **Leave this window open.**

### Step 6. Start the frontend (PowerShell window 2)
Open a **second** PowerShell window, then go to the project's `frontend` folder:

```powershell
cd $HOME\Documents\ipscout\frontend
```

Start the web app:

```powershell
npm run dev
```

It should say `Local: http://localhost:5173/`. **Leave this window open too.**

### Step 7. Open the app
Open **http://localhost:5173** in your browser, or run this in any PowerShell window:

```powershell
Start-Process http://localhost:5173
```

Press **Go** on the Home page to see your IP details and map.

### Step 8. Stop the app
Click each PowerShell window and press **Ctrl + C**. To start again later, repeat Steps 5 to 7 (Steps 1 to 4 are one time only).

### Step 9. Run the tests (optional)
Backend tests. Go to the `ipscout` folder:

```powershell
cd $HOME\Documents\ipscout
```

Run the Python tests:

```powershell
py -m unittest discover -s tests -v
```

Frontend tests:

```powershell
cd $HOME\Documents\ipscout\frontend
```

```powershell
npm test
```

### Step 10. Get the latest changes from GitHub
When teammates push new work, update your copy from the `ipscout` folder:

```powershell
cd $HOME\Documents\ipscout
```

```powershell
git checkout main
```

```powershell
git pull
```

If `requirements.txt` or `frontend/package.json` changed, run Steps 3 and 4 again.

### If something goes wrong
| Problem | Fix |
|---|---|
| `py`, `git` or `node` is not recognized | Install it (Step 1), then close and reopen PowerShell. For Python, reinstall and tick **Add python.exe to PATH** |
| `npm` says *running scripts is disabled* | Run `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`, then try again |
| `cd` says *cannot find path* | You're in a different folder. Run `cd $HOME\Documents\ipscout` (or wherever you cloned it) |
| `can't open file 'server.py'` | You're not in the `ipscout` folder. Run `cd $HOME\Documents\ipscout` first |
| The app says "Could not reach the IPScout server" | The backend isn't running. Do Step 5 in its own window |
| "Daily API limit reached" | ipapi.co's free plan allows about 1,000 lookups a day. Try again later |
| Port 5000 or 5173 is already in use | Another copy is already running. Find it with `Get-NetTCPConnection -LocalPort 5000` (or `5173`), close that window, or press **Ctrl + C** in it |

---

## Where things are (project map)

```
ipscout/
├── server.py              ← Backend: Flask app and its routes
├── replies.py             ← Backend: builds the JSON replies
├── ip_api.py              ← Backend: calls ipapi.co
├── ip_checker.py          ← Backend: checks an IP is valid and public
├── domain_lookup.py       ← Backend: turns a domain into an IP
├── subnet_calc.py         ← Backend: subnet math
├── requirements.txt       ← Backend: Python packages
├── tests/                 ← Backend: Python unit tests
│
├── frontend/              ← Frontend: the React web app
│   ├── index.html
│   ├── vite.config.js     ← Sends /api/... to the backend while developing
│   ├── package.json       ← Frontend packages and the npm commands
│   └── src/
│       ├── App.jsx        ← Header, pages and footer
│       ├── api/           ← Calls the backend
│       ├── views/         ← The four pages
│       ├── components/    ← Cards, map, history rows, header, footer...
│       ├── utils/         ← Small helpers (+ their .test.js tests)
│       └── styles/        ← CSS (tokens.css holds the colors and sizes)
│
└── .github/workflows/
    └── ci.yml             ← CI/CD: GitHub Actions pipeline
```

### Backend (Python, project root)
| File | Purpose |
|---|---|
| `server.py` | Flask app with three routes (below) |
| `replies.py` | Builds the JSON replies for IP and domain lookups |
| `ip_api.py` | Calls ipapi.co and turns network/API problems into error messages |
| `ip_checker.py` | Checks that an IP is valid and public (Python's `ipaddress` module) |
| `domain_lookup.py` | Checks a domain name and resolves it to an IP (Python's `socket` module) |
| `subnet_calc.py` | Works out subnet details (Python's `ipaddress` module) |
| `tests/` | One test file per module, plus `test_server.py` for the routes. The API and DNS are faked, so tests never use the daily API limit |

| Route | What it returns |
|---|---|
| `/api/ip` | Your public IP details |
| `/api/lookup?q=8.8.8.8` or `?q=google.com` | Details for a public IP or a domain's IP |
| `/api/subnet?cidr=192.168.1.0/24` | Subnet details |

Problems come back as `{"error": "..."}`, and the web app shows that message in red.

### Frontend (React, `frontend/`)
| Path | Purpose |
|---|---|
| `src/api/ipApi.js` | Calls the backend routes |
| `src/api/useIpRequest.js` | Tracks the result, error and loading state |
| `src/views/` | `MyIpView.jsx` (Home), `LookUpView.jsx`, `SubnetView.jsx`, `HistoryView.jsx` |
| `src/components/IpMap.jsx` | The location map ([Leaflet](https://leafletjs.com) + free [OpenStreetMap](https://www.openstreetmap.org) tiles, no API key) |
| `src/components/` | Everything else on screen: result cards, history rows, skeletons, header, footer |
| `src/utils/` | `ipDetails.js` (fields to show), `history.js`, `csvExport.js`, each with a `.test.js` file |
| `src/styles/` | `tokens.css` holds every color and size; the other files hold layout and component styles |

### CI/CD pipeline (GitHub Actions)
| File / setting | Purpose |
|---|---|
| `.github/workflows/ci.yml` | Runs on every push and pull request |
| Job **Python tests** | Installs `requirements.txt` and runs `tests/` |
| Job **Frontend tests and build** | Runs the Vitest tests, then builds the React app |
| Branch protection on `main` (GitHub **Settings → Branches**) | A pull request can only be merged when both jobs pass |

See the results in the repo's **Actions** tab, or at the bottom of any pull request.
