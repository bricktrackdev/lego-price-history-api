#!/usr/bin/env bash
# Price History of Any LEGO Set – cURL example
# Usage: BRICKTRACK_API_KEY=your-key bash set_history.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://www.bricktrack.dev/api/v1/history" \
  -H "Authorization: Bearer ${BRICKTRACK_API_KEY}" \
  --data-urlencode set_number=75192 \
  --data-urlencode marketplace=com \
  --data-urlencode days=90
