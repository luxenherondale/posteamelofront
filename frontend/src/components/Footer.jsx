import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-about">
          <h3>Posteamelo</h3>
          <p>
            Posteamelo es un archivo de los mejores posts de la comunidad. 
            Encuentra tutoriales, guías, humor y contenido legendario sin links rotos.
          </p>
        </div>
        
        <div className="footer-links">
          <h3>Enlaces</h3>
          <nav>
            <ul>
              <li><Link to="/">Inicio</Link></li>
              <li><Link to="/categories">Categorías</Link></li>
              <li><Link to="/popular">Populares</Link></li>
              <li><Link to="/recent">Recientes</Link></li>
            </ul>
          </nav>
        </div>
        
        <div className="footer-categories">
          <h3>Categorías</h3>
          <nav>
            <ul>
              <li><Link to="/category/tecnologia">Tecnología</Link></li>
              <li><Link to="/category/tutoriales">Tutoriales</Link></li>
              <li><Link to="/category/humor">Humor</Link></li>
              <li><Link to="/category/gaming">Gaming</Link></li>
            </ul>
          </nav>
        </div>
        
        <div className="footer-legal">
          <h3>Legal</h3>
          <nav>
            <ul>
              <li><Link to="/terms">Términos de Uso</Link></li>
              <li><Link to="/privacy">Política de Privacidad</Link></li>
              <li><Link to="/cookies">Política de Cookies</Link></li>
            </ul>
          </nav>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {currentYear} Posteamelo. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
