# 1. Use Base Image node:18-alpine
FROM node:18-alpine

# Set working directory
WORKDIR /app

# 2. Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# 3. Copy the rest of the application code
COPY . .

# 4. Expose Port 4000
EXPOSE 4000

# 5. CMD ["node", "server.js"]
CMD ["node", "server.js"]
