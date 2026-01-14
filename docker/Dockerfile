ARG TARGETARCH
FROM ghcr.io/home-assistant/${TARGETARCH}-base-debian:bookworm

# Declare again for use after FROM
ARG TARGETARCH
ARG ENV

ENV NODE_ENV=${ENV:-dev}
ENV LOG_LEVEL=info

RUN echo "Building for architecture: ${TARGETARCH} and environment: ${NODE_ENV}"
WORKDIR /workspace
EXPOSE 8325

RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates curl xz-utils \
    tini \
    python3 python3-setuptools \
    build-essential \
    pkg-config \
    libsqlite3-dev \
    && rm -rf /var/lib/apt/lists/*

ENV NODE_VERSION=22.15.1

RUN set -eux; \
    case "${TARGETARCH}" in \
    amd64)  NODE_DIST_ARCH="x64" ;; \
    aarch64) NODE_DIST_ARCH="arm64" ;; \
    armv7)  NODE_DIST_ARCH="armv7l" ;; \
    *) echo "Unsupported TARGETARCH=${TARGETARCH}"; exit 1 ;; \
    esac; \
    NODE_TAR="node-v${NODE_VERSION}-linux-${NODE_DIST_ARCH}.tar.xz"; \
    cd /tmp; \
    curl -fsSLO "https://nodejs.org/dist/v${NODE_VERSION}/${NODE_TAR}"; \
    curl -fsSLO "https://nodejs.org/dist/v${NODE_VERSION}/SHASUMS256.txt"; \
    grep " ${NODE_TAR}\$" SHASUMS256.txt | sha256sum -c -; \
    tar -xJf "${NODE_TAR}" -C /usr/local --strip-components=1; \
    rm -f "${NODE_TAR}" SHASUMS256.txt; \
    node -v; \
    npm -v

# ENV NPM_CONFIG_REGISTRY=https://registry.npmmirror.com \
#     NPM_CONFIG_FUND=false \
#     NPM_CONFIG_AUDIT=false

COPY . .
RUN npm install --production --save-exact

COPY docker-entrypoint.sh /usr/local/bin/
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

LABEL org.opencontainers.image.source="https://github.com/iHost-Open-Source-Project/todo"
LABEL org.opencontainers.image.description="description"
LABEL org.opencontainers.image.licenses="MIT"
LABEL io.hass.version="todo"
LABEL io.hass.type="addon"
LABEL io.hass.arch=${TARGETARCH}

ENTRYPOINT ["/usr/bin/tini", "-s", "--", "/usr/local/bin/docker-entrypoint.sh"]
CMD ["node", "src/server.js"]