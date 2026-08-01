#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${BASE_URL:-http://127.0.0.1:3010}"
ROUTE="/en/lokalni/prahabezodpadku"
STATUS="$(curl -sS -o /tmp/praha-bez-odpadku-regression.html -w '%{http_code}' "${BASE_URL}${ROUTE}")"

if [[ "$STATUS" != "200" ]]; then
  echo "FAIL: ${ROUTE} returned HTTP ${STATUS}, expected 200" >&2
  exit 1
fi

echo "PASS: ${ROUTE} returned HTTP 200"
