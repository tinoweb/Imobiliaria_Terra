import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="animate-fade-in py-20 flex" style={{ minHeight: 'calc(100vh - 80px)', alignItems: 'center', justifyContent: 'center' }}>
      <Helmet>
        <title>Página Não Encontrada | Imobiliária Terra</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      
      <div className="container text-center">
        <h1 className="hero-title" style={{ fontSize: '6rem', marginBottom: '1rem' }}>404</h1>
        <h2 className="section-title mb-6">Página Não Encontrada</h2>
        <p className="section-subtitle mb-8">
          Desculpe, o link que você clicou pode estar quebrado ou a página pode ter sido removida.
        </p>
        <Link to="/" className="btn btn-primary">
          <Home size={18} /> Voltar para a Página Inicial
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
