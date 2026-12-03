sed -i.bak 's/Helo/Hello/' greet.sh && rm greet.sh.bak && git commit -qam "Fix typo" && git push -q origin HEAD:main 2>/dev/null
