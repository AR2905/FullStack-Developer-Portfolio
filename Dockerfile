# FROM node:22-alpine

# WORKDIR /app

# COPY package.json package-lock.json ./
# RUN npm ci

# COPY . .
# RUN npm run build

# EXPOSE 3000

# CMD ["npm", "run", "start"]

FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json ./
COPY . .

# Install, build, remove devDependencies, and clear caches in one layer
RUN npm ci \
    && npm run build \
    && npm prune --production \
    && rm -rf .next/cache /root/.npm

ENV NODE_ENV=production
EXPOSE 3000

CMD ["npm", "run", "start"]