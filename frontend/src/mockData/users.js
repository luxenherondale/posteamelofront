export const users = [
  {
    id: 1,
    username: "mariaperez",
    name: "María Pérez",
    email: "maria@example.com",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    bio: "Desarrolladora frontend especializada en React y ecosistemas modernos de JavaScript.",
    joinDate: "2022-03-15T10:30:00",
    postsCount: 12,
    followersCount: 245,
    followingCount: 87
  },
  {
    id: 2,
    username: "carlosgomez",
    name: "Carlos Gómez",
    email: "carlos@example.com",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    bio: "Desarrollador fullstack con experiencia en React, Node.js y bases de datos NoSQL.",
    joinDate: "2022-04-22T14:15:00",
    postsCount: 8,
    followersCount: 178,
    followingCount: 92
  },
  {
    id: 3,
    username: "anarodriguez",
    name: "Ana Rodríguez",
    email: "ana@example.com",
    avatar: "https://randomuser.me/api/portraits/women/33.jpg",
    bio: "Ingeniera de software especializada en arquitecturas backend y APIs RESTful.",
    joinDate: "2022-02-10T09:45:00",
    postsCount: 15,
    followersCount: 312,
    followingCount: 104
  },
  {
    id: 4,
    username: "robertomartin",
    name: "Roberto Martín",
    email: "roberto@example.com",
    avatar: "https://randomuser.me/api/portraits/men/22.jpg",
    bio: "Especialista en seguridad web y autenticación. Apasionado por las buenas prácticas de desarrollo.",
    joinDate: "2022-05-18T16:30:00",
    postsCount: 6,
    followersCount: 156,
    followingCount: 73
  },
  {
    id: 5,
    username: "laurasanchez",
    name: "Laura Sánchez",
    email: "laura@example.com",
    avatar: "https://randomuser.me/api/portraits/women/56.jpg",
    bio: "Desarrolladora TypeScript y entusiasta de las arquitecturas limpias y el código mantenible.",
    joinDate: "2022-01-25T11:20:00",
    postsCount: 10,
    followersCount: 203,
    followingCount: 91
  },
  {
    id: 6,
    username: "sofialopez",
    name: "Sofía López",
    email: "sofia@example.com",
    avatar: "https://randomuser.me/api/portraits/women/89.jpg",
    bio: "Diseñadora UX/UI y desarrolladora frontend con enfoque en accesibilidad y experiencia de usuario.",
    joinDate: "2022-06-12T13:40:00",
    postsCount: 7,
    followersCount: 189,
    followingCount: 65
  },
  {
    id: 7,
    username: "davidjimenez",
    name: "David Jiménez",
    email: "david@example.com",
    avatar: "https://randomuser.me/api/portraits/men/34.jpg",
    bio: "DevOps engineer con experiencia en Docker, Kubernetes y CI/CD pipelines.",
    joinDate: "2022-04-05T15:10:00",
    postsCount: 9,
    followersCount: 167,
    followingCount: 82
  }
];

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
  users,
  getUserById,
  getUserByUsername,
  mockLogin
};
