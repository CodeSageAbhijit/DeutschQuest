#!/bin/sh
set -eu
d=$(mktemp -d)
trap 'rm -f "$d/config" "$d/key" "$d/cert"; rmdir "$d"' EXIT
printf '[req]\ndistinguished_name=dn\nx509_extensions=ext\n[dn]\n[ext]\nsubjectAltName=IP:127.0.0.1\nbasicConstraints=CA:TRUE\n' > "$d/config"
openssl req -new -x509 -newkey rsa:2048 -nodes -days 1 -subj '/CN=localhost' -keyout "$d/key" -out "$d/cert" -config "$d/config" 2>/dev/null && dart tool/cloud_test.dart "$d/cert" "$d/key"
