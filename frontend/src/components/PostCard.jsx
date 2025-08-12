import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { likePost } from '../services/api';

const PostCard = ({ post }) => {
  const { user } = useContext(AuthContext);
  const [likes, setLikes] = useState(post.like_count || 0);
  const [isLiked, setIsLiked] = useState(false); // In a real app, check if user already liked
  const [isLoading, setIsLoading] = useState(false);

  const handleLike = async () => {
    if (!user) return; // Require authentication
    
    try {
      setIsLoading(true);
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
    } finally {
      setIsLoading(false);
    }
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Truncate content for preview
  const truncateContent = (content, maxLength = 150) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  return (
    <article className="post-card">
      <div className="post-category">
        <Link to={`/category/${post.category}`}>
          {post.category}
        </Link>
      </div>
      
      <Link to={`/post/${post.id}`} className="post-title">
        <h2>{post.title}</h2>
      </Link>
      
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
      
      <div className="post-content-preview">
        <p>{truncateContent(post.content)}</p>
      </div>
      
      <div className="post-actions">
        <button 
          className={`like-button ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
          disabled={isLoading || !user}
        >
          <span className="like-icon">❤</span>
          <span className="like-count">{likes}</span>
        </button>
        
        <Link to={`/post/${post.id}`} className="comments-link">
          Ver comentarios
        </Link>
      </div>
    </article>
  );
};

export default PostCard;
