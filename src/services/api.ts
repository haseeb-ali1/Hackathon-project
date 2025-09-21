const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  pagination?: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

interface User {
  _id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  bio?: string;
  followers: string[];
  following: string[];
  totalLikes: number;
  totalPosts: number;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

interface Post {
  _id: string;
  title: string;
  content: string;
  author: User;
  tags: string[];
  images: string[];
  likes: number;
  likedBy: string[];
  comments: Comment[];
  commentCount: number;
  views: number;
  category: string;
  readTime: number;
  createdAt: string;
  updatedAt: string;
}

interface Comment {
  _id: string;
  content: string;
  author: User;
  post: string;
  likes: number;
  likedBy: string[];
  isEdited: boolean;
  createdAt: string;
  updatedAt: string;
}

interface AuthResponse {
  token: string;
  user: User;
}

interface LoginData {
  email: string;
  password: string;
}

interface RegisterData {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

interface CreatePostData {
  title: string;
  content: string;
  tags?: string[];
  category?: string;
  images?: string[];
}

interface UpdatePostData {
  title?: string;
  content?: string;
  tags?: string[];
  category?: string;
  images?: string[];
}

interface CreateCommentData {
  content: string;
}

class ApiService {
  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem('token');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'An error occurred');
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Authentication methods
  async login(data: LoginData): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });

    if (response.data) {
      this.setToken(response.data.token);
    }

    return response.data!;
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });

    if (response.data) {
      this.setToken(response.data.token);
    }

    return response.data!;
  }

  async getCurrentUser(): Promise<User> {
    const response = await this.request<User>('/auth/me');
    return response.data!;
  }

  async refreshToken(): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/auth/refresh', {
      method: 'POST',
    });

    if (response.data) {
      this.setToken(response.data.token);
    }

    return response.data!;
  }

  async logout(): Promise<void> {
    await this.request('/auth/logout', {
      method: 'POST',
    });
    this.clearToken();
  }

  // User methods
  async getUserProfile(username: string, page = 1, limit = 10): Promise<{
    user: User;
    posts: Post[];
    pagination: any;
  }> {
    const response = await this.request<{
      user: User;
      posts: Post[];
      pagination: any;
    }>(`/users/profile/${username}?page=${page}&limit=${limit}`);
    return response.data!;
  }

  async updateProfile(data: {
    firstName?: string;
    lastName?: string;
    bio?: string;
    avatar?: string;
  }): Promise<User> {
    const response = await this.request<User>('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    return response.data!;
  }

  async followUser(userId: string): Promise<void> {
    await this.request(`/users/follow/${userId}`, {
      method: 'POST',
    });
  }

  async unfollowUser(userId: string): Promise<void> {
    await this.request(`/users/unfollow/${userId}`, {
      method: 'DELETE',
    });
  }

  async getLeaderboard(page = 1, limit = 20): Promise<{
    users: User[];
    pagination: any;
  }> {
    const response = await this.request<{
      users: User[];
      pagination: any;
    }>(`/users/leaderboard?page=${page}&limit=${limit}`);
    return response.data!;
  }

  async searchUsers(query: string, page = 1, limit = 20): Promise<{
    users: User[];
    pagination: any;
  }> {
    const response = await this.request<{
      users: User[];
      pagination: any;
    }>(`/users/search?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`);
    return response.data!;
  }

  // Post methods
  async getPosts(params: {
    page?: number;
    limit?: number;
    category?: string;
    search?: string;
    sort?: string;
  } = {}): Promise<{
    posts: Post[];
    pagination: any;
  }> {
    const searchParams = new URLSearchParams();
    if (params.page) searchParams.set('page', params.page.toString());
    if (params.limit) searchParams.set('limit', params.limit.toString());
    if (params.category) searchParams.set('category', params.category);
    if (params.search) searchParams.set('search', params.search);
    if (params.sort) searchParams.set('sort', params.sort);

    const response = await this.request<{
      posts: Post[];
      pagination: any;
    }>(`/posts?${searchParams.toString()}`);
    return response.data!;
  }

  async getTrendingPosts(limit = 10): Promise<{ posts: Post[] }> {
    const response = await this.request<{ posts: Post[] }>(`/posts/trending?limit=${limit}`);
    return response.data!;
  }

  async getPostsByCategory(category: string, page = 1, limit = 10): Promise<{
    posts: Post[];
    pagination: any;
  }> {
    const response = await this.request<{
      posts: Post[];
      pagination: any;
    }>(`/posts/category/${category}?page=${page}&limit=${limit}`);
    return response.data!;
  }

  async getPost(id: string): Promise<{ post: Post }> {
    const response = await this.request<{ post: Post }>(`/posts/${id}`);
    return response.data!;
  }

  async createPost(data: CreatePostData): Promise<{ post: Post }> {
    const response = await this.request<{ post: Post }>('/posts', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.data!;
  }

  async updatePost(id: string, data: UpdatePostData): Promise<{ post: Post }> {
    const response = await this.request<{ post: Post }>(`/posts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    return response.data!;
  }

  async deletePost(id: string): Promise<void> {
    await this.request(`/posts/${id}`, {
      method: 'DELETE',
    });
  }

  async likePost(id: string): Promise<{ isLiked: boolean; likes: number }> {
    const response = await this.request<{ isLiked: boolean; likes: number }>(`/posts/${id}/like`, {
      method: 'POST',
    });
    return response.data!;
  }

  // Comment methods
  async addComment(postId: string, data: CreateCommentData): Promise<{ comment: Comment }> {
    const response = await this.request<{ comment: Comment }>(`/posts/${postId}/comments`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.data!;
  }

  async updateComment(commentId: string, data: CreateCommentData): Promise<{ comment: Comment }> {
    const response = await this.request<{ comment: Comment }>(`/posts/comments/${commentId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    return response.data!;
  }

  async deleteComment(commentId: string): Promise<void> {
    await this.request(`/posts/comments/${commentId}`, {
      method: 'DELETE',
    });
  }

  async likeComment(commentId: string): Promise<{ isLiked: boolean; likes: number }> {
    const response = await this.request<{ isLiked: boolean; likes: number }>(`/posts/comments/${commentId}/like`, {
      method: 'POST',
    });
    return response.data!;
  }

  // Token management
  setToken(token: string): void {
    this.token = token;
    localStorage.setItem('token', token);
  }

  clearToken(): void {
    this.token = null;
    localStorage.removeItem('token');
  }

  getToken(): string | null {
    return this.token;
  }

  isAuthenticated(): boolean {
    return !!this.token;
  }
}

export const apiService = new ApiService();
export type { User, Post, Comment, AuthResponse, LoginData, RegisterData, CreatePostData, UpdatePostData, CreateCommentData };
