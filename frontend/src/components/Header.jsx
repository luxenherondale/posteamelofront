import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Header = () => {
  const { user, logout, isAuthenticated } = useContext(AuthContext);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };

  return (
    <header>
      <div className="header-content">
        <Link to="/" className="logo">
          <div className="logo-icon">P!</div>
          <span>Posteamelo</span>
        </Link>
        
        <form className="search-bar" onSubmit={handleSearch}>
          <label htmlFor="search">Buscar</label>
          <input
            type="text"
            id="search"
            placeholder="Buscar posts, tutoriales, usuarios..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="search-btn">Buscar</button>
        </form>
        
        <div className="nav-actions">
          <Link to="/components" className="btn btn-outline components-link">
            UI Components
          </Link>
          
          {isAuthenticated ? (
            <>
              <Link to="/create-post" className="btn btn-primary">
                Crear Post
              </Link>
              <div className="user-menu">
                <Link to={`/user/${user.id}`} className="user-avatar">
                  <img 
                    src={user.avatar || '/default-avatar.png'} 
                    alt={user.username} 
                  />
                  <span>{user.username}</span>
                </Link>
                <button onClick={logout} className="btn btn-outline">
                  Cerrar Sesión
                </button>
              </div>
            </>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-outline">
                Iniciar Sesión
              </Link>
              <Link to="/register" className="btn btn-primary">
                Registrarse
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
