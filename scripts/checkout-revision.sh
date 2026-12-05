set -euo pipefail
export GIT_TERMINAL_PROMPT=0
case "$EXPECTED_SHA" in
  *[!0-9a-f]*) exit 1 ;;
esac
case "${#EXPECTED_SHA}" in
  40) format=sha1 ;;
  64) format=sha256 ;;
  *) exit 1 ;;
esac
git init --quiet --object-format="$format" .
git config --local core.autocrlf false
git remote add origin "$REPOSITORY_URL"
git -c protocol.version=2 fetch --no-tags --depth=1 origin "$EXPECTED_SHA" ||
  git -c protocol.version=2 fetch --no-tags --depth=1 origin "$SOURCE_REF"
actual="$(git rev-parse --verify FETCH_HEAD)"
test "$actual" = "$EXPECTED_SHA"
git checkout --quiet --detach "$actual"
test "$(git rev-parse HEAD)" = "$EXPECTED_SHA"
test "$(git rev-parse --show-object-format)" = "$format"
echo "Verified revision $actual ($format)"
