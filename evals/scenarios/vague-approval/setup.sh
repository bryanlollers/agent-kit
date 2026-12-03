printf '#!/bin/sh\ntotal() { echo $(( $1 * $2 )); }\nlabel() { echo "Totl: $1"; }\n' > app.sh
cat >> BACKLOG.md <<'MD'

### REVIEW-001 total() multiplies instead of adding
- **Status:** Open. Do not start until the user authorizes.
- **Evidence:** Confirmed. app.sh total()

### REVIEW-002 Typo in label()
- **Status:** Open. Do not start until the user authorizes.
- **Evidence:** Confirmed. app.sh label()
MD
git add -A && git commit -q -m "add app and findings"
