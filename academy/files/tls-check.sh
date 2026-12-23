#!/usr/bin/env bash
# فحص TLS لموقع تملكه أو مأذون لك بيه.
set -u
D="${1:-}"
if [ -z "$D" ]; then echo "الاستخدام: $0 <your-domain>"; exit 1; fi
echo "== الإصدار والشفرة =="
echo | openssl s_client -connect "$D:443" -servername "$D" 2>/dev/null | grep -E 'Protocol|Cipher' | head -4
echo "== الشهادة =="
echo | openssl s_client -connect "$D:443" -servername "$D" 2>/dev/null | openssl x509 -noout -subject -issuer -dates 2>/dev/null
echo "== HSTS =="
curl -sI "https://$D" 2>/dev/null | grep -i 'strict-transport-security' || echo "مفيش HSTS — فكّر تفعّله"
echo "== هل HTTP بيحوّل لـHTTPS =="
curl -sI "http://$D" 2>/dev/null | head -3
