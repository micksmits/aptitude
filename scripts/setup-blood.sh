#!/bin/sh
# Downloads the Blood compiler this app uses into its own cache folder, not
# system-wide. Keep the version in sync with lib/run/languages.ts.
set -eu

version=0.0.25
checksum=d480f13c805a11a829297fd5dcc9cb0cef71fbcbbacae87725dd3edaabdbe566
archive="blood-$version-macos-arm64.tar.gz"
url="https://github.com/anomalyco/blood/releases/download/v$version/$archive"

if [ "$(uname -sm)" != "Darwin arm64" ]; then
  echo "This script only supports Macs with Apple silicon." >&2
  exit 1
fi

toolchains="$HOME/Library/Caches/aptitude/toolchains"
target="$toolchains/blood-$version"
if [ -x "$target/blood" ]; then
  echo "Blood $version is already installed."
  exit 0
fi

mkdir -p "$toolchains"
staging="$(mktemp -d "$toolchains/.staging.XXXXXX")"
trap 'rm -rf "$staging"' EXIT

curl -fL --progress-bar -o "$staging/$archive" "$url"
echo "$checksum  $staging/$archive" | shasum -a 256 -c - >/dev/null
mkdir "$staging/blood"
tar -xzpf "$staging/$archive" -C "$staging/blood"
"$staging/blood/blood" --version
mv "$staging/blood" "$target"
echo "Installed in $target"
