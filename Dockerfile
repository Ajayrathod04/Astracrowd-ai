# --- STAGE 1: Frontend Build ---
FROM node:20-alpine AS frontend-builder
WORKDIR /build/frontend

# Install dependencies separately for caching
COPY frontend/package*.json ./
RUN npm install

# Copy source and build
COPY frontend/ ./
# We leave VITE_API_URL blank so it uses relative paths (standard for monoliths)
ENV VITE_API_URL=""
RUN npm run build

# --- STAGE 2: Backend & Runtime ---
FROM node:20-alpine
WORKDIR /app

# Copy backend dependencies
COPY backend/package*.json ./backend/
RUN cd backend && npm install --production

# Copy backend source
COPY backend/ ./backend/

# Copy built frontend from stage 1 to the correct location
COPY --from=frontend-builder /build/frontend/dist ./frontend/dist

# Environment setup
ENV NODE_ENV=production
ENV PORT=8080
EXPOSE 8080

# Start the monolith
CMD ["node", "backend/server.js"]
