# Stage 1 - Build stage
FROM node:18-alpine AS builder

WORKDIR /app

COPY package.json .
RUN npm install --production

# Stage 2 - Production stage
FROM node:18-alpine

WORKDIR /app

# Copy dependencies from builder
COPY --from=builder /app/node_modules ./node_modules

# Copy app code
COPY src/ ./src
COPY package.json .

ENV PORT=5002

EXPOSE 5002

CMD ["node", "src/index.js"]