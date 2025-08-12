import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getPosts } from '../services/api';
import PostCard from '../components/PostCard';
import CategorySidebar from '../components/CategorySidebar';

const CategoryPage = () => {
  const { category } = useParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await getPosts(currentPage, 10, category);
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
  }, [category, currentPage]);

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
        <div className="category-header">
          <h1>Categoría: {category}</h1>
          <p>
            Explora todos los posts en la categoría {category}
          </p>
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
                  No hay posts en esta categoría. ¡Sé el primero en crear uno!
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
          <h3>Posts Populares en {category}</h3>
          <div className="trending-list">
            {/* This would be populated with actual trending posts in this category */}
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

export default CategoryPage;
