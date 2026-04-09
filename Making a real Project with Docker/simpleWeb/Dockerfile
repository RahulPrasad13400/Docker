# Specify a base image
FROM node:18-alpine

WORKDIR /app

# Copy only the package.json file first
COPY package.json ./

# Install some dependencies
RUN npm install

# Copy the rest of the application code to the container
COPY . .

# Default command to run when the container starts
CMD [ "npm", "start" ]