# Build stage
FROM node:20-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

# Production stage
FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
# Copy the template to the directory where Nginx looks for them
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
# The Nginx image will automatically replace ${PORT} with the env var at runtime
CMD ["nginx", "-g", "daemon off;"]
