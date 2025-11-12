
# Multi-stage Dockerfile: build stage not needed because build happens in CI, stage here just copies dist/
FROM nginx:stable-alpine AS runtime
LABEL org.opencontainers.image.title="obfuscation-demo"
LABEL org.opencontainers.image.description="Simple obfuscation demo served by nginx"
LABEL org.opencontainers.image.source="https://github.com/${GITHUB_REPOSITORY:-your-repo}"

# Remove default nginx content
RUN rm -rf /usr/share/nginx/html/*

# Copy built & obfuscated static files
COPY dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Small healthcheck
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s   CMD wget -qO- --spider http://localhost/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
