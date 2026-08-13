ARG IMAGE_PREFIX
ARG PROXY_IMAGE_PREFIX
FROM ${IMAGE_PREFIX}/base:stable AS builder
USER root
COPY . .
RUN rm -rf .next node_modules/.cache
RUN mkdir -p public/env && \
    echo 'window.__ENV__ = {};' > public/env/env-config.js
RUN chmod +x ./entrypoint.sh
RUN pnpm install --no-frozen-lockfile
RUN pnpm build && \
    rm -rf node_modules/.cache

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production

COPY --chown=65532:65532 --from=builder /app/public ./public
COPY --chown=65532:65532 --from=builder /app/.next ./.next
COPY --chown=65532:65532 --from=builder /app/node_modules ./node_modules
COPY --chown=65532:65532 --from=builder /app/package.json ./package.json
COPY --chown=65532:65532 --from=builder /app/entrypoint.sh /app/entrypoint.sh
COPY --chown=65532:65532 --from=builder /app/next.config.ts /app/next.config.ts

RUN chmod +x /app/entrypoint.sh
RUN mkdir -p /app/public/env/

USER 65532

EXPOSE 3000
ENV PORT=3000

ENTRYPOINT ["/bin/sh", "/app/entrypoint.sh"]
