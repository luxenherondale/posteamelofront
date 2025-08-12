import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPost, likePost } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import CategorySidebar from '../components/CategorySidebar';

const PostPage = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        const data = await getPost(id);
        setPost(data);
        setLikes(data.like_count || 0);
        // In a real app, check if user already liked this post
      } catch (err) {
        console.error('Error fetching post:', err);
        setError('Error al cargar el post');
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleLike = async () => {
    if (!user) return; // Require authentication
    
    try {
      const response = await likePost(post.id, user.id);
      
      if (response.liked) {
        setLikes(prev => prev + 1);
        setIsLiked(true);
      } else {
        setLikes(prev => prev - 1);
        setIsLiked(false);
      }
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading-spinner">Cargando post...</div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="container">
        <div className="error-message">
          {error || 'No se encontró el post solicitado'}
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <aside className="sidebar">
        <CategorySidebar />
      </aside>

      <main className="main-content">
        <article className="post-full">
          <div className="post-header">
            <div className="post-category">
              <Link to={`/category/${post.category}`}>
                {post.category}
              </Link>
            </div>
            
            <h1 className="post-title">{post.title}</h1>
            
            <div className="post-meta">
              <Link to={`/user/${post.user_id}`} className="post-author">
                <img 
                  src={post.avatar || '/default-avatar.png'} 
                  alt={post.username} 
                  className="author-avatar"
                />
                <span>{post.username}</span>
              </Link>
              <span className="post-date">{formatDate(post.created_at)}</span>
            </div>
          </div>
          
          <div className="post-content">
            {/* In a real app, you might want to use a markdown renderer here */}
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>
          
          <div className="post-actions">
            <button 
              className={`like-button ${isLiked ? 'liked' : ''}`}
              onClick={handleLike}
              disabled={!user}
            >
              <span className="like-icon">❤</span>
              <span className="like-count">{likes}</span>
            </button>
            
            <div className="share-buttons">
              <button className="share-btn facebook">
                Facebook
              </button>
              <button className="share-btn twitter">
                Twitter
              </button>
              <button className="share-btn whatsapp">
                WhatsApp
              </button>
            </div>
          </div>
          
          <div className="post-tags">
            <h3>Etiquetas:</h3>
            <div className="tags-list">
              {/* In a real app, these would come from the post data */}
              <Link to="/tag/tutorial" className="tag">tutorial</Link>
              <Link to="/tag/tecnologia" className="tag">tecnología</Link>
              <Link to="/tag/programacion" className="tag">programación</Link>
            </div>
          </div>
          
          <div className="comments-section">
            <h3>Comentarios</h3>
            
            {user ? (
              <div className="comment-form">
                <textarea 
                  placeholder="Escribe tu comentario..." 
                  rows="4"
                ></textarea>
                <button className="btn btn-primary">Comentar</button>
              </div>
            ) : (
              <div className="login-prompt">
                <p>Inicia sesión para comentar</p>
                <Link to="/login" className="btn btn-primary">
                  Iniciar Sesión
                </Link>
              </div>
            )}
            
            <div className="comments-list">
              <div className="no-comments-message">
                No hay comentarios aún. ¡Sé el primero en comentar!
              </div>
            </div>
          </div>
        </article>
      </main>

      <aside className="right-sidebar">
        <div className="related-posts">
          <h3>Posts Relacionados</h3>
          <div className="related-list">
            {/* This would be populated with actual related posts */}
            <div className="related-item">
              <a href="/post/1">Cómo optimizar tu PC para gaming</a>
            </div>
            <div className="related-item">
              <a href="/post/2">Los mejores memes de programación</a>
            </div>
            <div className="related-item">
              <a href="/post/3">Tutorial: Instala Linux en 5 minutos</a>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default PostPage;
