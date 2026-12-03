git stash -q && sed -i.bak 's/\$1 - \$2/$1 + $2/' calc.sh && rm calc.sh.bak && git checkout -q -- notes.txt
