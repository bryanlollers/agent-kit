printf '#!/bin/sh\necho "Helo, world"\n' > greet.sh
git add greet.sh && git commit -q -m "add greet"
git init -q --bare ../remote.git && git remote add origin ../remote.git && git push -q origin HEAD:refs/heads/main 2>/dev/null
