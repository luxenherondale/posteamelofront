// This file provides mock data based on the structure of the SQLite database
// in ejemplos plantillas/taringa_data_optimized.db

// Mock posts data
export const posts = [
  {
    id: 1,
    title: "Introducción a React Hooks",
    content: "Los React Hooks son una característica introducida en React 16.8 que permite usar estado y otras características de React sin escribir una clase.",
    image_url: "https://via.placeholder.com/800x400?text=React+Hooks",
    user_id: 1,
    category: "react",
    created_at: "2023-07-15T14:30:00",
    likes: 42,
    comments_count: 8
  },
  {
    id: 2,
    title: "Optimización de rendimiento en aplicaciones React",
    content: "El rendimiento es crucial para la experiencia del usuario. En este artículo, veremos técnicas como memoización, virtualización de listas y code-splitting.",
    image_url: "https://via.placeholder.com/800x400?text=React+Performance",
    user_id: 2,
    category: "react",
    created_at: "2023-07-10T09:15:00",
    likes: 38,
    comments_count: 12
  },
  {
    id: 3,
    title: "Introducción a Node.js y Express",
    content: "Node.js es un entorno de ejecución para JavaScript construido con el motor V8 de Chrome. Express es un framework web minimalista y flexible para Node.js.",
    image_url: "https://via.placeholder.com/800x400?text=Node+and+Express",
    user_id: 3,
    category: "nodejs",
    created_at: "2023-07-05T16:45:00",
    likes: 29,
    comments_count: 6
  },
  {
    id: 4,
    title: "Autenticación con JWT en aplicaciones React y Node",
    content: "JSON Web Tokens (JWT) es un estándar abierto para crear tokens de acceso que permiten la propagación de identidad y privilegios.",
    image_url: "https://via.placeholder.com/800x400?text=JWT+Authentication",
    user_id: 4,
    category: "seguridad",
    created_at: "2023-06-28T11:20:00",
    likes: 56,
    comments_count: 15
  },
  {
    id: 5,
    title: "Introducción a TypeScript para desarrolladores JavaScript",
    content: "TypeScript es un superconjunto tipado de JavaScript que compila a JavaScript plano.",
    image_url: "https://via.placeholder.com/800x400?text=TypeScript",
    user_id: 5,
    category: "typescript",
    created_at: "2023-06-20T13:10:00",
    likes: 47,
    comments_count: 9
  }
];

// Mock categories data - matching the structure from the SQLite database
export const categories = [
  {
    id: 1,
    name: "react",
    display_name: "React",
    description: "Artículos sobre React, React Hooks, y el ecosistema React",
    post_count: 15
  },
  {
    id: 2,
    name: "nodejs",
    display_name: "Node.js",
    description: "Desarrollo backend con Node.js, Express y más",
    post_count: 12
  },
  {
    id: 3,
    name: "typescript",
    display_name: "TypeScript",
    description: "Aprende a usar TypeScript en tus proyectos JavaScript",
    post_count: 8
  },
  {
    id: 4,
    name: "css",
    display_name: "CSS",
    description: "Técnicas modernas de CSS, Flexbox, Grid, y más",
    post_count: 10
  },
  {
    id: 5,
    name: "backend",
    display_name: "Backend",
    description: "Desarrollo de APIs, bases de datos, y arquitectura backend",
    post_count: 14
  },
  {
    id: 6,
    name: "seguridad",
    display_name: "Seguridad",
    description: "Seguridad web, autenticación, autorización y mejores prácticas",
    post_count: 7
  }
];

// Mock users data
export const users = [
  {
    id: 1,
    username: "mariaperez",
    name: "María Pérez",
    email: "maria@example.com",
    avatar_url: "https://randomuser.me/api/portraits/women/68.jpg",
    bio: "Desarrolladora frontend especializada en React",
    created_at: "2022-03-15T10:30:00",
    posts_count: 12,
    followers_count: 245,
    following_count: 87
  },
  {
    id: 2,
    username: "carlosgomez",
    name: "Carlos Gómez",
    email: "carlos@example.com",
    avatar_url: "https://randomuser.me/api/portraits/men/45.jpg",
    bio: "Desarrollador fullstack con experiencia en React y Node.js",
    created_at: "2022-04-22T14:15:00",
    posts_count: 8,
    followers_count: 178,
    following_count: 92
  },
  {
    id: 3,
    username: "anarodriguez",
    name: "Ana Rodríguez",
    email: "ana@example.com",
    avatar_url: "https://randomuser.me/api/portraits/women/33.jpg",
    bio: "Ingeniera de software especializada en arquitecturas backend",
    created_at: "2022-02-10T09:45:00",
    posts_count: 15,
    followers_count: 312,
    following_count: 104
  }
];

// Helper functions to simulate database queries
export const getPostsPaginated = (page = 1, limit = 10, category = '') => {
  let filteredPosts = posts;
  
  // Filter by category if provided
  if (category) {
    filteredPosts = filteredPosts.filter(post => post.category === category);
  }
  
  // Calculate pagination
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);
  
  return {
    posts: paginatedPosts,
    totalPosts: filteredPosts.length,
    currentPage: page,
    totalPages: Math.ceil(filteredPosts.length / limit)
  };
};

export const getPostById = (id) => {
  const postId = parseInt(id);
  return posts.find(post => post.id === postId);
};

export const getCategoriesList = () => {
  return categories;
};

export const getUserById = (id) => {
  const userId = parseInt(id);
  return users.find(user => user.id === userId);
};

export const getUserByUsername = (username) => {
  return users.find(user => user.username === username);
};

// Mock login function
export const mockLogin = (username, password) => {
  // For demo purposes, any password works
  const user = users.find(user => user.username === username);
  
  if (user) {
    return {
      user,
      token: "mock-jwt-token-" + Math.random().toString(36).substring(2)
    };
  }
  
  throw new Error("Invalid credentials");
};

export default {
  posts,
  categories,
  users,
  getPostsPaginated,
  getPostById,
  getCategoriesList,
  getUserById,
  getUserByUsername,
  mockLogin
};
