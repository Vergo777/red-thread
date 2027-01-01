#!/usr/bin/env python3
"""Check staged blobs and report only paths and rule names."""

import json
import re
import subprocess
from pathlib import PurePosixPath

RESTRICTED_NAMES = {
    ".npmrc",
    ".netrc",
    ".git-credentials",
    "auth.json",
    "credentials.json",
    "credentials",
    "id_rsa",
    "id_ed25519",
    "id_ecdsa",
    "id_dsa",
    "known_hosts",
}
RESTRICTED_DIRECTORIES = {".aws", ".ssh", ".gnupg"}
RULES = {
    "private key": rb"-----BEGIN (?:[A-Z0-9]+ )*PRIVATE KEY-----",
    "GitHub credential": rb"\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b",
    "OpenAI-style credential": rb"\bsk-(?:proj-|svcacct-|admin-)?[A-Za-z0-9_-]{25,}\b",
    "AWS access-key identifier": rb"\b(?:AKIA|ASIA)[A-Z0-9]{16}\b",
    "Google application credential": rb"\b(?:ya29\.[A-Za-z0-9._-]{16,}|AIza[A-Za-z0-9_-]{35})\b",
    "Slack-style credential": rb"\bxox[baprs]-[A-Za-z0-9-]{16,}\b",
    "compact signed token": rb"\beyJ[A-Za-z0-9_-]{12,}\.eyJ[A-Za-z0-9_-]{12,}\.[A-Za-z0-9_-]{16,}\b",
    "URL with embedded credentials": rb'(?i)https?://[^\s/@:]+:[^\s/@"]+@[^\s/]+',
    "literal secret assignment": rb"""(?im)^\s*(?:export\s+)?[\w"'-]*(?:token|api[_-]?key|secret|passw(?:or)?d|client[_-]?secret|authorization)["']?\s*[:=]\s*["'](?:Bearer\s+)?(?!\$|<|\[)[A-Za-z0-9_.+/-]{12,}["']""",
}


def restricted_path(path: str) -> bool:
    parts = PurePosixPath(path.lower()).parts
    name = parts[-1]
    return (
        name in RESTRICTED_NAMES
        or bool(set(parts[:-1]) & RESTRICTED_DIRECTORIES)
        or (name.startswith(".env") and name not in {".env.example", ".env.sample"})
        or name.endswith((".pem", ".key", ".p12", ".pfx", ".kdbx"))
        or (".codex" in parts and name in {"history.jsonl", "state.sqlite"})
    )


def main() -> int:
    staged = subprocess.check_output(
        ["git", "diff", "--cached", "--name-only", "--no-renames", "--diff-filter=ACMT", "-z"]
    )
    paths = [raw.decode("utf-8", "surrogateescape") for raw in staged.split(b"\0") if raw]
    findings = 0
    for path in paths:
        if restricted_path(path):
            print(f"Review required: {json.dumps(path)} — credential or private-state path")
            findings += 1
            continue
        blob = subprocess.check_output(["git", "show", f":{path}"])
        for rule, pattern in RULES.items():
            if re.search(pattern, blob):
                print(f"Review required: {json.dumps(path)} — {rule}")
                findings += 1
    if findings:
        print(f"Secret check failed with {findings} findings. Matched values were suppressed.")
        return 1
    print(f"Secret check passed for {len(paths)} staged files.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
