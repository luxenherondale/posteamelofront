import initSqlJs from 'sql.js';
import { loadDataFromSQLite } from './dbService';

// Path to the SQLite database file
const DB_PATH = '/ejemplos plantillas/taringa_data_optimized.db';

// Function to load and parse the SQLite database
export const loadSQLiteDatabase = async () => {
  try {
    console.log('Loading SQLite database...');
    
    // Initialize SQL.js
    const SQL = await initSqlJs({
      // Locate the wasm file
      locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${file}`
    });
    
    // Fetch the database file
    const response = await fetch(DB_PATH);
    if (!response.ok) {
      throw new Error(`Failed to fetch database: ${response.status} ${response.statusText}`);
    }
    
    const arrayBuffer = await response.arrayBuffer();
    const uInt8Array = new Uint8Array(arrayBuffer);
    
    // Open the database
    const db = new SQL.Database(uInt8Array);
    console.log('SQLite database loaded successfully');
    
    // Extract data from the database
    const data = {
      posts: extractPosts(db),
      categories: extractCategories(db),
      users: extractUsers(db)
    };
    
    // Load the data into IndexedDB for easier access
    await loadDataFromSQLite(data);
    
    return true;
  } catch (error) {
    console.error('Error loading SQLite database:', error);
    return false;
  }
};

// Extract posts from the database
function extractPosts(db) {
  const posts = [];
  const result = db.exec("SELECT * FROM posts");
  
  if (result.length > 0 && result[0].values) {
    const columns = result[0].columns;
    
    for (const row of result[0].values) {
      const post = {};
      columns.forEach((column, index) => {
        post[column] = row[index];
      });
      posts.push(post);
    }
  }
  
  return posts;
}

// Extract categories from the database
function extractCategories(db) {
  const categories = [];
  const result = db.exec("SELECT * FROM categories");
  
  if (result.length > 0 && result[0].values) {
    const columns = result[0].columns;
    
    for (const row of result[0].values) {
      const category = {};
      columns.forEach((column, index) => {
        category[column] = row[index];
      });
      categories.push(category);
    }
  }
  
  return categories;
}

// Extract users from the database
function extractUsers(db) {
  const users = [];
  const result = db.exec("SELECT * FROM users");
  
  if (result.length > 0 && result[0].values) {
    const columns = result[0].columns;
    
    for (const row of result[0].values) {
      const user = {};
      columns.forEach((column, index) => {
        user[column] = row[index];
      });
      users.push(user);
    }
  }
  
  return users;
}

export default {
  loadSQLiteDatabase
};
