import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import LeadForm from '../components/LeadForm';
import { MessageCircle, Phone, Mail } from 'lucide-react';

const Contato = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="animate-fade-in py-20" style={{ minHeight: 'calc(100vh - 80px)' }}>
      <Helmet>
        <title>Fale Conosco | Imobiliária Terra</title>
        <meta name="description" content="Entre em contato com a Imobiliária Terra. Estamos prontos para atender você, tirar dúvidas e encontrar o imóvel dos seus sonhos." />
      </Helmet>

      <div className="container">
        <div className="text-center mb-12">
          <h1 className="section-title">Entre em Contato</h1>
          <p className="section-subtitle">Estamos prontos para atender você. Tire suas dúvidas, solicite uma avaliação ou encontre o imóvel dos seus sonhos.</p>
        </div>

        <div className="flex gap-8" style={{ flexWrap: 'wrap-reverse', maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <div className="glass-card" style={{ height: '100%' }}>
              <h2 className="mb-8" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Canais de Atendimento</h2>
              
              <div className="contact-info-card mb-8">
                <div className="contact-icon" style={{ backgroundColor: '#25D366', color: 'white' }}><MessageCircle size={20} /></div>
                <div className="contact-details">
                  <h4>WhatsApp (Atendimento Rápido)</h4>
                  <p className="mb-2">Nossos corretores estão online.</p>
                  <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-green)', fontWeight: 'bold' }}>
                    Chamar no WhatsApp &rarr;
                  </a>
                </div>
              </div>

              <div className="contact-info-card mb-8">
                <div className="contact-icon"><Phone size={20} /></div>
                <div className="contact-details">
                  <h4>Ligação Direta</h4>
                  <p>(11) 99999-9999</p>
                  <p>(11) 3333-3333</p>
                </div>
              </div>

              <div className="contact-info-card mb-8">
                <div className="contact-icon"><Mail size={20} /></div>
                <div className="contact-details">
                  <h4>E-mail</h4>
                  <p>contato@imobiliariaterra.com.br</p>
                </div>
              </div>
              

            </div>
          </div>

          <div style={{ flex: '1', minWidth: '300px' }}>
            <LeadForm title="Envie uma Mensagem" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contato;
