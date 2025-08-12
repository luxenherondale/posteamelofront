# Posteamelo - Social Content Platform

Posteamelo is a React-based social content platform that allows users to register, log in, create posts, like posts, and interact with content. The application uses a Node.js/Express backend with SQLite database integration.

## Features

- User authentication (login, registration)
- Create and view posts
- Like/unlike posts
- Filter posts by category
- Search functionality
- User profiles with post history
- Responsive design for all devices
- Rich set of reusable UI components

## Project Structure

```
posteamelofront/
├── backend/               # Node.js Express backend
│   ├── server.js         # Main server file
│   └── package.json      # Backend dependencies
├── frontend/             # React frontend
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── context/      # React context providers
│   │   ├── pages/        # Page components
│   │   ├── services/     # API services
│   │   └── styles/       # CSS styles
│   └── package.json      # Frontend dependencies
└── taringa_data_optimized.db  # SQLite database
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the backend server:
   ```
   npm start
   ```
   The server will run on http://localhost:3001

### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```
   The application will be available at http://localhost:5173

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Posts
- `GET /api/posts` - Get all posts (with pagination)
- `GET /api/posts/:id` - Get a specific post
- `POST /api/posts` - Create a new post
- `POST /api/posts/:id/like` - Like a post
- `DELETE /api/posts/:id/like` - Unlike a post

### Categories
- `GET /api/categories` - Get all categories with post counts

### Users
- `GET /api/users/:id` - Get user profile
- `GET /api/users/:id/posts` - Get posts by a specific user

## UI Components Library

Posteamelo includes a comprehensive library of reusable UI components designed for consistency, accessibility, and ease of use.

### Basic Components

- **Alert** - Contextual feedback messages for typical user actions
- **Avatar** - User profile images with various sizes and badge support
- **Badge** - Small count and labeling component
- **Button** - Interactive buttons with multiple variants and states
- **Card** - Content containers for posts, articles, and information
- **Chip** - Compact elements representing attributes, options, or filters
- **Skeleton** - Loading state placeholders for content
- **Tag** - Labeling and categorization component
- **Tooltip** - Informative text when users hover over an element

### Form Components

- **FileUpload** - Drag-and-drop file uploading with preview and validation
- **Input** - Text fields with validation and various types
- **Rating** - Star rating input for collecting user feedback
- **Switch** - Toggle between two states

### Navigation Components

- **Breadcrumb** - Shows the current page's location in a navigational hierarchy
- **Dropdown** - Toggleable menu for displaying lists of links or actions
- **Pagination** - Navigate between pages of content
- **Tabs** - Organize and allow navigation between groups of content

### Feedback Components

- **Modal** - Dialogs that require user interaction
- **Progress** - Display progress of tasks with bars or steps
- **Toast** - Brief notifications for user actions

### Data Display Components

- **Accordion** - Vertically stacked sections of content that can be expanded/collapsed
- **Carousel** - Slideshow for cycling through elements
- **Comment** - Display user comments with replies and actions
- **Table** - Responsive tables for displaying structured data
- **Timeline** - Display chronological events or activities

### Usage Example

```jsx
import { Button, Modal, Toast } from './components';

function MyComponent() {
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  
  return (
    <div>
      <Button 
        variant="primary" 
        onClick={() => setShowModal(true)}
      >
        Open Modal
      </Button>
      
      <Modal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)}
        title="Example Modal"
      >
        <p>This is an example of our reusable components.</p>
        <Button onClick={() => {
          setShowModal(false);
          setShowToast(true);
        }}>
          Close and Show Toast
        </Button>
      </Modal>
      
      <Toast 
        show={showToast}
        onClose={() => setShowToast(false)}
        message="Action completed successfully!"
        type="success"
        autoClose={3000}
      />
    </div>
  );
}
```

## Technologies Used

### Backend
- Node.js
- Express
- SQLite3
- CORS

### Frontend
- React
- React Router
- React Query
- CSS Modules
- Axios
- CSS3

## Future Enhancements

- Comments system
- User profile editing
- Image uploads
- Advanced search filters
- Notifications system
- Dark/light theme toggle

## License

This project is for demonstration purposes only.
