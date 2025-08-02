# Step 1: Build the React app
FROM node:18 AS builder

WORKDIR /app
COPY . .
RUN npm install
RUN npm run build

# Step 2: Use a lightweight Node server to serve static files
FROM node:18-slim

WORKDIR /app

# Install 'serve' globally
RUN npm install -g serve

# Copy only the build output
COPY --from=builder /app/dist ./dist

# Expose port (Cloudflare Tunnel will use it)
EXPOSE 3000

# Run the app using 'serve'
CMD ["serve", "-s", "dist", "-l", "3000"]
