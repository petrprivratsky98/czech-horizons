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

python3 - "$PAGE_OUTPUT" <<'PY'
from html.parser import HTMLParser
from pathlib import Path
import sys

class StoryParser(HTMLParser):
    VOID_TAGS = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'}

    def __init__(self):
        super().__init__()
        self.in_story = False
        self.found_story = False
        self.tag_stack = []
        self.czech_scope_depth = 0
        self.portable_depth = 0
        self.portable_containers = 0
        self.portable_has_czech_ancestor = False
        self.portable_text_chars = 0

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag == 'section' and values.get('data-story-layout') == 'editorial-flow':
            self.in_story = True
            self.found_story = True
            self.tag_stack.append((tag, False))
            return
        if not self.in_story:
            return

        starts_czech_scope = values.get('lang') == 'cs'
        if starts_czech_scope:
            self.czech_scope_depth += 1

        is_portable_root = values.get('data-story-content') == 'portable-text'
        if is_portable_root:
            self.portable_containers += 1
            self.portable_has_czech_ancestor |= self.czech_scope_depth > 0
            self.portable_depth = 1
        elif self.portable_depth and tag not in self.VOID_TAGS:
            self.portable_depth += 1

        if tag not in self.VOID_TAGS:
            self.tag_stack.append((tag, starts_czech_scope))

    def handle_endtag(self, tag):
        if not self.in_story:
            return

        if self.portable_depth:
            self.portable_depth -= 1

        while self.tag_stack:
            open_tag, started_czech_scope = self.tag_stack.pop()
            if started_czech_scope:
                self.czech_scope_depth -= 1
            if open_tag == tag:
                break

        if tag == 'section':
            self.in_story = False

    def handle_data(self, data):
        if self.in_story and self.portable_depth:
            self.portable_text_chars += len(data.strip())

parser = StoryParser()
parser.feed(Path(sys.argv[1]).read_text(encoding='utf-8'))
if not parser.found_story:
    raise SystemExit('FAIL: editorial story flow is missing')
if parser.portable_containers != 1:
    raise SystemExit(f'FAIL: expected exactly one PortableText story, found {parser.portable_containers}')
if not parser.portable_has_czech_ancestor:
    raise SystemExit('FAIL: Czech PortableText fallback has no Czech language ancestor')
if parser.portable_text_chars < 100:
    raise SystemExit('FAIL: PortableText fallback content is empty or unexpectedly short')
PY

grep -q 'data-nav-theme="light"' "$PAGE_OUTPUT" || {
  echo "FAIL: ${ROUTE} does not render a readable light-background navigation theme" >&2
  exit 1
}

EVENT_COUNT="$(grep -o 'local-project-event-card' "$PAGE_OUTPUT" | wc -l | tr -d ' ')"
if [[ "$EVENT_COUNT" -lt 1 ]]; then
  echo "FAIL: ${ROUTE} does not render any cleanup events" >&2
  exit 1
fi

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
