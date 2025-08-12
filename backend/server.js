const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to SQLite database
const dbPath = path.join(__dirname, '..', 'ejemplos plantillas', 'taringa_data_optimized.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error connecting to database:', err.message);
  } else {
    console.log('Connected to the SQLite database');
  }
});

// Routes
// Get all posts
app.get('/api/posts', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;
  const category = req.query.category || '';
  
  let query = `
    SELECT posts.*, users.username, users.avatar, 
    (SELECT COUNT(*) FROM likes WHERE post_id = posts.id) as like_count
    FROM posts
    JOIN users ON posts.user_id = users.id
  `;
  
  if (category) {
    query += ` WHERE posts.category = ?`;
  }
  
  query += ` ORDER BY posts.created_at DESC LIMIT ? OFFSET ?`;
  
  const params = category ? [category, limit, offset] : [limit, offset];
  
  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    // Get total count for pagination
    const countQuery = category 
      ? 'SELECT COUNT(*) as count FROM posts WHERE category = ?'
      : 'SELECT COUNT(*) as count FROM posts';
    
    const countParams = category ? [category] : [];
    
    db.get(countQuery, countParams, (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      
      res.json({
        posts: rows,
        total: result.count,
        page,
        totalPages: Math.ceil(result.count / limit)
      });
    });
  });
});

// Get single post
app.get('/api/posts/:id', (req, res) => {
  const query = `
    SELECT posts.*, users.username, users.avatar,
    (SELECT COUNT(*) FROM likes WHERE post_id = posts.id) as like_count
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE posts.id = ?
  `;
  
  db.get(query, [req.params.id], (err, post) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    res.json(post);
  });
});

// User authentication
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  const query = `SELECT * FROM users WHERE username = ? AND password = ?`;
  
  db.get(query, [username, password], (err, user) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Don't send password back to client
    delete user.password;
    
    res.json({
      user,
      token: 'mock-jwt-token-' + user.id // In a real app, use JWT
    });
  });
});

// Register new user
app.post('/api/register', (req, res) => {
  const { username, password, email } = req.body;
  
  // Check if username exists
  db.get('SELECT id FROM users WHERE username = ?', [username], (err, user) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (user) {
      return res.status(400).json({ error: 'Username already exists' });
    }
    
    // Insert new user
    const query = `
      INSERT INTO users (username, password, email, avatar, created_at)
      VALUES (?, ?, ?, ?, datetime('now'))
    `;
    
    const defaultAvatar = 'default-avatar.png';
    
    db.run(query, [username, password, email, defaultAvatar], function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      
      const userId = this.lastID;
      
      res.status(201).json({
        user: {
          id: userId,
          username,
          email,
          avatar: defaultAvatar
        },
        token: 'mock-jwt-token-' + userId
      });
    });
  });
});

// Create new post
app.post('/api/posts', (req, res) => {
  const { title, content, category, user_id } = req.body;
  
  const query = `
    INSERT INTO posts (title, content, category, user_id, created_at)
    VALUES (?, ?, ?, ?, datetime('now'))
  `;
  
  db.run(query, [title, content, category, user_id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    res.status(201).json({
      id: this.lastID,
      title,
      content,
      category,
      user_id,
      created_at: new Date().toISOString()
    });
  });
});

// Like/unlike post
app.post('/api/posts/:id/like', (req, res) => {
  const { user_id } = req.body;
  const post_id = req.params.id;
  
  // Check if like exists
  db.get('SELECT id FROM likes WHERE post_id = ? AND user_id = ?', 
    [post_id, user_id], (err, like) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (like) {
      // Unlike: remove like
      db.run('DELETE FROM likes WHERE id = ?', [like.id], (err) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        
        res.json({ liked: false, post_id, user_id });
      });
    } else {
      // Like: add like
      db.run('INSERT INTO likes (post_id, user_id, created_at) VALUES (?, ?, datetime("now"))',
        [post_id, user_id], function(err) {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        
        res.json({ liked: true, post_id, user_id, id: this.lastID });
      });
    }
  });
});

// Get categories with post counts
app.get('/api/categories', (req, res) => {
  const query = `
    SELECT category, COUNT(*) as post_count
    FROM posts
    GROUP BY category
    ORDER BY post_count DESC
  `;
  
  db.all(query, [], (err, categories) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    res.json(categories);
  });
});

// Get user profile
app.get('/api/users/:id', (req, res) => {
  const query = `
    SELECT id, username, email, avatar, created_at
    FROM users
    WHERE id = ?
  `;
  
  db.get(query, [req.params.id], (err, user) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Get user's posts
    const postsQuery = `
      SELECT posts.*, 
      (SELECT COUNT(*) FROM likes WHERE post_id = posts.id) as like_count
      FROM posts
      WHERE user_id = ?
      ORDER BY created_at DESC
    `;
    
    db.all(postsQuery, [req.params.id], (err, posts) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      
      user.posts = posts;
      res.json(user);
    });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Close database connection when server stops
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('Closed the database connection');
    process.exit(0);
  });
});
