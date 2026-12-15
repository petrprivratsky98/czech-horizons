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

grep -q 'data-pbo-layout="refined-hybrid"' "$PAGE_OUTPUT" || {
  echo "FAIL: ${ROUTE} does not render the refined hybrid layout" >&2
  exit 1
}

grep -q 'data-nav-theme="light"' "$PAGE_OUTPUT" || {
  echo "FAIL: ${ROUTE} does not render a readable light-background navigation theme" >&2
  exit 1
}

EVENT_COUNT="$(grep -o 'local-project-event-card' "$PAGE_OUTPUT" | wc -l | tr -d ' ')"
if [[ "$EVENT_COUNT" != "5" ]]; then
  echo "FAIL: ${ROUTE} renders ${EVENT_COUNT} cleanup events, expected 5" >&2
  exit 1
fi

grep -q 'Park Kaštaňák' "$PAGE_OUTPUT" || {
  echo "FAIL: ${ROUTE} is missing the fifth cleanup at Park Kaštaňák" >&2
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
