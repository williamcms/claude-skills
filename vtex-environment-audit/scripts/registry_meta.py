#!/usr/bin/env python3
"""Reads publication metadata of a VTEX IO app straight from the Registry.

`rtex app versions` lists only version numbers, and `rtex api` refuses to send
the token to infra.io.vtex.com, so this script calls the Registry itself with
the session token shared by rtex and the vtex CLI (~/.vtex/session/tokens.json).
GET only, never prints the token.

Usage:
  registry_meta.py <account> <vendor.app>                  # every version, with date
  registry_meta.py <account> <vendor.app> <version>        # raw metadata of one version
  registry_meta.py <account> <vendor.app> --last <N>       # last N versions, with date
"""
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone

BASE = "https://infra.io.vtex.com/apps/v0/{account}/master/registry"
BRT = timezone(timedelta(hours=-3))


def token_for(account):
    path = os.path.expanduser("~/.vtex/session/tokens.json")
    try:
        with open(path) as f:
            tok = json.load(f).get(account)
    except FileNotFoundError:
        sys.exit(f"{path} not found: run `rtex login {account}` first.")
    if not tok:
        sys.exit(f"No token for account '{account}': run `rtex login {account}`.")
    return tok


def get(account, tok, rel):
    url = BASE.format(account=account) + "/" + urllib.parse.quote(rel, safe="/@.")
    req = urllib.request.Request(url, headers={"Authorization": f"bearer {tok}"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        if e.code in (401, 403):
            sys.exit(f"HTTP {e.code} on {rel}: expired token or no access (rtex login {account}).")
        if e.code == 404:
            sys.exit(f"HTTP 404 on {rel}: app or version not in this account's registry.")
        raise


def to_brt(raw):
    # Registry format: "Tue Mar  3 14:05:09 UTC 2026"
    try:
        dt = datetime.strptime(" ".join(raw.split()), "%a %b %d %H:%M:%S UTC %Y")
        return dt.replace(tzinfo=timezone.utc).astimezone(BRT).strftime("%d/%m/%Y %H:%M")
    except (ValueError, AttributeError):
        return "?"


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    account, app = sys.argv[1], sys.argv[2]
    tok = token_for(account)

    if len(sys.argv) == 4 and not sys.argv[3].startswith("--"):
        meta = get(account, tok, f"{app}/{sys.argv[3]}")
        keep = {k: v for k, v in meta.items()
                if k.startswith("_") or k in ("id", "version", "title", "description")}
        print(json.dumps(keep, indent=2, ensure_ascii=False))
        return

    versions = [v["versionIdentifier"].split("@", 1)[1] for v in get(account, tok, app)["data"]]
    if len(sys.argv) == 5 and sys.argv[3] == "--last":
        versions = versions[-int(sys.argv[4]):]

    print(f"{'version':<14} | {'_publicationDate (UTC)':<30} | {'Brasília':<16} | _publisher")
    for v in versions:
        meta = get(account, tok, f"{app}/{v}")
        raw = meta.get("_publicationDate", "")
        print(f"{v:<14} | {raw:<30} | {to_brt(raw):<16} | {meta.get('_publisher')!r}")


if __name__ == "__main__":
    main()
