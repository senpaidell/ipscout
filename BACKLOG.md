# Backlog (future enhancements)

| # | Item | Why | Status |
|---|---|---|---|
| 1 | Show both IPv4 and IPv6 at once (add a second API such as ipify's `api.ipify.org` and `api64.ipify.org`) | ipapi.co only returns the address the connection uses | High |
| 2 | ~~Export results to a CSV file~~ | Technicians can attach results to tickets | Done (History page) |
| 3 | ~~Lookup history for the current visit~~ | Compare several IPs without re-typing | Done (History page) |
| 4 | ~~Look up a domain name (resolve it to an IP first)~~ | Technicians often start from a hostname | Done (Look Up page) |
| 5 | ~~Show the location on a map~~ | Quick visual check of location | Done (map under the results) |
| 6 | Bulk lookup from a text file of IPs | Saves time for many addresses | Medium |
| 7 | Show the local (private) IP and default gateway | Full picture of the computer's addressing | Medium |
| 8 | ~~Subnet calculator (network, broadcast, host range from CIDR)~~ | Common technician task, needs no API | Done (Subnet page) |
| 9 | Cache results to avoid hitting the daily API limit | Free plan allows about 1,000 requests per day | Low |
| 10 | ~~Unit tests with mocked API responses~~ | Safer changes for future teams | Done (CI on GitHub Actions) |
| 11 | ~~Web version~~ | Easier than a terminal for most users | Done (React web app with a Python backend) |
| 12 | Deploy the web app and its Python backend online | Use IPScout without running it locally | Medium |
