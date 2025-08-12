// Import mock data that matches the SQLite database structure
import mockData from '../mockData';

// For debugging
console.log('Using mock data that matches SQLite database structure');

// Posts API with mock data matching SQLite structure
export const getPosts = async (page = 1, limit = 10, category = '') => {
  try {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockData.getPostsPaginated(page, limit, category);
  } catch (error) {
    console.error('Error fetching posts:', error);
    throw error;
  }
};

export const getPost = async (id) => {
  try {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockData.getPostById(id);
  } catch (error) {
    console.error('Error fetching post:', error);
    throw error;
  }
};

export const createPost = async (postData) => {
  // For demo purposes, we'll just return the post data
  // In a real implementation, we would add this to our database
  return {
    id: Date.now(),
    ...postData,
    date: new Date().toISOString(),
    likes: 0,
    comments: 0
  };
};

export const likePost = async (postId, userId) => {
  try {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Get the post
    const post = mockData.getPostById(postId);
    
    if (!post) {
      throw new Error('Post not found');
    }
    
    // For demo purposes, we'll just return the updated post
    return {
      ...post,
      likes: post.likes + 1
    };
  } catch (error) {
    console.error('Error liking post:', error);
    throw error;
  }
};

// Auth API with mock data
export const login = async (username, password) => {
  try {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const response = mockData.mockLogin(username, password);
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
    return response;
  } catch (error) {
    console.error('Login error:', error);
    throw new Error('Invalid credentials');
  }
};

export const register = async (userData) => {
  // For demo purposes, we'll just create a new user object
  // In a real implementation, we would add this to our database
  const newUser = {
    id: Date.now(),
    ...userData,
    avatar: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'women' : 'men'}/${Math.floor(Math.random() * 100)}.jpg`,
    joinDate: new Date().toISOString(),
    postsCount: 0,
    followersCount: 0,
    followingCount: 0
  };
  
  // Generate a token
  const token = "demo-jwt-token-" + Math.random().toString(36).substring(2);
  
  // Store user data and token
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(newUser));
  
  return {
    user: newUser,
    token
  };
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const getCurrentUser = () => {
  const userStr = localStorage.getItem('user');
  if (!userStr) return null;
  return JSON.parse(userStr);
};

// Categories API with mock data
export const getCategories = async () => {
  try {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockData.getCategoriesList();
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

// User API with mock data
export const getUserProfile = async (userId) => {
  try {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockData.getUserById(userId);
  } catch (error) {
    console.error('Error fetching user profile:', error);
    throw error;
  }
};

export default {
  getPosts,
  getPost,
  createPost,
  likePost,
  login,
  register,
  logout,
  getCurrentUser,
  getCategories,
  getUserProfile
};
