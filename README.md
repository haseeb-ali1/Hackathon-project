# Nexus Scribe - Full-Stack Social Platform

A modern social platform built with React, Node.js, and MongoDB. Share knowledge, connect with developers, and build your tech community.

## 🚀 Features

### Frontend (React + TypeScript)
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- **Authentication**: Secure login/register with JWT tokens
- **User Profiles**: Customizable profiles with avatars and bios
- **Post Management**: Create, edit, and delete posts with rich content
- **Social Features**: Like posts, comment, follow users
- **Leaderboard**: Track top contributors and most liked content
- **Responsive Design**: Works perfectly on desktop and mobile

### Backend (Node.js + Express)
- **RESTful API**: Well-structured API endpoints
- **Authentication**: JWT-based authentication with bcrypt password hashing
- **Database**: MongoDB with Mongoose ODM
- **Security**: Rate limiting, CORS, input validation, security headers
- **File Upload**: Support for image uploads
- **Real-time Features**: Comments, likes, and social interactions

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **shadcn/ui** for beautiful, accessible components
- **Tailwind CSS** for styling
- **React Router** for navigation
- **React Query** for data fetching
- **React Hook Form** for form management

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **express-validator** for input validation
- **multer** for file uploads
- **helmet** for security headers
- **cors** for cross-origin requests

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Quick Setup

1. **Clone the repository**
   ```bash
   git clone <YOUR_GIT_URL>
   cd nexus-scribe-43
   ```

2. **Run the setup script**
   ```bash
   npm run setup
   ```
   This will:
   - Install all dependencies (frontend + backend)
   - Create environment files
   - Set up the database configuration
   - Create necessary directories

3. **Configure your environment**
   
   **Backend** (`backend/.env`):
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/nexus-scribe
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRE=7d
   FRONTEND_URL=http://localhost:5173
   ```

   **Frontend** (`.env`):
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Start MongoDB**
   - **Local**: Make sure MongoDB is running on your system
   - **Atlas**: Update the `MONGODB_URI` in `backend/.env`

5. **Start the application**
   ```bash
   # Start both frontend and backend
   npm run dev:full
   
   # Or start them separately:
   # Backend only
   npm run backend:dev
   
   # Frontend only
   npm run dev
   ```

6. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000
   - API Health Check: http://localhost:5000/api/health

## 🔧 Available Scripts

### Frontend Scripts
- `npm run dev` - Start frontend development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend Scripts
- `npm run backend:dev` - Start backend development server
- `npm run backend:start` - Start backend in production mode
- `npm run backend:install` - Install backend dependencies

### Full-Stack Scripts
- `npm run dev:full` - Start both frontend and backend
- `npm run install:all` - Install all dependencies
- `npm run setup` - Run the setup script

## 📚 API Documentation

The backend provides a comprehensive REST API with the following endpoints:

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

For detailed API documentation, check `backend/README.md`.

## 🗄️ Database Schema

### User Model
- Basic info: username, email, password, firstName, lastName
- Profile: avatar, bio, followers, following
- Stats: totalLikes, totalPosts, isVerified

### Post Model
- Content: title, content, tags, category, images
- Engagement: likes, views, comments, likedBy
- Metadata: author, createdAt, readTime

### Comment Model
- Content: content, author, post
- Engagement: likes, likedBy
- Metadata: createdAt, isEdited

## 🔒 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Rate Limiting**: Prevents abuse with request limits
- **Input Validation**: Comprehensive validation for all inputs
- **CORS**: Configurable cross-origin resource sharing
- **Security Headers**: Helmet.js for security headers
- **Error Handling**: Centralized error handling

## 🚀 Deployment

### Frontend Deployment
The frontend can be deployed to any static hosting service:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

### Backend Deployment
The backend can be deployed to:
- Heroku
- Railway
- DigitalOcean App Platform
- AWS EC2
- Google Cloud Run

### Database
- MongoDB Atlas (recommended for production)
- Self-hosted MongoDB

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/nexus-scribe/issues) page
2. Create a new issue with detailed information
3. Check the API documentation in `backend/README.md`

## 🎯 Roadmap

- [ ] Real-time notifications
- [ ] Image upload functionality
- [ ] Advanced search with filters
- [ ] Post categories and tags
- [ ] User verification system
- [ ] Mobile app (React Native)
- [ ] Admin dashboard
- [ ] Analytics and insights
