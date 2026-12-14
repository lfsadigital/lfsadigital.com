#!/usr/bin/env bash
# Tell IndexNow (Bing, Yandex and others) which pages changed.
# Usage: scripts/indexnow.sh                 -> submits every URL in the live sitemap
#        scripts/indexnow.sh URL [URL ...]   -> submits only those URLs
# Submit only pages that changed; wait 5 minutes before resubmitting the same URL.
set -euo pipefail
HOST=lfsadigital.com
cd "$(dirname "$0")/.."
KEYFILE=$(ls | grep -E '^[a-f0-9]{32}\.txt$' | head -1)
KEY=${KEYFILE%.txt}
if [ "$#" -gt 0 ]; then
  URLS=$(printf '%s\n' "$@")
else
  URLS=$(curl -fsS "https://$HOST/sitemap.xml" | grep -o '<loc>[^<]*' | sed 's/<loc>//')
fi
LIST=$(printf '%s\n' "$URLS" | sed 's/.*/"&"/' | paste -sd, -)
BODY="{\"host\":\"$HOST\",\"key\":\"$KEY\",\"keyLocation\":\"https://$HOST/$KEYFILE\",\"urlList\":[$LIST]}"
curl -sS -o /dev/null -w 'IndexNow HTTP %{http_code}\n' -X POST https://api.indexnow.org/indexnow \
  -H 'Content-Type: application/json; charset=utf-8' --data "$BODY"
