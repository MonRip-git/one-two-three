FROM mcr.microsoft.com/devcontainers/base:debian-13

ENV DEBIAN_FRONTEND=noninteractive
SHELL ["/bin/bash", "-o", "pipefail", "-c"]

# Base development tools. Keep databases out of the main image.
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential gcc g++ clang clangd clang-format clang-tidy lldb gdb valgrind \
    cmake ninja-build make ccache pkg-config \
    git git-lfs openssh-client ca-certificates curl wget unzip zip xz-utils \
    jq ripgrep fd-find fzf tmux tree file less lsof strace shellcheck \
    python3 python3-dev python3-venv pipx \
    openjdk-21-jdk maven \
    postgresql-client sqlite3 redis-tools \
    && rm -rf /var/lib/apt/lists/*

# Node.js version is explicit to keep the toolchain reproducible. Change NODE_VERSION only after validation.
ARG NODE_VERSION=22
RUN mkdir -p /etc/apt/keyrings \
    && curl -fsSL https://deb.nodesource.com/gpgkey/nodesource-repo.gpg.key \
       -o /etc/apt/keyrings/nodesource.asc \
    && echo "deb [signed-by=/etc/apt/keyrings/nodesource.asc] https://deb.nodesource.com/node_${NODE_VERSION}.x nodistro main" \
       > /etc/apt/sources.list.d/nodesource.list \
    && apt-get update \
    && apt-get install -y --no-install-recommends nodejs \
    && rm -rf /var/lib/apt/lists/*

ARG PLAYWRIGHT_MCP_VERSION=0.0.86
ARG PLAYWRIGHT_VERSION=1.66.0-alpha-2026-11-18
ENV PLAYWRIGHT_MCP_VERSION=${PLAYWRIGHT_MCP_VERSION} \
    PLAYWRIGHT_VERSION=${PLAYWRIGHT_VERSION}
RUN npx --yes "playwright@${PLAYWRIGHT_VERSION}" install-deps chromium

# Go version is explicit to make upgrades intentional. Change GO_VERSION only after validation.
ARG GO_VERSION=1.25.3
ARG TARGETARCH
RUN case "${TARGETARCH:-amd64}" in \
      amd64) GOARCH=amd64 ;; \
      arm64) GOARCH=arm64 ;; \
      *) echo "Unsupported Go architecture: ${TARGETARCH}" >&2; exit 1 ;; \
    esac && \
    curl -fsSL "https://go.dev/dl/go${GO_VERSION}.linux-${GOARCH}.tar.gz" -o /tmp/go.tar.gz && \
    tar -C /usr/local -xzf /tmp/go.tar.gz && rm /tmp/go.tar.gz

ENV GOPATH="/home/vscode/go"
ENV PATH="/usr/local/go/bin:/home/vscode/go/bin:/home/vscode/.local/bin:${PATH}"

USER vscode
RUN curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y --profile minimal
ENV PATH="/home/vscode/.cargo/bin:${PATH}"
RUN rustup component add rustfmt clippy \
    && pipx install uv

USER root
RUN mkdir -p /workspaces && chown vscode:vscode /workspaces
USER vscode
WORKDIR /workspaces
