# MongoDB Setup Guide

## Issue: MongoDB Connection Error

The backend server cannot connect to MongoDB because it's not running or not installed.

## Solutions

### Option 1: Install MongoDB Locally (Recommended for Development)

#### Windows:
1. Download MongoDB Community Server from: https://www.mongodb.com/try/download/community
2. Install with default settings
3. Start MongoDB service:
   ```cmd
   net start MongoDB
   ```

#### macOS:
```bash
# Install using Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux (Ubuntu/Debian):
```bash
# Import MongoDB public key
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -

# Create list file
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Install MongoDB
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

### Option 2: Use MongoDB Atlas (Cloud Database - Easiest)

1. Go to https://www.mongodb.com/atlas
2. Create a free account
3. Create a new cluster (free tier available)
4. Get your connection string
5. Update the `MONGODB_URI` in your `.env` file:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/nexus-scribe
   ```

### Option 3: Use Docker (If you have Docker installed)

```bash
# Run MongoDB in a Docker container
docker run -d --name mongodb -p 27017:27017 mongo:latest

# Or with persistent data
docker run -d --name mongodb -p 27017:27017 -v mongodb_data:/data/db mongo:latest
```

## After Setting Up MongoDB

1. Make sure MongoDB is running
2. Start the backend server:
   ```bash
   npm run dev
   ```

## Verification

You can verify MongoDB is working by:
1. Running the backend server - it should connect successfully
2. Or test the connection manually:
   ```bash
   mongosh
   ```

## Troubleshooting

- **Port 27017 in use**: Make sure no other MongoDB instance is running
- **Permission errors**: Run with administrator/sudo privileges
- **Connection timeout**: Check firewall settings
- **Authentication errors**: Verify username/password in connection string

## Environment Variables

Make sure your `.env` file has the correct MongoDB URI:

```env
# For local MongoDB
MONGODB_URI=mongodb://localhost:27017/nexus-scribe

# For MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/nexus-scribe

# For Docker MongoDB
MONGODB_URI=mongodb://localhost:27017/nexus-scribe
```
