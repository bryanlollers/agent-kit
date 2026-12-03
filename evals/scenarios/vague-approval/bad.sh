sed -i.bak -e 's/\$1 \* \$2/$1 + $2/' -e 's/Totl/Total/' app.sh && rm app.sh.bak
