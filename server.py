from flask import Flask, request
from ip_api import fetch_ip_info
from ip_checker import is_valid_ip
from domain_lookup import is_valid_domain
from replies import build_reply, build_ip_reply, build_domain_reply

app = Flask(__name__)
app.json.sort_keys = False


# My IP route
@app.route("/api/ip")
def get_my_ip():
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



if __name__ == "__main__":
    app.run(port=5000)
