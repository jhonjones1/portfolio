# 🚀 Portfólio Dev Full Stack

Um portfólio moderno, responsivo e interativo criado com HTML5, CSS3 e JavaScript vanilla.

## 📋 Características

- ✅ **Design Responsivo** - Funciona perfeitamente em desktop, tablet e mobile
- ✅ **Animações Suaves** - Transições e efeitos visuais elegantes
- ✅ **Performance Otimizada** - Carregamento rápido e código eficiente
- ✅ **SEO Friendly** - Meta tags e estrutura semântica apropriadas
- ✅ **Modo Escuro** - Interface escura por padrão com suporte a preferência do sistema
- ✅ **Acessibilidade** - WCAG 2.1 compliance
- ✅ **Menu Mobile** - Hamburger menu responsivo
- ✅ **Scroll Suave** - Navegação fluida entre seções

## 📁 Estrutura de Pastas

```
portfolio/
├── index.html                 # Página principal
├── about/                     # Página de sobre/experiência
│   └── index.html
├── contact.html               # Página de contato
├── README.md                  # Este arquivo
├── css/
│   ├── style.css             # Estilos principais
│   └── responsive.css        # Media queries e responsividade
├── js/
│   ├── main.js               # Lógica principal
│   └── animations.js         # Animações e efeitos
├── assets/
│   └── images/              # Pasta para imagens
└── projects/
    └── (futuros projetos)
```

## 🎨 Cores e Temas

### Tema Escuro (Padrão)
- Background: `#0a0a0f`
- Surface: `#1c1c28`
- Accent: `#6c63ff`
- Text: `#f0f0fa`

### Tema Claro
- Background: `#f5f5f8`
- Surface: `#ffffff`
- Accent: `#6c63ff` (mantido)
- Text: `#0a0a0f`

## 🚀 Como Usar

### 1. Clone ou baixe o projeto
```bash
git clone https://github.com/seu-usuario/portfolio.git
cd portfolio
```

### 2. Abra no navegador
Simplesmente abra o arquivo `index.html` em seu navegador preferido.

### 3. Personalize

#### Editar Informações Pessoais
- Atualize nome e descrição em `index.html`
- Modifique dados de contato em `contact.html`
- Adicione sua experiência em `about/index.html`

#### Adicionar Projetos
Edite o array `projects` em `js/main.js`:

```javascript
const projects = [
    {
        id: 1,
        title: 'Seu Projeto',
        description: 'Descrição...',
        tags: ['React', 'Node.js'],
        emoji: '🚀',
        link: 'https://seu-link.com'
    },
    // ... mais projetos
];
```

#### Mudar Cores
Edite as variáveis CSS em `css/style.css`:

```css
:root {
    --accent: #6c63ff;        /* Cor principal */
    --accent2: #a78bfa;       /* Cor secundária */
    --accent3: #38bdf8;       /* Cor de destaque */
    /* ... outras cores */
}
```

## 📱 Responsividade

- **Desktop**: 1024px+
- **Tablet**: 768px - 1023px
- **Mobile**: até 767px

## 🎯 Funcionalidades JavaScript

### main.js
- Navegação responsiva
- Carregamento de projetos
- Efeitos de scroll
- Intersection Observer para animações

### animations.js
- Sistema de partículas
- Efeito parallax
- Ripple effect nos botões
- Contadores animados
- Scroll to top

### contact.html
- Formulário com campo de serviço desejado
- Campos de orçamento e empresa
- Captura de interesses do cliente
- Painel de leads local com resumo por serviço
- Exportação de leads em CSV
- Armazenamento local em `localStorage` para revisão rápida

## ⚡ Otimizações

- [ ] Minificar CSS e JS
- [ ] Comprimir imagens
- [ ] Implementar Service Worker
- [ ] Adicionar Progressive Web App (PWA)
- [ ] Setup com ferramentas de build (Webpack, Vite)

## 🔧 Integração com Backend

Para integrar com um backend real, modifique o evento submit do formulário em `contact.html`:

```javascript
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    
    const response = await fetch('/api/contact', {
        method: 'POST',
        body: formData
    });
    
    if (response.ok) {
        // Sucesso
    }
});
```

## 📊 Melhorias Futuras

- [ ] Adicionar suporte a temas (Light/Dark)
- [ ] Implementar blog
- [ ] Adicionar seção de blog
- [ ] Integrar com CMS
- [ ] Adicionar suporte a múltiplos idiomas
- [ ] Analytics
- [ ] Newsletter signup

## 📞 Contato

Para dúvidas ou sugestões, entre em contato:

- **Email**: jaopedroferreira302@gmail.com
- **Telefone**: (41) 99677-5804
- **LinkedIn**: [João Pedro Ferreira Oliveira](https://www.linkedin.com/in/joão-pedro-ferreira-oliveira-b5548a2b9)
- **GitHub**: [Seu GitHub](https://github.com)

## 📄 Licença

Este projeto está licenciado sob a MIT License - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 🙏 Agradecimentos

- Google Fonts por fontes modernas
- Comunidade open source
- Inspiração em bons designs

---

**Desenvolvido com ❤️ por [Seu Nome]**
