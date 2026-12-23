#!/usr/bin/env bash
# استطلاع سلبي على دومين تملكه أو مأذون لك بيه.
# الاستخدام: ./recon-safe.sh example.com
set -u
D="${1:-}"
if [ -z "$D" ]; then echo "الاستخدام: $0 <domain-you-own>"; exit 1; fi
echo "== whois ==";        whois "$D" 2>/dev/null | grep -iE 'registrar|creation|expiry' | head -5
echo "== A/MX/TXT ==";     for r in A MX TXT NS; do echo -n "$r: "; dig +short "$D" "$r" | tr '\n' ' '; echo; done
echo "== headers ==";      curl -sI "https://$D" 2>/dev/null | head -12
echo "== robots ==";       curl -s "https://$D/robots.txt" 2>/dev/null | head -20
echo "== TLS ==";          echo | openssl s_client -connect "$D:443" -servername "$D" 2>/dev/null | openssl x509 -noout -subject -dates 2>/dev/null
echo
echo "تذكير: أي فحص نشط (منافذ/خدمات) لازم يكون داخل النطاق المكتوب في التفويض."
