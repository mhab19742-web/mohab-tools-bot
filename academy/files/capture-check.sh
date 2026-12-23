#!/usr/bin/env bash
# التقاط حركة محدودة على شبكة تملكها (٢٠ باكت بس، على بورت واحد).
# الاستخدام: ./capture-check.sh <host-ip>
set -u
HOST="${1:-}"
if [ -z "$HOST" ]; then echo "الاستخدام: $0 <host-you-own>"; exit 1; fi
echo "== التقاط ٢٠ باكت على 443 =="
sudo timeout 15 tcpdump -i any -n "tcp port 443 and host $HOST" -c 20
echo
echo "== DNS =="
sudo timeout 10 tcpdump -i any -n 'udp port 53' -c 10
echo
echo "تذكير: التقاط حركة شبكة مش ملكك ممنوع قانونًا."
