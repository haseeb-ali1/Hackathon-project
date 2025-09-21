# Nexus Scribe Backend API

A Node.js backend API for the Nexus Scribe application built with Express.js and MongoDB.

## Features

- **Authentication**: JWT-based authentication with user registration and login
- **User Management**: User profiles, following system, leaderboard
- **Post Management**: Create, read, update, delete posts with categories and tags
- **Comments System**: Comment on posts with like functionality
- **Search & Filtering**: Search posts and users with pagination
- **Security**: Rate limiting, CORS, helmet security headers
- **Validation**: Input validation using express-validator

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing, helmet for security headers
- **Validation**: express-validator
- **File Upload**: multer

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/refresh` - Refresh JWT token
- `POST /api/auth/logout` - Logout user

### Users
- `GET /api/users/profile/:username` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `POST /api/users/follow/:userId` - Follow a user
- `DELETE /api/users/unfollow/:userId` - Unfollow a user
- `GET /api/users/leaderboard` - Get leaderboard
- `GET /api/users/search` - Search users

### Posts
- `GET /api/posts` - Get all posts (with pagination, filtering, search)
- `GET /api/posts/trending` - Get trending posts
- `GET /api/posts/category/:category` - Get posts by category
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post
- `POST /api/posts/:id/like` - Like/unlike a post

### Comments
- `POST /api/posts/:id/comments` - Add comment to post
- `PUT /api/posts/comments/:commentId` - Update comment
- `DELETE /api/posts/comments/:commentId` - Delete comment
- `POST /api/posts/comments/:commentId/like` - Like/unlike a comment

## Quick Start

For a quick setup, run:
```bash
npm run quick-start
```

This will check your setup and provide guidance on any missing components.

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nexus-scribe-43/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/nexus-scribe
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRE=7d
   FRONTEND_URL=http://localhost:5173
   MAX_FILE_SIZE=5242880
   UPLOAD_PATH=./uploads
   ```

4. **Set up MongoDB**
   
   **Option A: MongoDB Atlas (Recommended - Cloud Database)**
   - Go to https://www.mongodb.com/atlas
   - Create a free account and cluster
   - Get your connection string
   - Update `MONGODB_URI` in `.env` file
   
   **Option B: Local MongoDB Installation**
   - See [MONGODB_SETUP.md](./MONGODB_SETUP.md) for detailed instructions
   - Or run: `npm run start-mongodb` to try automatic setup

5. **Run the application**
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

## Available Scripts

- `npm run dev` - Start development server with auto-reload
- `npm start` - Start production server
- `npm run quick-start` - Check setup and provide guidance
- `npm run start-mongodb` - Try to start MongoDB automatically
- `npm run setup` - Run full setup script

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment (development/production) | development |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/nexus-scribe |
| `JWT_SECRET` | Secret key for JWT tokens | - |
| `JWT_EXPIRE` | JWT token expiration time | 7d |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:5173 |
| `MAX_FILE_SIZE` | Maximum file upload size in bytes | 5242880 (5MB) |
| `UPLOAD_PATH` | Directory for file uploads | ./uploads |

## Database Models

### User
- Basic user information (username, email, password, name)
- Profile data (avatar, bio)
- Social features (followers, following)
- Statistics (total likes, total posts)

### Post
- Content (title, content, tags, category)
- Author reference
- Engagement metrics (likes, views, comments)
- Publishing status

### Comment
- Content and author
- Post reference
- Nested comments support
- Like functionality

## Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Rate Limiting**: Prevents abuse with request limits
- **CORS**: Configurable cross-origin resource sharing
- **Input Validation**: Comprehensive validation for all inputs
- **Security Headers**: Helmet.js for security headers
- **Error Handling**: Centralized error handling with proper status codes

## API Response Format

All API responses follow a consistent format:

```json
{
  "success": true|false,
  "message": "Response message",
  "data": {
    // Response data
  },
  "pagination": {
    // Pagination info (when applicable)
  }
}
```

## Error Handling

The API includes comprehensive error handling for:
- Validation errors
- Authentication errors
- Database errors
- File upload errors
- Rate limiting
- General server errors

## Development

- **Auto-reload**: Use `npm run dev` for development with nodemon
- **Logging**: Console logging for development, structured logging for production
- **Validation**: All inputs are validated using express-validator
- **Testing**: API endpoints can be tested using tools like Postman or curl

## Deployment

1. Set `NODE_ENV=production`
2. Configure production MongoDB URI
3. Set secure JWT secret
4. Configure CORS for production frontend URL
5. Set up file upload directory with proper permissions
6. Use process manager like PM2 for production deployment

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License
