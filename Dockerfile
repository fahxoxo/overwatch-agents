# Mission 21: The Blueprints (Agent Hub)
FROM node:18-alpine

# Create app directory
WORKDIR /usr/src/app

# Install app dependencies
COPY package*.json ./
RUN npm install

# Bundle app source
COPY . .

# Expose port (Based on handbook Mission 21)
EXPOSE 4000

# Start command
# Actual entry point is src/index.js as seen in package.json
CMD ["node", "src/index.js"]
