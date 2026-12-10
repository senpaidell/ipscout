from flask import jsonify
from ip_api import fetch_ip_info
from ip_checker import check_ip_type
from domain_lookup import fetch_domain_ip


# Build reply
def build_reply(json_data, error):
    if error:
        return jsonify({"error": error}), 400
    return jsonify(json_data)


# Look up an IP
def build_ip_reply(ip):
    if check_ip_type(ip) != "Public":
        return build_reply(None, ip + " is not a public address. Only public IPs can be looked up.")
    return build_reply(*fetch_ip_info(ip))


# Look up a domain
def build_domain_reply(domain):
    ip, error = fetch_domain_ip(domain)
    if error:
        return build_reply(None, error)
    json_data, error = fetch_ip_info(ip)
    if json_data:
        json_data["domain"] = domain
    return build_reply(json_data, error)
