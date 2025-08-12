import { useState, useEffect } from 'react';
import { getPosts } from '../services/api';
import PostCard from '../components/PostCard';
import CategorySidebar from '../components/CategorySidebar';

const HomePage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [activeFilter, setActiveFilter] = useState('recientes');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await getPosts(currentPage, 10);
        setPosts(data.posts);
        setTotalPages(data.totalPages);
      } catch (err) {
        console.error('Error fetching posts:', err);
        setError('Error al cargar los posts');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [currentPage, activeFilter]);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setCurrentPage(1);
    // In a real app, you would modify the API call based on the filter
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <div className="container">
      <aside className="sidebar">
        <CategorySidebar />
      </aside>

      <main className="main-content">
        <section className="intro-section">
          <h1>Posteamelo - Los Mejores Posts</h1>
          <p>
            Bienvenido a Posteamelo, el archivo definitivo de los mejores posts de la comunidad.
            Encuentra tutoriales, guías, humor y contenido legendario sin links rotos.
          </p>
        </section>

        <div className="filter-tabs">
          <button
            className={`filter-tab ${activeFilter === 'recientes' ? 'active' : ''}`}
            onClick={() => handleFilterChange('recientes')}
          >
            Recientes
          </button>
          <button
            className={`filter-tab ${activeFilter === 'populares' ? 'active' : ''}`}
            onClick={() => handleFilterChange('populares')}
          >
            Populares
          </button>
          <button
            className={`filter-tab ${activeFilter === 'destacados' ? 'active' : ''}`}
            onClick={() => handleFilterChange('destacados')}
          >
            Destacados
          </button>
        </div>

        {loading ? (
          <div className="loading-spinner">Cargando posts...</div>
        ) : error ? (
          <div className="error-message">{error}</div>
        ) : (
          <>
            <div className="posts-grid">
              {posts.length > 0 ? (
                posts.map((post) => <PostCard key={post.id} post={post} />)
              ) : (
                <div className="no-posts-message">
                  No se encontraron posts. ¡Sé el primero en crear uno!
                </div>
              )}
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <button
                  className="pagination-btn"
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  Anterior
                </button>
                
                <div className="pagination-pages">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      className={`pagination-page ${currentPage === page ? 'active' : ''}`}
                      onClick={() => handlePageChange(page)}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                
                <button
                  className="pagination-btn"
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  Siguiente
                </button>
              </div>
            )}
          </>
        )}
      </main>

      <aside className="right-sidebar">
        <div className="trending-posts">
          <h3>Posts Populares</h3>
          <div className="trending-list">
            {/* This would be populated with actual trending posts */}
            <div className="trending-item">
              <span className="trending-number">1</span>
              <a href="/post/1">Cómo optimizar tu PC para gaming</a>
            </div>
            <div className="trending-item">
              <span className="trending-number">2</span>
              <a href="/post/2">Los mejores memes de programación</a>
            </div>
            <div className="trending-item">
              <span className="trending-number">3</span>
              <a href="/post/3">Tutorial: Instala Linux en 5 minutos</a>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default HomePage;
