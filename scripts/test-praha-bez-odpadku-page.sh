#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${BASE_URL:-http://127.0.0.1:3010}"
ROUTE="/en/lokalni/prahabezodpadku"
PAGE_OUTPUT="/tmp/praha-bez-odpadku-regression.html"
HOME_OUTPUT="/tmp/praha-bez-odpadku-home.html"

STATUS="$(curl -sS -o "$PAGE_OUTPUT" -w '%{http_code}' "${BASE_URL}${ROUTE}")"
if [[ "$STATUS" != "200" ]]; then
  echo "FAIL: ${ROUTE} returned HTTP ${STATUS}, expected 200" >&2
  exit 1
fi

grep -q '#PrahaBezOdpadků' "$PAGE_OUTPUT" || {
  echo "FAIL: ${ROUTE} does not render the project title" >&2
  exit 1
}

curl -sS "${BASE_URL}/en" -o "$HOME_OUTPUT"
grep -q '#PBOdpadu' "$HOME_OUTPUT" || {
  echo "FAIL: desktop/mobile navigation is missing #PBOdpadu" >&2
  exit 1
}
grep -q '/en/lokalni/prahabezodpadku' "$HOME_OUTPUT" || {
  echo "FAIL: #PBOdpadu does not link to ${ROUTE}" >&2
  exit 1
}

echo "PASS: ${ROUTE} renders and #PBOdpadu is present in navigation"
