import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getUserProfile } from '../services/api';
import PostCard from '../components/PostCard';

const UserProfilePage = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('posts');

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        setLoading(true);
        const data = await getUserProfile(id);
        setProfile(data);
      } catch (err) {
        console.error('Error fetching user profile:', err);
        setError('Error al cargar el perfil del usuario');
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [id]);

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
        <div className="loading-spinner">Cargando perfil...</div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="container">
        <div className="error-message">
          {error || 'No se encontró el usuario solicitado'}
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="user-profile">
        <div className="profile-header">
          <div className="profile-avatar">
            <img 
              src={profile.avatar || '/default-avatar.png'} 
              alt={profile.username} 
            />
          </div>
          
          <div className="profile-info">
            <h1>{profile.username}</h1>
            <p className="profile-meta">
              <span>Miembro desde: {formatDate(profile.created_at)}</span>
            </p>
          </div>
        </div>
        
        <div className="profile-stats">
          <div className="stat-item">
            <span className="stat-value">{profile.posts?.length || 0}</span>
            <span className="stat-label">Posts</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">0</span>
            <span className="stat-label">Seguidores</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">0</span>
            <span className="stat-label">Siguiendo</span>
          </div>
        </div>
        
        <div className="profile-tabs">
          <button 
            className={`tab-btn ${activeTab === 'posts' ? 'active' : ''}`}
            onClick={() => setActiveTab('posts')}
          >
            Posts
          </button>
          <button 
            className={`tab-btn ${activeTab === 'likes' ? 'active' : ''}`}
            onClick={() => setActiveTab('likes')}
          >
            Me gusta
          </button>
          <button 
            className={`tab-btn ${activeTab === 'comments' ? 'active' : ''}`}
            onClick={() => setActiveTab('comments')}
          >
            Comentarios
          </button>
        </div>
        
        <div className="profile-content">
          {activeTab === 'posts' && (
            <div className="user-posts">
              {profile.posts && profile.posts.length > 0 ? (
                profile.posts.map(post => (
                  <PostCard key={post.id} post={{...post, username: profile.username, avatar: profile.avatar}} />
                ))
              ) : (
                <div className="no-content-message">
                  Este usuario aún no ha publicado ningún post.
                </div>
              )}
            </div>
          )}
          
          {activeTab === 'likes' && (
            <div className="no-content-message">
              No hay posts con me gusta para mostrar.
            </div>
          )}
          
          {activeTab === 'comments' && (
            <div className="no-content-message">
              No hay comentarios para mostrar.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;
