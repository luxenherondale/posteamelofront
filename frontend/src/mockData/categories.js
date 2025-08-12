export const categories = [
  {
    id: 1,
    name: "react",
    displayName: "React",
    description: "Artículos sobre React, React Hooks, y el ecosistema React",
    postCount: 15
  },
  {
    id: 2,
    name: "nodejs",
    displayName: "Node.js",
    description: "Desarrollo backend con Node.js, Express y más",
    postCount: 12
  },
  {
    id: 3,
    name: "typescript",
    displayName: "TypeScript",
    description: "Aprende a usar TypeScript en tus proyectos JavaScript",
    postCount: 8
  },
  {
    id: 4,
    name: "css",
    displayName: "CSS",
    description: "Técnicas modernas de CSS, Flexbox, Grid, y más",
    postCount: 10
  },
  {
    id: 5,
    name: "backend",
    displayName: "Backend",
    description: "Desarrollo de APIs, bases de datos, y arquitectura backend",
    postCount: 14
  },
  {
    id: 6,
    name: "seguridad",
    displayName: "Seguridad",
    description: "Seguridad web, autenticación, autorización y mejores prácticas",
    postCount: 7
  },
  {
    id: 7,
    name: "devops",
    displayName: "DevOps",
    description: "Docker, CI/CD, despliegue y operaciones",
    postCount: 9
  },
  {
    id: 8,
    name: "testing",
    displayName: "Testing",
    description: "Pruebas unitarias, de integración y end-to-end",
    postCount: 6
  },
  {
    id: 9,
    name: "graphql",
    displayName: "GraphQL",
    description: "Desarrollo de APIs con GraphQL",
    postCount: 5
  }
];

export const getCategoriesList = () => {
  return categories;
};

export default {
  categories,
  getCategoriesList
};
