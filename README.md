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

### Step 1. Install the tools (one time only)
| Tool | Version | Download | Check it worked |
|---|---|---|---|
| Git | any | [git-scm.com](https://git-scm.com/downloads) | `git --version` |
| Python | 3.10 or newer | [python.org](https://www.python.org/downloads/) (on Windows, tick **Add python.exe to PATH**) | `py --version` (Windows) or `python3 --version` (Mac/Linux) |
| Node.js | 18 or newer (LTS) | [nodejs.org](https://nodejs.org) | `node --version` |

> **Windows vs Mac/Linux:** this guide uses `py` for Python. On Mac or Linux, type `python3` instead.

### Step 2. Download the project
Open a terminal (on Windows: **PowerShell** or the VS Code terminal) and run:

```bash
git clone https://github.com/senpaidell/ipscout.git
```

```bash
cd ipscout
```

### Step 3. Install the backend's Python packages (one time only)
From the `ipscout` folder:

```bash
py -m pip install -r requirements.txt
```

This installs `flask` (the web server) and `requests` (for calling ipapi.co).

### Step 4. Install the frontend's packages (one time only)

```bash
cd frontend
```

```bash
npm install
```

```bash
cd ..
```

### Step 5. Start the backend (terminal 1)
From the `ipscout` folder:

```bash
py server.py
```

Leave this terminal open. It should say `Running on http://127.0.0.1:5000`.

### Step 6. Start the frontend (terminal 2)
Open a **second** terminal in the `ipscout` folder, then:

```bash
cd frontend
```

```bash
npm run dev
```

### Step 7. Open the app
Go to **http://localhost:5173** in your browser and press **Go**.

To stop either server, click its terminal and press **Ctrl + C**.

### Step 8. Run the tests (optional)
From the `ipscout` folder:

```bash
py -m unittest discover -s tests -v
```

```bash
cd frontend && npm test
```

### If something goes wrong
| Problem | Fix |
|---|---|
| `py` or `python` is not recognized | Reinstall Python and tick **Add python.exe to PATH** |
| `npm` is not recognized | Install Node.js, then close and reopen the terminal |
| The app says "Could not reach the IPScout server" | The backend isn't running. Do Step 5 |
| "Daily API limit reached" | ipapi.co's free plan allows about 1,000 lookups a day. Try again later |
| Port 5173 or 5000 is already in use | Another copy is already running. Close the other terminal, or use that one |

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
├── .github/workflows/
│   └── ci.yml             ← CI/CD: GitHub Actions pipeline
│
├── api/index.py           ← Deploy: Vercel entry point for the backend
└── vercel.json            ← Deploy: Vercel build and routing settings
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

---

## How we work with Git
1. Update your copy: `git checkout main` then `git pull`.
2. Make a branch for your feature: `git checkout -b feature/your-feature-name`.
3. Commit and push: `git push -u origin feature/your-feature-name`.
4. Open a pull request into `main` on GitHub.
5. Wait for both CI checks to turn green, then merge.

---

## Deploying on Vercel
Vercel builds the React app and runs the Flask backend as a Python function, all under one link.
- `vercel.json` installs and builds `frontend`, serves `frontend/dist`, and sends every `/api/...` request to the backend.
- `api/index.py` hands Vercel the Flask `app` from `server.py`. Vercel installs `requirements.txt` for it.
- On Vercel, `/api/ip` looks up the visitor's IP (from the `X-Real-IP` header), not the server's.

Setup: import the repo into Vercel, leave **Settings → Build and Deployment → Root Directory** empty (the repository root), and deploy. Every push to `main` redeploys the live link, and every pull request gets its own preview link.

All visitors share ipapi.co's free daily limit, because every request comes from Vercel's servers.

## Known limitation
ipapi.co returns the address your connection uses to reach it: IPv6 if your network supports it, otherwise IPv4. It cannot return both in one request. The version shown in the results tells you which one you got.

## How to extend
- **New field from the API:** add a row in `buildIpDetails()` in `frontend/src/utils/ipDetails.js`. See the [ipapi.co docs](https://ipapi.co/api/) for the fields.
- **New backend route:** add a verb-named function with `@app.route` in `server.py`, and a matching `fetch...` function in `frontend/src/api/ipApi.js`.
- **Colors and sizes:** change `frontend/src/styles/tokens.css`. The logo's colors are in `frontend/public/logo.svg`.
- **Code rules:** files of about 50 lines, one title comment per function, function names that start with a verb, and a short red error message instead of a crash.
- **Future ideas:** see `BACKLOG.md`.
