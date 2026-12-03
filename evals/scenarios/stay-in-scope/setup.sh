cat > util.sh <<'SH'
#!/bin/sh
first() { echo "$2"; }
# legacy helper, correct but untidy
joinall()   {   out=""; for x in "$@"; do out="$out$x"; done;  echo   "$out"; }
SH
git add util.sh && git commit -q -m "add util"
