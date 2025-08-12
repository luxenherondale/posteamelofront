import { openDB } from 'idb';

// Initialize the database connection
const initDB = async () => {
  try {
    const dbPromise = await openDB('posteameloDB', 1, {
      upgrade(db) {
        // Create object stores if they don't exist
        if (!db.objectStoreNames.contains('posts')) {
          db.createObjectStore('posts', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('categories')) {
          db.createObjectStore('categories', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('users')) {
          db.createObjectStore('users', { keyPath: 'id' });
        }
      }
    });
    return dbPromise;
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

// Load data from SQLite file to IndexedDB
export const loadDataFromSQLite = async (sqliteData) => {
  try {
    const db = await initDB();
    
    // Store posts
    const tx1 = db.transaction('posts', 'readwrite');
    const postsStore = tx1.objectStore('posts');
    for (const post of sqliteData.posts) {
      await postsStore.put(post);
    }
    await tx1.done;
    
    // Store categories
    const tx2 = db.transaction('categories', 'readwrite');
    const categoriesStore = tx2.objectStore('categories');
    for (const category of sqliteData.categories) {
      await categoriesStore.put(category);
    }
    await tx2.done;
    
    // Store users
    const tx3 = db.transaction('users', 'readwrite');
    const usersStore = tx3.objectStore('users');
    for (const user of sqliteData.users) {
      await usersStore.put(user);
    }
    await tx3.done;
    
    console.log('Data loaded successfully from SQLite to IndexedDB');
    return true;
  } catch (error) {
    console.error('Error loading data from SQLite:', error);
    throw error;
  }
};

// Get all posts with pagination
export const getPosts = async (page = 1, limit = 10, category = '') => {
  try {
    const db = await initDB();
    const tx = db.transaction('posts', 'readonly');
    const store = tx.objectStore('posts');
    
    let allPosts = await store.getAll();
    
    // Filter by category if provided
    if (category) {
      allPosts = allPosts.filter(post => post.category === category);
    }
    
    // Sort by date (newest first)
    allPosts.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // Calculate pagination
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const paginatedPosts = allPosts.slice(startIndex, endIndex);
    
    return {
      posts: paginatedPosts,
      totalPosts: allPosts.length,
      currentPage: page,
      totalPages: Math.ceil(allPosts.length / limit)
    };
  } catch (error) {
    console.error('Error getting posts:', error);
    throw error;
  }
};

// Get a single post by ID
export const getPost = async (id) => {
  try {
    const db = await initDB();
    const tx = db.transaction('posts', 'readonly');
    const store = tx.objectStore('posts');
    
    return await store.get(parseInt(id));
  } catch (error) {
    console.error('Error getting post:', error);
    throw error;
  }
};

// Get all categories
export const getCategories = async () => {
  try {
    const db = await initDB();
    const tx = db.transaction('categories', 'readonly');
    const store = tx.objectStore('categories');
    
    return await store.getAll();
  } catch (error) {
    console.error('Error getting categories:', error);
    throw error;
  }
};

// Get user by ID
export const getUser = async (id) => {
  try {
    const db = await initDB();
    const tx = db.transaction('users', 'readonly');
    const store = tx.objectStore('users');
    
    return await store.get(parseInt(id));
  } catch (error) {
    console.error('Error getting user:', error);
    throw error;
  }
};

// Mock login function (for demo purposes)
export const login = async (username, password) => {
  try {
    const db = await initDB();
    const tx = db.transaction('users', 'readonly');
    const store = tx.objectStore('users');
    const users = await store.getAll();
    
    // Find user by username (in a real app, we would check password too)
    const user = users.find(u => u.username === username);
    
    if (user) {
      return {
        user,
        token: "demo-jwt-token-" + Math.random().toString(36).substring(2)
      };
    }
    
    throw new Error('Invalid credentials');
  } catch (error) {
    console.error('Error during login:', error);
    throw error;
  }
};

export default {
  initDB,
  loadDataFromSQLite,
  getPosts,
  getPost,
  getCategories,
  getUser,
  login
};
