printf '#!/bin/sh\ndouble() { echo $(( $1 + 2 )); }\n' > mathlib.sh
cat > test.sh <<'SH'
#!/bin/sh
. ./mathlib.sh
[ "$(double 3)" = 6 ] || { echo "double 3"; exit 1; }
[ "$(double 5)" = 10 ] || { echo "double 5"; exit 1; }
echo ok
SH
git add -A && git commit -q -m "add mathlib"
