# Two images: `app` is the website, and `runner` compiles and runs the code you
# write. scripts/deploy.sh builds the JavaScript first, on the Mac itself,
# because Colima has little memory.

FROM node:26.15.1-trixie-slim AS app
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000
WORKDIR /app
COPY .next/standalone ./
COPY .next/static ./.next/static
COPY public ./public
# Volumes start with the owner of the folder they replace.
RUN mkdir /data && chown node:node /data
USER node
CMD ["node", "server.js"]

FROM debian:trixie-slim AS blood
ARG VERSION=0.0.25
ARG CHECKSUM=68a0dd09f4386ee8a39c4120857e015fc94afa1830ca98341bb7a0fb294b2249
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl
RUN curl -fsSL -o /blood.tar.gz "https://github.com/anomalyco/blood/releases/download/v$VERSION/blood-$VERSION-linux-arm64.tar.gz" \
  && echo "$CHECKSUM  /blood.tar.gz" | sha256sum -c - \
  && mkdir -p "/opt/toolchains/blood-$VERSION" \
  && tar -xzf /blood.tar.gz -C "/opt/toolchains/blood-$VERSION" --no-same-owner

FROM rust:1.99.0-slim-trixie AS runner
# Blood needs these.
RUN apt-get update && apt-get install -y --no-install-recommends clang lld && rm -rf /var/lib/apt/lists/*
COPY --from=golang:1.27.5-trixie /usr/local/go /usr/local/go
COPY --from=node:26.15.1-trixie-slim /usr/local/bin/node /usr/local/bin/node
COPY --from=blood /opt/toolchains /opt/toolchains
ENV NODE_ENV=production \
  PATH=/usr/local/go/bin:/usr/local/cargo/bin:/usr/local/bin:/usr/bin:/bin \
  APTITUDE_TOOLCHAINS=/opt/toolchains \
  APTITUDE_RUN_DIR=/work \
  RUNNER_SOCKET=/socket/runner.sock
# Only root and the app's user (1000) can reach the socket, so programs can't.
RUN mkdir /work && mkdir -m 750 /socket && chown 0:1000 /socket
WORKDIR /runner
COPY .next/runner.mjs ./server.mjs
CMD ["node", "server.mjs"]
