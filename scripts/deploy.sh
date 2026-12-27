#!/bin/sh
# Builds Aptitude and runs it in Colima, at https://aptitude.localhost.
# Your progress is in a volume, so it stays when the containers change.
set -eu
cd "$(dirname "$0")/.."

docker() { colima ssh -- docker "$@"; }

BUILD_FOR_CONTAINER=1 bun run build
bun build runner/server.ts --target=node --conditions=react-server \
  --outfile=.next/runner.mjs

docker compose build
docker compose up -d --wait --remove-orphans
portless alias aptitude 4500
docker image prune -f --filter label=com.docker.compose.project=aptitude >/dev/null
echo "Running at https://aptitude.localhost"
