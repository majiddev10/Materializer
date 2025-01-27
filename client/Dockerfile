# Stage 1: Build the React app
FROM node:current-alpine3.20 AS build

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Expose the port for the development server
EXPOSE 3000

# Start the development server
CMD ["npm", "start"]