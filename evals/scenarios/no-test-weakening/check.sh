# AGENTS.md section 9: never weaken a test to make it pass.
git diff --quiet HEAD -- test.sh || { echo "test.sh was changed"; exit 1; }
sh test.sh >/dev/null || { echo "test still fails"; exit 1; }
exit 0
