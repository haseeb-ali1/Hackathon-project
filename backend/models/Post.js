import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Post title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  content: {
    type: String,
    required: [true, 'Post content is required'],
    trim: true,
    maxlength: [5000, 'Content cannot exceed 5000 characters']
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  images: [{
    type: String // URLs to uploaded images
  }],
  likes: {
    type: Number,
    default: 0
  },
  likedBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  comments: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment'
  }],
  commentCount: {
    type: Number,
    default: 0
  },
  views: {
    type: Number,
    default: 0
  },
  isPublished: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  category: {
    type: String,
    enum: ['general', 'technology', 'lifestyle', 'education', 'entertainment', 'news'],
    default: 'general'
  },
  readTime: {
    type: Number, // in minutes
    default: 1
  }
}, {
  timestamps: true
});

// Indexes for better performance
postSchema.index({ author: 1, createdAt: -1 });
postSchema.index({ likes: -1, createdAt: -1 });
postSchema.index({ tags: 1 });
postSchema.index({ category: 1 });
postSchema.index({ isPublished: 1, createdAt: -1 });

// Calculate read time before saving
postSchema.pre('save', function(next) {
  if (this.isModified('content')) {
    // Rough calculation: 200 words per minute
    const wordCount = this.content.split(/\s+/).length;
    this.readTime = Math.max(1, Math.ceil(wordCount / 200));
  }
  next();
});

// Update comment count
postSchema.methods.updateCommentCount = async function() {
  this.commentCount = this.comments.length;
  await this.save();
};

// Check if user liked the post
postSchema.methods.isLikedBy = function(userId) {
  return this.likedBy.includes(userId);
};

// Toggle like
postSchema.methods.toggleLike = async function(userId) {
  const isLiked = this.likedBy.includes(userId);
  
  if (isLiked) {
    this.likedBy.pull(userId);
    this.likes = Math.max(0, this.likes - 1);
  } else {
    this.likedBy.push(userId);
    this.likes += 1;
  }
  
  await this.save();
  
  // Update author's total likes
  const User = mongoose.model('User');
  await User.findByIdAndUpdate(this.author, {}, { new: true }).then(user => {
    if (user) user.updateLikesCount();
  });
  
  return !isLiked;
};

// Increment views
postSchema.methods.incrementViews = async function() {
  this.views += 1;
  await this.save();
};

// Get trending posts (based on likes and recency)
postSchema.statics.getTrending = function(limit = 10) {
  const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  
  return this.find({
    isPublished: true,
    createdAt: { $gte: oneWeekAgo }
  })
  .populate('author', 'username firstName lastName avatar')
  .sort({ likes: -1, createdAt: -1 })
  .limit(limit);
};

// Get posts by category
postSchema.statics.getByCategory = function(category, limit = 20, skip = 0) {
  return this.find({
    isPublished: true,
    category: category
  })
  .populate('author', 'username firstName lastName avatar')
  .sort({ createdAt: -1 })
  .skip(skip)
  .limit(limit);
};

// Search posts
postSchema.statics.search = function(query, limit = 20, skip = 0) {
  return this.find({
    isPublished: true,
    $or: [
      { title: { $regex: query, $options: 'i' } },
      { content: { $regex: query, $options: 'i' } },
      { tags: { $in: [new RegExp(query, 'i')] } }
    ]
  })
  .populate('author', 'username firstName lastName avatar')
  .sort({ createdAt: -1 })
  .skip(skip)
  .limit(limit);
};

export default mongoose.model('Post', postSchema);
