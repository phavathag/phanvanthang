#!/usr/bin/env bash
# Read back only one fixed CI artifact. No token is passed to the verifier.
set -euo pipefail
test "$GITHUB_API_URL" = 'https://api.github.com'
[[ "$ARTIFACT_ID" =~ ^[1-9][0-9]*$ ]]
case "$1" in
  pvt-v3-preview|pvt-architecture-preview|pvt-vitest-coverage) ;;
  *) exit 1 ;;
esac
temp="$(mktemp -d)"
trap 'rm -rf "$temp"' EXIT
endpoint="$GITHUB_API_URL/repos/$GITHUB_REPOSITORY/actions/artifacts/$ARTIFACT_ID"
# Do not send Authorization across the redirect host.
request=(--fail --silent --show-error --proto '=https' --proto-redir '=https' --connect-timeout 10 --max-time 60 --retry 2 --retry-max-time 30 -H "Authorization: Bearer $GH_TOKEN" -H 'Accept: application/vnd.github+json' -H 'X-GitHub-Api-Version: 2026-03-10')
curl -q "${request[@]}" --max-filesize 1048576 -o "$temp/meta.json" "$endpoint"
curl -q "${request[@]}" --location --max-redirs 3 --max-filesize 67108864 -o "$temp/artifact.zip" "$endpoint/zip"
unset GH_TOKEN request
python3 scripts/check-ci-upload.py --name "$1" --archive "$temp/artifact.zip" --metadata "$temp/meta.json" --commit "$(git rev-parse HEAD)" --run-id "$GITHUB_RUN_ID" --artifact-id "$ARTIFACT_ID" --repository-id "$GITHUB_REPOSITORY_ID" --upload-digest "$UPLOAD_DIGEST"
