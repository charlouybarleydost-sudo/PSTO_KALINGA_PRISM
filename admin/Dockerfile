# Stage 1: Build stage
FROM node:18-alpine AS build

# Add a build argument for the API URL
ARG REACT_APP_BASE_API_URL

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the app for production (ARG is automatically available as ENV during build)
RUN npm run build

# Stage 2: Production image
FROM nginx:alpine

# Copy build artifacts
COPY --from=build /app/build /usr/share/nginx/html

# Copy custom nginx config with reverse proxy
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Run nginx
CMD ["nginx", "-g", "daemon off;"]