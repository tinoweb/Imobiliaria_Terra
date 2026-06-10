import { Link } from 'react-router-dom';
import { Mail, Phone, Share2, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="logo-container mb-6">
              <img src="/logo.png" alt="Imobiliária Terra Logo" style={{ backgroundColor: 'white', padding: '6px', borderRadius: '8px', height: '40px' }} />
              <span className="logo-text" style={{ color: 'white' }}>Imobiliária Terra</span>
            </div>
            <p className="mb-6" style={{ color: '#94a3b8' }}>
              Transformando o seu sonho da casa própria em realidade com atendimento premium e as melhores opções do mercado.
            </p>
            <div className="flex gap-4">
              <a href="#" className="contact-icon" aria-label="Compartilhar" style={{ width: '40px', height: '40px', backgroundColor: 'rgba(255,255,255,0.1)', color: 'white' }}>
                <Share2 size={20} />
              </a>
              <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="contact-icon" aria-label="WhatsApp" style={{ width: '40px', height: '40px', backgroundColor: 'rgba(255,255,255,0.1)', color: 'white' }}>
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer-title">Navegação</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/sobre">Sobre a Imobiliária</Link></li>
              <li><Link to="/contato">Fale Conosco</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">Contato</h3>
            <ul className="footer-links">
              <li className="flex items-center gap-2">
                <Phone size={16} /> (11) 99999-9999
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} /> contato@imobiliariaterra.com.br
              </li>

            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Imobiliária Terra. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
