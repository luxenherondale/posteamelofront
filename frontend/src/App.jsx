import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './context/AuthContext';
import { AlertProvider } from './context/AlertContext';
import { ToastProvider } from './context/ToastContext';
import ErrorBoundary from './components/ErrorBoundary';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Pages
import HomePage from './pages/HomePage';
import PostPage from './pages/PostPage';
import CategoryPage from './pages/CategoryPage';
import SearchPage from './pages/SearchPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CreatePostPage from './pages/CreatePostPage';
import UserProfilePage from './pages/UserProfilePage';
import NotFoundPage from './pages/NotFoundPage';
import ComponentsDemo from './pages/ComponentsDemo';

// Styles
import './styles/main.css';
import './styles/alert.css';
import './styles/modal.css';
import './styles/button.css';
import './styles/forms.css';
import './styles/tabs.css';
import './styles/badge.css';
import './styles/avatar.css';
import './styles/tooltip.css';
import './styles/dropdown.css';
import './styles/toast.css';
import './styles/skeleton.css';
import './styles/tag.css';
import './styles/accordion.css';
import './styles/progress.css';
import './styles/breadcrumb.css';
import './styles/comment.css';
import './styles/carousel.css';
import './styles/fileupload.css';
import './styles/table.css';
import './styles/rating.css';
import './styles/switch.css';
import './styles/pagination.css';
import './styles/timeline.css';
import './styles/chip.css';
import './styles/header.css';
import './styles/components-demo.css';
import './App.css';

// Create a client for React Query
const queryClient = new QueryClient();

function App() {
  return (
    <ErrorBoundary showDetails={process.env.NODE_ENV === 'development'}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <ToastProvider>
            <AlertProvider>
              <Router>
                <ScrollToTop />
                <div className="app-container">
                  <Header />
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/post/:id" element={<PostPage />} />
                    <Route path="/category/:category" element={<CategoryPage />} />
                    <Route path="/search" element={<SearchPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/create-post" element={<CreatePostPage />} />
                    <Route path="/user/:id" element={<UserProfilePage />} />
                    <Route path="/components" element={<ComponentsDemo />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                  <Footer />
                </div>
              </Router>
            </AlertProvider>
          </ToastProvider>
        </AuthProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
