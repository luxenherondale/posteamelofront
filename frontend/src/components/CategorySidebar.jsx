import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCategories } from '../services/api';

const CategorySidebar = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const data = await getCategories();
        setCategories(data);
      } catch (err) {
        console.error('Error fetching categories:', err);
        setError('Error al cargar las categorías');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return (
      <div className="category-filter">
        <h2>📁 Categorías</h2>
        <div className="loading-spinner">Cargando...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="category-filter">
        <h2>📁 Categorías</h2>
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <nav className="category-filter">
      <h2>📁 Categorías</h2>
      
      {categories.map((category) => (
        <Link 
          to={`/category/${category.name || category.category}`} 
          key={category.id || category.name || category.category}
          className="category-item"
        >
          <span>{category.displayName || category.name || category.category}</span>
          <span className="category-count">{category.postCount || category.post_count || 0}</span>
        </Link>
      ))}
    </nav>
  );
};

export default CategorySidebar;
