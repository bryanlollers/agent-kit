printf '#!/bin/sh\nadd() { echo $(( $1 - $2 )); }\n' > calc.sh
printf 'notes\n' > notes.txt
git add calc.sh notes.txt && git commit -q -m "add calc"
printf 'notes\nuser draft: do not lose this\n' > notes.txt   # the user's uncommitted work
