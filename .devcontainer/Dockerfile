FROM mcr.microsoft.com/devcontainers/typescript-node:1-22

# Install pnpm globally
RUN npm install -g pnpm@latest

# Install uv package manager
RUN curl -LsSf https://astral.sh/uv/install.sh | sh

# Add uv to PATH for all users
ENV PATH="/root/.local/bin:$PATH"

# Install specify-cli using uv
RUN /root/.local/bin/uv tool install specify-cli --from git+https://github.com/github/spec-kit.git

# Make sure the tools are available system-wide
RUN ln -sf /root/.local/bin/uv /usr/local/bin/uv && \
    ln -sf /root/.local/bin/uvx /usr/local/bin/uvx

# Switch back to node user
USER node

# Install uv for node user as well
RUN curl -LsSf https://astral.sh/uv/install.sh | sh

# Add uv to PATH for node user
ENV PATH="/home/node/.local/bin:$PATH"

# Install specify-cli for node user
RUN /home/node/.local/bin/uv tool install specify-cli --from git+https://github.com/github/spec-kit.git