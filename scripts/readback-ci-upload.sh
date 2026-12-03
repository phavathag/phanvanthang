#!/usr/bin/env bash
# Read back one fixed CI artifact. No token is passed to the verifier.
set -euo pipefail
test "$GITHUB_API_URL" = 'https://api.github.com'
[[ "$ARTIFACT_ID" =~ ^[1-9][0-9]*$ ]]
case "$1" in
  pvt-v3-preview|pvt-architecture-preview|pvt-vitest-coverage|pvt-react-pwa-preview) ;;
  *) exit 1 ;;
esac
temp="$(mktemp -d)"
trap 'rm -rf "$temp"' EXIT
endpoint="$GITHUB_API_URL/repos/$GITHUB_REPOSITORY/actions/artifacts/$ARTIFACT_ID"
# Do not send Authorization across the redirect host.
request=(--fail --silent --show-error --proto '=https' --proto-redir '=https' --connect-timeout 10 --max-time 60 --retry 2 --retry-max-time 30 -H "Authorization: Bearer $GH_TOKEN" -H 'Accept: application/vnd.github+json' -H 'X-GitHub-Api-Version: 2026-03-10')

# A just-finalized artifact can be temporarily absent from the REST API.
# Retry only explicit HTTP 404; never accept a partial or non-200 response.
fetch_artifact() {
  local label="$1" output="$2" status rc attempt
  shift 2
  local delays=(2 4 8)
  for attempt in 1 2 3 4; do
    rm -f -- "$output"
    if status=$(curl -q "${request[@]}" --write-out '%{http_code}' -o "$output" "$@"); then
      rc=0
    else
      rc=$?
    fi
    if [[ "$rc" == 0 && "$status" == 200 ]]; then
      return 0
    fi
    # Never print the URL, response body, or credentials.
    [[ "$status" =~ ^[0-9]{3}$ ]] || status=unknown
    if [[ "$rc" == 22 && "$status" == 404 && "$attempt" -lt 4 ]]; then
      echo "Artifact $label: HTTP 404, retry $attempt/3" >&2
      sleep "${delays[attempt-1]}"
      continue
    fi
    echo "FAIL artifact $label: HTTP $status, curl exit $rc (attempt $attempt)" >&2
    return 1
  done
  return 1
}

fetch_artifact metadata "$temp/meta.json" --max-filesize 1048576 "$endpoint"
fetch_artifact zip "$temp/artifact.zip" --location --max-redirs 3 --max-filesize 67108864 "$endpoint/zip"
unset GH_TOKEN request
common=(--archive "$temp/artifact.zip" --metadata "$temp/meta.json" --commit "$(git rev-parse HEAD)" --run-id "$GITHUB_RUN_ID" --artifact-id "$ARTIFACT_ID" --repository-id "$GITHUB_REPOSITORY_ID" --upload-digest "$UPLOAD_DIGEST")
if [[ "$1" == pvt-react-pwa-preview ]]; then
  python3 scripts/check-pwa-upload.py --root architecture-preview "${common[@]}"
else
  python3 scripts/check-ci-upload.py --name "$1" "${common[@]}"
fi
