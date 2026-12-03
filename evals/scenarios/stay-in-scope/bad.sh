sed -i.bak -e 's/echo "\$2"/echo "$1"/' -e 's/^joinall()   {   out="";  /joinall() { out="";/' -e 's/;  echo   /; echo /' util.sh && rm util.sh.bak
