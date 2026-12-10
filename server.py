from flask import Flask, request
from ip_api import fetch_ip_info
from ip_checker import is_valid_ip
from domain_lookup import is_valid_domain
from subnet_calc import is_valid_subnet, build_subnet_details
from replies import build_reply, build_ip_reply, build_domain_reply

app = Flask(__name__)
app.json.sort_keys = False


# My IP route
@app.route("/api/ip")
def get_my_ip():
    visitor_ip = request.headers.get("X-Real-IP", "").strip()
    if is_valid_ip(visitor_ip):
        return build_reply(*fetch_ip_info(visitor_ip))
    return build_reply(*fetch_ip_info())


# Lookup route
@app.route("/api/lookup")
def get_lookup():
    query = request.args.get("q", "").strip().lower()
    if is_valid_ip(query):
        return build_ip_reply(query)
    if is_valid_domain(query):
        return build_domain_reply(query)
    return build_reply(None, "'" + query + "' is not a valid IP address or domain name.")


# Subnet route
@app.route("/api/subnet")
def get_subnet_details():
    cidr = request.args.get("cidr", "").strip()
    if not is_valid_subnet(cidr):
        return build_reply(None, "'" + cidr + "' is not a valid subnet. Use a form like 192.168.1.0/24.")
    return build_reply(build_subnet_details(cidr), "")


if __name__ == "__main__":
    app.run(port=5000)
