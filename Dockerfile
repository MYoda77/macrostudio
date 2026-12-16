# The site as a container, for DeployPig. Vercel does not read this file.
#
# Both stages use the same Node.js image, pinned by digest so that the same
# file builds the same site next month. For another version, look its digest
# up and change the comment with it:
#   docker buildx imagetools inspect node:26.13.1-bookworm-slim

# node:26.13.1-bookworm-slim
FROM node@sha256:0042e17d232a87a2cd485be1da7900fca4d10a4ad11b29e9285da1d2e54798c9 AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Next.js writes NEXT_PUBLIC_ values into the site's files while it builds, so
# the build has to be given them. One ARG line for each such name, and only
# for those: they are public. The server's own settings, such as
# RESEND_API_KEY, come when the container starts and never go here.
ARG NEXT_PUBLIC_CAL_LINK
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# The same image again, without the packages that only the build needs.
FROM node@sha256:0042e17d232a87a2cd485be1da7900fca4d10a4ad11b29e9285da1d2e54798c9
WORKDIR /app
# HOSTNAME=0.0.0.0 lets the server answer from outside its container.
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0 NEXT_TELEMETRY_DISABLED=1
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
