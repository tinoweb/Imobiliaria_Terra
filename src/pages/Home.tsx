import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import LeadForm from '../components/LeadForm';
import { Home as HomeIcon, Key, TrendingUp, FileText } from 'lucide-react';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="animate-fade-in">
      <Helmet>
        <title>Imobiliária Terra | Especialistas em Compra, Venda e Assessoria</title>
        <meta name="description" content="Encontre o lugar ideal para construir sua história. Especialistas em compra, venda e assessoria completa em documentação imobiliária." />
      </Helmet>
      
      <section className="hero">
        <div className="container hero-container">
          <div>
            <h1 className="hero-title">Encontre o lugar ideal para construir sua história.</h1>
            <p className="hero-subtitle">
              A Imobiliária Terra conecta você às melhores oportunidades do mercado. Seja para investir ou para morar, nós temos a chave para o seu futuro.
            </p>
            
            <div className="flex gap-4 mb-8">
              <div className="flex items-center gap-2">
                <div className="contact-icon" style={{ width: '32px', height: '32px' }}>
                  <HomeIcon size={16} />
                </div>
                <span style={{ fontWeight: 600 }}>Imóveis Exclusivos</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="contact-icon" style={{ width: '32px', height: '32px' }}>
                  <TrendingUp size={16} />
                </div>
                <span style={{ fontWeight: 600 }}>Melhor Avaliação</span>
              </div>
            </div>
            
            <a href="#captar" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Falar com um Especialista
            </a>
          </div>
          
          <div id="captar">
            <LeadForm title="Encontre seu imóvel conosco" />
          </div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: 'var(--surface-color)' }}>
        <div className="container">
          <h2 className="section-title">Nossos Serviços Especializados</h2>
          <p className="section-subtitle" style={{ fontSize: '1.15rem' }}>
            Atenção: <strong>Não trabalhamos com locação</strong>. Nosso foco é exclusivo na compra, venda e em toda a assessoria burocrática para garantir sua tranquilidade.
          </p>
          
          <div className="flex gap-8 justify-center" style={{ flexWrap: 'wrap' }}>
            <div className="glass-card text-center" style={{ flex: '1', minWidth: '280px', maxWidth: '350px' }}>
              <div className="contact-icon mb-4" style={{ margin: '0 auto' }}>
                <TrendingUp size={24} />
              </div>
              <h3 className="mb-2" style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Compra e Venda</h3>
              <p className="text-secondary">Encontramos o comprador ideal para o seu imóvel e buscamos as melhores opções do mercado para você investir ou morar.</p>
            </div>
            
            <div className="glass-card text-center" style={{ flex: '1', minWidth: '280px', maxWidth: '350px' }}>
              <div className="contact-icon mb-4" style={{ margin: '0 auto' }}>
                <FileText size={24} />
              </div>
              <h3 className="mb-2" style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Assessoria Documental</h3>
              <p className="text-secondary">Resolvemos toda a parte legal, contratos e burocracia de cartórios para garantir uma transação 100% segura e sem dores de cabeça.</p>
            </div>
            
            <div className="glass-card text-center" style={{ flex: '1', minWidth: '280px', maxWidth: '350px' }}>
              <div className="contact-icon mb-4" style={{ margin: '0 auto' }}>
                <Key size={24} />
              </div>
              <h3 className="mb-2" style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Acompanhamento Completo</h3>
              <p className="text-secondary">Estaremos ao seu lado do início ao fim, até que toda a documentação esteja aprovada e o seu imóvel esteja pronto para morar.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
