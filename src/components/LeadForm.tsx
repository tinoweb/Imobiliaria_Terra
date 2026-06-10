import { useState } from 'react';
import { Send } from 'lucide-react';

const LeadForm = ({ title = "Fale Conosco" }) => {
  const [status, setStatus] = useState('');

  const handleSubmit = () => {
    // A integração com Netlify Forms usa o action padrão do formulário gerado pelo backend do Netlify
    // Aqui estamos apenas dando um pequeno feedback visual caso o JavaScript rode antes do envio natural
    setStatus('enviando');
  };

  return (
    <div className="glass-card">
      <h3 className="section-title mb-6" style={{ fontSize: '1.8rem', textAlign: 'left' }}>{title}</h3>
      <p className="mb-6 text-secondary">Preencha o formulário abaixo e um de nossos corretores entrará em contato com você o mais breve possível.</p>
      
      <form 
        name="contact" 
        method="POST" 
        data-netlify="true" 
        netlify-honeypot="bot-field"
        onSubmit={handleSubmit}
        action="/?success=true"
      >
        <input type="hidden" name="form-name" value="contact" />
        <div style={{ display: 'none' }}>
          <label>Don’t fill this out if you're human: <input name="bot-field" /></label>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="nome">Nome Completo</label>
          <input type="text" id="nome" name="nome" className="form-control" required placeholder="Seu nome" />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">E-mail</label>
          <input type="email" id="email" name="email" className="form-control" required placeholder="seu@email.com" />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="telefone">Telefone / WhatsApp</label>
          <input type="tel" id="telefone" name="telefone" className="form-control" required placeholder="(00) 00000-0000" />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="mensagem">Mensagem</label>
          <textarea id="mensagem" name="mensagem" className="form-control" required placeholder="Como podemos ajudar? Gostaria de comprar ou vender?"></textarea>
        </div>

        <button type="submit" className="btn btn-primary w-full" disabled={status === 'enviando'}>
          <Send size={18} /> {status === 'enviando' ? 'Enviando...' : 'Enviar Mensagem'}
        </button>
      </form>
    </div>
  );
};

export default LeadForm;
