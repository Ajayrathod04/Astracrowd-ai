# Use Node.js as the base image
FROM node:20-slim

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy remaining code
COPY . .

# Expose the API port
EXPOSE 5000

# Start command
CMD ["node", "server.js"]
