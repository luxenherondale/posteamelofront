import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// This component ensures that when navigating between routes,
// the page scrolls back to the top automatically
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
