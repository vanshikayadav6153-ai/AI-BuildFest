import re
import socket
from datetime import date

import requests

NAME = "company_presence"
IGNORE = {"gmail.com", "yahoo.com", "yahoo.in", "outlook.com", "hotmail.com", "rediffmail.com",
          "wa.me", "t.me", "bit.ly", "forms.gle", "google.com", "linkedin.com"}


def root_domain(host):
    parts = host.lower().strip(".").split(".")
    size = 3 if len(parts) > 2 and parts[-2] in {"co", "ac", "org", "net", "gov", "edu", "res"} else 2
    return ".".join(parts[-size:])


def find_domain(text, email):
    hosts = re.findall(r"@([\w-]+(?:\.[\w-]+)+)", f"{email} {text}")
    hosts += re.findall(r"(?:https?://|www\.)([\w-]+(?:\.[\w-]+)+)", text)
    for host in hosts:
        domain = root_domain(host)
        if domain not in IGNORE:
            return domain
    return None


def exists(domain):
    try:
        socket.getaddrinfo(domain, 443)
        return True
    except (OSError, UnicodeError):
        return False


def age_days(domain):
    try:
        data = requests.get(f"https://rdap.org/domain/{domain}", timeout=5).json()
        for event in data.get("events", []):
            if event.get("eventAction") == "registration":
                return (date.today() - date.fromisoformat(event["eventDate"][:10])).days
    except (requests.RequestException, ValueError, KeyError):
        pass
    return None


def result(score, reason):
    return {"parameter": NAME, "score": score, "reason": reason}


def check_presence(text, company="", email=""):
    domain = find_domain(text, email)
    if domain:
        if not exists(domain) and not exists("www." + domain):
            return result(8, f"We could not find a website for {domain}.")
        age = age_days(domain)
        if age is None:
            return result(3, f"{domain} exists, but we could not check its age.")
        if age < 180:
            return result(8, f"{domain} was registered only {age} days ago.")
        if age < 365:
            return result(5, f"{domain} is less than one year old.")
        return result(1, f"{domain} exists and is more than one year old.")

    slug = re.sub(r"[^a-z0-9]", "", company.lower())
    if slug:
        if any(exists(slug + end) for end in (".com", ".in", ".co.in")):
            return result(3, "A website with a similar name exists, but we could not confirm it is theirs.")
        return result(6, "We could not find a website matching the company name.")
    return result(4, "No company website or name was given, so we could not verify it.")


if __name__ == "__main__":
    print(check_presence("Apply at https://www.infosys.com/careers"))
    print(check_presence("Mail your resume to hr@no-such-company-xyz123.com"))
    print(check_presence("We are hiring interns."))