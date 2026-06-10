import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import LeadForm from '../components/LeadForm';
import { Phone, Mail, Clock, Share2, MessageCircle } from 'lucide-react';

const Sobre = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="animate-fade-in py-20">
      <Helmet>
        <title>Sobre Nós | Imobiliária Terra</title>
        <meta name="description" content="Conheça a Imobiliária Terra. Tradição, confiança e excelência no mercado imobiliário. Construindo relacionamentos duradouros com nossos clientes." />
      </Helmet>

      <div className="container">
        <h1 className="section-title">Sobre a Imobiliária Terra</h1>
        <p className="section-subtitle">Tradição, confiança e excelência no mercado imobiliário. Construindo relacionamentos duradouros com nossos clientes.</p>

        <div className="flex gap-8" style={{ flexWrap: 'wrap' }}>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <h2 className="mb-6" style={{ fontSize: '2rem', fontWeight: 'bold' }}>Nossa História</h2>
            <p className="mb-4 text-secondary" style={{ fontSize: '1.1rem' }}>
              A <strong>Imobiliária Terra</strong> nasceu com o propósito de descomplicar o mercado imobiliário. Entendemos que a compra ou venda de um imóvel não é apenas uma transação financeira, mas a realização de um sonho e um importante passo na vida das pessoas.
            </p>
            <p className="mb-8 text-secondary" style={{ fontSize: '1.1rem' }}>
              Com foco total na geração de valor e captação das melhores oportunidades, não nos limitamos a exibir vitrines de imóveis. Trabalhamos como consultores ativos, buscando o comprador ideal para o seu imóvel e a casa perfeita para a sua família.
            </p>
            
            <div className="mb-8 overflow-hidden shadow-md" style={{ borderRadius: '1rem' }}>
              <img src="/interior_living_room.png" alt="Interior luxuoso e moderno de alto padrão" loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>

            <div className="glass-card mb-8">
              <h3 className="mb-6" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Informações de Funcionamento</h3>

              <div className="contact-info-card">
                <div className="contact-icon"><Clock size={20} /></div>
                <div className="contact-details">
                  <h4>Horário de Funcionamento</h4>
                  <p>Segunda a Sexta: 09:00 às 18:00<br />Sábados: 09:00 às 13:00</p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-icon"><Phone size={20} /></div>
                <div className="contact-details">
                  <h4>Telefones</h4>
                  <p>(11) 99999-9999 (WhatsApp)<br />(11) 3333-3333 (Fixo)</p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-icon"><Mail size={20} /></div>
                <div className="contact-details">
                  <h4>E-mail</h4>
                  <p>contato@imobiliariaterra.com.br</p>
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <a href="#" className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}><Share2 size={18} /> Instagram</a>
                <a href="#" className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}><MessageCircle size={18} /> Facebook</a>
              </div>
            </div>
          </div>

          <div style={{ flex: '1', minWidth: '300px' }}>
            <div className="sticky" style={{ top: '100px' }}>
              <LeadForm title="Quer comprar ou vender? Fale com a gente." />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sobre;
