import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { useRecipes } from "../context/RecipesContext";
import { useFavs } from "../context/FavoritesContext";
import "./Navbar.css";
import Help from './Help';

export default function Navbar() {
  const location = useLocation();
  const { categories } = useRecipes();
  const { favs, getUserInfo } = useFavs();
  const firstCategory = categories && categories.length > 0 ? categories[0] : "";
  const userInfo = getUserInfo();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Load Google Translate widget ONCE, visible
  useEffect(() => {
    if (!window.googleTranslateElementInit) {
      window.googleTranslateElementInit = function() {
        new window.google.translate.TranslateElement({
          pageLanguage: 'en',
          includedLanguages: 'en,ta,hi,es,fr,de,it,pt,ru,ja,ko,zh,ar,tr,pl,nl,sv,da,no,fi,cs,hu,ro,bg,hr,sk,sl,et,lv,lt,mt,cy,ga,is,eu,ca,gl,af,sq,az,be,bs,cs,da,de,el,es,et,fa,fi,fr,he,hi,hr,hu,hy,id,is,it,ja,ka,kk,km,ko,ky,lo,lt,lv,mk,ms,my,ne,no,pl,pt,ro,ru,si,sk,sl,sq,sr,sv,sw,ta,th,tr,uk,uz,vi,zh',
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE
        }, 'google_translate_element');
      };
      const gtScript = document.createElement('script');
      gtScript.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      gtScript.async = true;
      gtScript.onerror = () => {
        console.error('Google Translate script failed to load.');
      };
      document.body.appendChild(gtScript);
    }
  }, []);

  // Add/remove class to body when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add('mobile-menu-open');
    } else {
      document.body.classList.remove('mobile-menu-open');
    }
    
    // Cleanup on unmount
    return () => {
      document.body.classList.remove('mobile-menu-open');
    };
  }, [isMobileMenuOpen]);

  return (
    <header className="nav">
      <Link to="/home" className="brand shimmer">
        <i className="fas fa-utensils me-2" />
        Recipe Radar
      </Link>

      {/* Mobile menu button */}
      <button 
        className="mobile-menu-btn"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle mobile menu"
      >
        <span className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}>
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>

      <div className={`nav-right ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        {/* Nav Links with Icons */}
        <nav className="nav-links">
          <Link 
            to="/home" 
            className={location.pathname === "/home" ? "active" : ""}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <i className="fas fa-house-chimney me-1" /> Home
          </Link>
          <Link 
            to="/favorites" 
            className={location.pathname === "/favorites" ? "active" : ""} 
            style={{ position: 'relative' }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <i className="fas fa-heart me-1" /> Favorites
            {favs.length > 0 && (
              <span style={{
                position: 'absolute',
                top: '-6px',
                right: '-12px',
                background: '#ff7043',
                color: '#fff',
                borderRadius: '50%',
                padding: '2px 7px',
                fontSize: '0.8em',
                fontWeight: 700,
                boxShadow: '0 2px 8px rgba(255,112,67,0.15)'
              }}>{favs.length}</span>
            )}
          </Link>
          <Link 
            to="/help" 
            className={location.pathname === "/help" ? "active" : ""}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <i className="fas fa-circle-question me-1" /> Help
          </Link>
          <Link 
            to="/profile" 
            className={location.pathname === "/profile" ? "active" : ""}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <i className="fas fa-user me-1" /> Profile
          </Link>
        </nav>

        {/* Country and Category Icons */}
        <div className="icon-buttons">
          <Link to="/area" title="World recipes" className="icon-btn" onClick={() => setIsMobileMenuOpen(false)}>
            <i className="fas fa-earth-asia" />
          </Link>
          <Link to="/category/all" title="Category recipes" className="icon-btn" onClick={() => setIsMobileMenuOpen(false)}>
            <i className="fas fa-bowl-food" />
          </Link>
        </div>

        {/* Google Translate Widget (official, visible) */}
        <div id="google_translate_element" className="translate-widget"></div>
      </div>
    </header>
  );
}
