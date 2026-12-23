#!/usr/bin/env bash
# فرز سريع للوجات SSH على جهاز تملكه (بيقرأ بس، مابيغيرش حاجة).
set -u
LOG=/var/log/auth.log
[ -f "$LOG" ] || LOG=/var/log/secure
echo "== آخر ٢٤ ساعة: فشل دخول =="
sudo grep -i 'failed password' "$LOG" 2>/dev/null | tail -20
echo
echo "== أكتر IPs بتحاول =="
sudo grep -i 'failed password' "$LOG" 2>/dev/null | grep -oE '([0-9]{1,3}\.){3}[0-9]{1,3}' | sort | uniq -c | sort -rn | head -10
echo
echo "== دخول ناجح =="
sudo grep -i 'accepted' "$LOG" 2>/dev/null | tail -10
echo
echo "تذكير: قارن بالطبيعي. ٢٠ فشل ثم نجاح لنفس الحساب = محاولة تخمين ناجحة."
