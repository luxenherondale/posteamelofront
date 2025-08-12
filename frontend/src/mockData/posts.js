export const posts = [
  {
    id: 1,
    title: "Introducción a React Hooks",
    content: "Los React Hooks son una característica introducida en React 16.8 que permite usar estado y otras características de React sin escribir una clase. En este post, exploraremos los hooks básicos como useState, useEffect y useContext.",
    image: "https://via.placeholder.com/800x400?text=React+Hooks",
    author: {
      id: 1,
      username: "mariaperez",
      name: "María Pérez",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    category: "react",
    date: "2023-07-15T14:30:00",
    likes: 42,
    comments: 8
  },
  {
    id: 2,
    title: "Optimización de rendimiento en aplicaciones React",
    content: "El rendimiento es crucial para la experiencia del usuario. En este artículo, veremos técnicas como memoización, virtualización de listas y code-splitting para mejorar el rendimiento de nuestras aplicaciones React.",
    image: "https://via.placeholder.com/800x400?text=React+Performance",
    author: {
      id: 2,
      username: "carlosgomez",
      name: "Carlos Gómez",
      avatar: "https://randomuser.me/api/portraits/men/45.jpg"
    },
    category: "react",
    date: "2023-07-10T09:15:00",
    likes: 38,
    comments: 12
  },
  {
    id: 3,
    title: "Introducción a Node.js y Express",
    content: "Node.js es un entorno de ejecución para JavaScript construido con el motor V8 de Chrome. Express es un framework web minimalista y flexible para Node.js. Juntos, forman una poderosa combinación para construir aplicaciones web y APIs.",
    image: "https://via.placeholder.com/800x400?text=Node+and+Express",
    author: {
      id: 3,
      username: "anarodriguez",
      name: "Ana Rodríguez",
      avatar: "https://randomuser.me/api/portraits/women/33.jpg"
    },
    category: "nodejs",
    date: "2023-07-05T16:45:00",
    likes: 29,
    comments: 6
  },
  {
    id: 4,
    title: "Autenticación con JWT en aplicaciones React y Node",
    content: "JSON Web Tokens (JWT) es un estándar abierto para crear tokens de acceso que permiten la propagación de identidad y privilegios. En este tutorial, implementaremos un sistema de autenticación completo usando JWT con React en el frontend y Node.js en el backend.",
    image: "https://via.placeholder.com/800x400?text=JWT+Authentication",
    author: {
      id: 4,
      username: "robertomartin",
      name: "Roberto Martín",
      avatar: "https://randomuser.me/api/portraits/men/22.jpg"
    },
    category: "seguridad",
    date: "2023-06-28T11:20:00",
    likes: 56,
    comments: 15
  },
  {
    id: 5,
    title: "Introducción a TypeScript para desarrolladores JavaScript",
    content: "TypeScript es un superconjunto tipado de JavaScript que compila a JavaScript plano. En este artículo, veremos las ventajas de usar TypeScript y cómo empezar a usarlo en tus proyectos existentes de JavaScript.",
    image: "https://via.placeholder.com/800x400?text=TypeScript",
    author: {
      id: 5,
      username: "laurasanchez",
      name: "Laura Sánchez",
      avatar: "https://randomuser.me/api/portraits/women/56.jpg"
    },
    category: "typescript",
    date: "2023-06-20T13:10:00",
    likes: 47,
    comments: 9
  },
  {
    id: 6,
    title: "Diseño de APIs RESTful con buenas prácticas",
    content: "Diseñar una API RESTful de calidad requiere seguir ciertas convenciones y buenas prácticas. En este post, exploraremos los principios de REST y cómo aplicarlos para crear APIs intuitivas, eficientes y fáciles de mantener.",
    image: "https://via.placeholder.com/800x400?text=RESTful+APIs",
    author: {
      id: 2,
      username: "carlosgomez",
      name: "Carlos Gómez",
      avatar: "https://randomuser.me/api/portraits/men/45.jpg"
    },
    category: "backend",
    date: "2023-06-15T10:30:00",
    likes: 33,
    comments: 7
  },
  {
    id: 7,
    title: "CSS Grid vs Flexbox: Cuándo usar cada uno",
    content: "CSS Grid y Flexbox son dos sistemas de layout poderosos en CSS moderno. Cada uno tiene sus fortalezas y casos de uso ideales. En este artículo, compararemos ambos y veremos cuándo es mejor usar uno u otro.",
    image: "https://via.placeholder.com/800x400?text=CSS+Grid+vs+Flexbox",
    author: {
      id: 6,
      username: "sofialopez",
      name: "Sofía López",
      avatar: "https://randomuser.me/api/portraits/women/89.jpg"
    },
    category: "css",
    date: "2023-06-08T15:45:00",
    likes: 51,
    comments: 13
  },
  {
    id: 8,
    title: "Introducción a Docker para desarrolladores web",
    content: "Docker es una plataforma que permite desarrollar, enviar y ejecutar aplicaciones en contenedores. En este tutorial, aprenderemos los conceptos básicos de Docker y cómo usarlo para mejorar nuestro flujo de trabajo de desarrollo web.",
    image: "https://via.placeholder.com/800x400?text=Docker",
    author: {
      id: 7,
      username: "davidjimenez",
      name: "David Jiménez",
      avatar: "https://randomuser.me/api/portraits/men/34.jpg"
    },
    category: "devops",
    date: "2023-06-01T09:20:00",
    likes: 39,
    comments: 8
  },
  {
    id: 9,
    title: "Pruebas unitarias en React con Jest y React Testing Library",
    content: "Las pruebas unitarias son esenciales para mantener la calidad del código. En este artículo, veremos cómo configurar y escribir pruebas para componentes React usando Jest y React Testing Library.",
    image: "https://via.placeholder.com/800x400?text=React+Testing",
    author: {
      id: 1,
      username: "mariaperez",
      name: "María Pérez",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    category: "testing",
    date: "2023-05-25T14:15:00",
    likes: 27,
    comments: 5
  },
  {
    id: 10,
    title: "Introducción a GraphQL para APIs modernas",
    content: "GraphQL es un lenguaje de consulta para APIs y un tiempo de ejecución para ejecutar esas consultas con los datos existentes. En este post, exploraremos las ventajas de GraphQL sobre REST y cómo implementarlo en nuestras aplicaciones.",
    image: "https://via.placeholder.com/800x400?text=GraphQL",
    author: {
      id: 3,
      username: "anarodriguez",
      name: "Ana Rodríguez",
      avatar: "https://randomuser.me/api/portraits/women/33.jpg"
    },
    category: "graphql",
    date: "2023-05-18T11:30:00",
    likes: 45,
    comments: 11
  }
];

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

export default {
  posts,
  getPostsPaginated,
  getPostById
};
