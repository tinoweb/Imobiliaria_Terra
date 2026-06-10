import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle, Phone, Moon, Sun } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    return document.documentElement.classList.contains('dark');
  });
  const location = useLocation();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="header" style={{ boxShadow: isScrolled ? 'var(--shadow-md)' : 'none' }}>
      <div className="container header-container">
        <Link to="/" className="logo-container" onClick={closeMenu}>
          <img src="/logo.png" alt="Imobiliária Terra Logo" />
          <span className="logo-text">Imobiliária Terra</span>
        </Link>

        <button 
          className="mobile-menu-btn" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        <nav className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} onClick={closeMenu}>Home</Link>
          <Link to="/sobre" className={`nav-link ${location.pathname === '/sobre' ? 'active' : ''}`} onClick={closeMenu}>Sobre Nós</Link>
          <Link to="/contato" className={`nav-link ${location.pathname === '/contato' ? 'active' : ''}`} onClick={closeMenu}>Contato</Link>
          
          <div className="flex gap-4 items-center" style={{ marginTop: isMobileMenuOpen ? '1rem' : '0' }}>
            <button 
              onClick={() => setIsDark(!isDark)} 
              className="btn btn-outline"
              style={{ padding: '0.6rem', borderRadius: '50%' }}
              aria-label="Toggle dark mode"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Link to="/contato" className="btn btn-outline" onClick={closeMenu}>
              <Phone size={18} /> Contato
            </Link>
            <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <MessageCircle size={18} /> WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
