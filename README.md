# Imobiliária Terra - Site Institucional e Captação de Leads

Bem-vindo ao repositório do site da **Imobiliária Terra**. Este projeto foi desenvolvido com foco total em **captação de leads** (clientes potenciais) e **conversão**, oferecendo uma experiência premium, rápida e totalmente otimizada para SEO. O modelo de negócios da imobiliária destaca-se por **não atuar com locação**, oferecendo serviços especializados em compra, venda, assessoria documental e acompanhamento até a entrega das chaves.

## 🚀 Tecnologias Utilizadas

O site foi construído utilizando as ferramentas mais modernas do mercado de desenvolvimento web:

- **React (18+)**: Biblioteca principal de interfaces.
- **Vite**: Bundler super rápido para compilação e execução local.
- **TypeScript**: Para tipagem estática e segurança do código.
- **Vanilla CSS (Aesthetics Premium)**: Estilização pura focada em performance, utilizando técnicas de *Glassmorphism*, transições suaves, modo noturno (Dark Mode) nativo e responsividade avançada.
- **React Router Dom**: Para navegação SPA (Single Page Application) sem recarregamento da página.
- **React Helmet Async**: Gerenciamento dinâmico de tags do cabeçalho (SEO) por página.
- **Lucide React**: Biblioteca de ícones modernos e leves.
- **Netlify Forms**: Integração nativa para captura de formulários sem a necessidade de um backend dedicado.

## ✨ Principais Funcionalidades e Diferenciais

- **Tema Claro/Escuro (Dark Mode)**: O usuário pode alternar facilmente o tema da aplicação através de um switch inteligente localizado no cabeçalho.
- **SEO Dinâmico e Global**: 
  - `robots.txt` e `sitemap.xml` configurados.
  - Tags *Open Graph* (OG) globais prontas para garantir belas prévias visuais no WhatsApp, Facebook e LinkedIn.
  - Títulos e descrições únicas em cada página do site, formatados pelo React Helmet.
- **Acessibilidade (A11y)**: Inclusão de rótulos (`aria-label`) em botões não textuais para leitores de tela e carregamento em "lazy" das imagens principais para garantir boa pontuação no PageSpeed.
- **Tratamento de Rotas Inexistentes (404)**: Uma página "Não Encontrada" customizada que retém os usuários que, por acaso, acessem links quebrados.
- **Layout Responsivo Premium**: Funciona perfeitamente em dispositivos móveis, tablets e telas amplas.

## 📁 Estrutura de Páginas

- `/` (**Home**): Hero section de impacto, descrição clara dos serviços exclusivos da Imobiliária Terra (Compra, Venda e Documentação) e formulário integrado de captação.
- `/sobre` (**Sobre Nós**): Histórico, diferencial da empresa e dados completos de contato online, incluindo horário de funcionamento e redes sociais.
- `/contato` (**Contato**): Formulário direto e chamadas para ação focadas no atendimento rápido via WhatsApp.
- `/*` (**404 Not Found**): Redirecionamento seguro para links quebrados.

## 🛠 Como Executar o Projeto Localmente

1. **Pré-requisitos**: Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.
2. Clone este repositório ou navegue até a pasta do projeto.
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
5. O site estará disponível em `http://localhost:5173`.

## 📦 Como Publicar (Deploy) no Netlify

Como o site foi projetado para rodar perfeitamente no Netlify e fazer uso de sua estrutura de formulários (Netlify Forms), o processo de publicação é muito simples:

1. Suba este código para o seu repositório no GitHub, GitLab ou Bitbucket.
2. Acesse o [Netlify](https://www.netlify.com/), crie um novo site a partir do Git e selecione o seu repositório.
3. Configurações de Build:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
4. Na raiz do projeto, a pasta `public` já conta com o arquivo `_redirects` (`/* /index.html 200`), que é essencial para as rotas do React funcionarem após a publicação na plataforma do Netlify.
5. **Configuração de Email dos Formulários**: Após o deploy, vá no painel de controle do Netlify da sua aplicação, procure pela aba **Forms**. O formulário "contact" será reconhecido automaticamente graças à tag `data-netlify="true"`. A partir daí, basta configurar o "Form Notifications" para enviar os dados captados para o seu email principal (`[EMAIL_ADDRESS]`).

## 📞 Contato da Imobiliária

Atendimento exclusivamente online para melhor comodidade e eficiência:
- **WhatsApp**: (11) 99999-9999
- **E-mail**: contato@imobiliariaterra.com.br
