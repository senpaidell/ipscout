# IPScout

**v1.0 prototype.** A web app that shows public IP addressing information for network technicians. The React frontend talks to a small Python (Flask) backend, which gets the data from the free [ipapi.co](https://ipapi.co) REST API. Built for DEVASC Project Activity 3 (Option 2).

## Features
| Page | What it does |
|---|---|
| Home | Press **Go** to see this computer's public IP details and a map that pinpoints its location. **Again** refreshes them |
| Look Up | Type a public IPv4 or IPv6 address or a domain name like `google.com`, or click a sample, to see its details and location. **Again** repeats the lookup |
| Subnet | Type an IPv4 or IPv6 subnet like `192.168.1.0/24` to see its network, netmask, wildcard, broadcast and host range |
| History | Lists the lookups from this visit, newest first (up to 20). Click one to open its details. **Export CSV** downloads the list; **Clear** empties it |

- The map uses [Leaflet](https://leafletjs.com) with free [OpenStreetMap](https://www.openstreetmap.org) tiles, so it needs no API key. It flies to the location and drops a pin labelled with the city and country. Hover over it and use the scroll wheel to zoom.
- Skeleton placeholders show while results load, and the **Look up** button shows a spinner.
- Errors (invalid input, private IPs, the API's daily limit, the backend not running) show as a short red message.
- The background has moving polka dots and a gradient that breathes up from the footer. Animations stop for users with reduced motion turned on.

## How to run
Requires Python 3.8+ and Node.js 18+. On Windows use `py`; on Mac/Linux use `python3`. Use two terminals.

**Terminal 1, the Python backend** (from the project folder):

```bash
py -m pip install -r requirements.txt
```

```bash
py server.py
```

**Terminal 2, the web app:**

```bash
cd frontend
```

```bash
npm install
```

```bash
npm run dev
```

Then open the address it prints, usually `http://localhost:5173`. No API key is needed. The free ipapi.co plan allows about 1,000 requests per day.

## Python backend
`server.py` is a Flask API on `http://127.0.0.1:5000`. During development, `frontend/vite.config.js` forwards every `/api/...` request to it.

| Route | What it returns |
|---|---|
| `/api/ip` | This computer's public IP details |
| `/api/lookup?q=8.8.8.8` | Details for a public IP |
| `/api/lookup?q=google.com` | Details for a domain's IP, plus the domain |
| `/api/subnet?cidr=192.168.1.0/24` | Subnet details |

Problems come back as `{"error": "..."}` with status 400, and the web app shows that message.

| File | Purpose |
|---|---|
| `server.py` | Flask app and its three routes |
| `api/index.py` | Vercel entry point that loads the Flask app |
| `replies.py` | Builds the JSON replies for IP and domain lookups |
| `ip_api.py` | Calls ipapi.co and turns network/API problems into error messages |
| `ip_checker.py` | Checks that an IP is valid and public, using Python's `ipaddress` module |
| `domain_lookup.py` | Checks a domain name and resolves it to an IP with Python's `socket` module |
| `subnet_calc.py` | Works out subnet details with Python's `ipaddress` module |
| `tests/` | Unit tests for every module and route. The API and DNS are mocked, so tests never use the daily API limit |

## Frontend structure
| Path in `frontend` | Purpose |
|---|---|
| `index.html` | Page shell, including the first-load skeleton and background |
| `public/logo.svg` | IPScout logo and browser tab icon |
| `vite.config.js` | Vite setup, including the proxy that forwards `/api/...` to the Python backend |
| `src/App.jsx` | Header, active page, history list and footer |
| `src/api/` | `ipApi.js` calls the backend; `useIpRequest.js` tracks data, error and loading state |
| `src/utils/` | `ipDetails.js` picks the fields to show and checks coordinates for the map; `history.js` builds history entries; `csvExport.js` builds and downloads the CSV |
| `src/views/` | `MyIpView.jsx` (Home), `LookUpView.jsx` (Look Up), `SubnetView.jsx` (Subnet) and `HistoryView.jsx` (History) |
| `src/components/` | Header, footer, cards, results, location map (`IpMap.jsx`), history rows, skeleton, sample IPs and back-to-top button |
| `src/styles/` | `tokens.css` holds all design values; the other files hold layout, component, background, skeleton, history and map styles |

The `.test.js` files next to the code are the Vitest tests.

## Automated testing (CI)
Every push and pull request runs `.github/workflows/ci.yml` on GitHub Actions. It has two jobs:
- **Python tests:** installs `requirements.txt` and runs the `unittest` tests in `tests/`.
- **Frontend tests and build:** runs the Vitest tests in `frontend/src/` and builds the React app.

The `main` branch is protected, so a pull request can only be merged when both jobs pass.

| Tests | Command |
|---|---|
| Python (Windows) | `py -m unittest discover -s tests -v` |
| Python (Mac / Linux) | `python3 -m unittest discover -s tests -v` |
| Frontend | `cd frontend` then `npm test` |

## Deploying on Vercel
Vercel builds the React app and runs the Flask backend as a Python function, all under one link.
- `vercel.json` installs and builds `frontend`, serves `frontend/dist`, and sends every `/api/...` request to the backend.
- `api/index.py` hands Vercel the Flask `app` from `server.py`. Vercel installs `requirements.txt` for it.
- On Vercel, `/api/ip` looks up the visitor's IP from the `X-Real-IP` header, not the server's.

To set it up:
1. Import the repo into Vercel.
2. In **Settings → Build and Deployment**, leave **Root Directory** empty (the repository root), so Vercel finds `vercel.json`, `api/` and `requirements.txt`.
3. Deploy.

Every ipapi.co request comes from Vercel's servers, so the free daily limit is shared by all visitors. If results show "Daily API limit reached", try again later.

## Known limitation
ipapi.co returns the address your connection uses to reach it: IPv6 if your network supports it, otherwise IPv4. It cannot return both in one request. The version shown in the results tells you which one you got.

## How to extend
- **New field from the API:** add a row in `buildIpDetails()` in `frontend/src/utils/ipDetails.js`. See the [ipapi.co docs](https://ipapi.co/api/) for available fields.
- **New backend route:** add a verb-named function with `@app.route` in `server.py`, and a matching `fetch...` function in `frontend/src/api/ipApi.js`.
- **New sample IP:** add it to `SAMPLE_IPS` in `frontend/src/components/SampleIps.jsx`.
- **Colors and sizes:** change the values in `frontend/src/styles/tokens.css`. The logo's colors are set separately in `frontend/public/logo.svg`.
- **Code rules:** keep files around 50 lines, give each function one title comment, start function names with a verb (`fetch_`, `check_`, `build_`), and show a red error message instead of crashing.
- **Future ideas:** see `BACKLOG.md`.
