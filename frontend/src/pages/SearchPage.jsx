import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getPosts } from '../services/api';
import PostCard from '../components/PostCard';
import CategorySidebar from '../components/CategorySidebar';

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const searchPosts = async () => {
      try {
        setLoading(true);
        // In a real app, you would have a dedicated search API endpoint
        // For now, we'll just use the getPosts function as a placeholder
        const data = await getPosts(currentPage, 10);
        
        // Filter posts by search query (this would normally be done on the server)
        const filteredPosts = data.posts.filter(post => 
          post.title.toLowerCase().includes(query.toLowerCase()) || 
          post.content.toLowerCase().includes(query.toLowerCase())
        );
        
        setPosts(filteredPosts);
        setTotalPages(Math.ceil(filteredPosts.length / 10));
      } catch (err) {
        console.error('Error searching posts:', err);
        setError('Error al buscar posts');
      } finally {
        setLoading(false);
      }
    };

    if (query) {
      searchPosts();
    } else {
      setPosts([]);
      setLoading(false);
    }
  }, [query, currentPage]);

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
        <div className="search-header">
          <h1>Resultados de búsqueda</h1>
          <p>
            {query ? `Mostrando resultados para: "${query}"` : 'Ingresa un término de búsqueda'}
          </p>
        </div>

        {loading ? (
          <div className="loading-spinner">Buscando posts...</div>
        ) : error ? (
          <div className="error-message">{error}</div>
        ) : (
          <>
            <div className="posts-grid">
              {posts.length > 0 ? (
                posts.map((post) => <PostCard key={post.id} post={post} />)
              ) : (
                <div className="no-posts-message">
                  {query 
                    ? `No se encontraron resultados para "${query}". Intenta con otra búsqueda.` 
                    : 'Ingresa un término de búsqueda para encontrar posts.'}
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
        <div className="search-tips">
          <h3>Consejos de búsqueda</h3>
          <ul>
            <li>Usa palabras clave específicas</li>
            <li>Prueba con diferentes términos si no encuentras lo que buscas</li>
            <li>Busca por categoría usando el panel lateral</li>
          </ul>
        </div>
      </aside>
    </div>
  );
};

export default SearchPage;
