// ============================================
// CONFIGURAÇÕES GLOBAIS
// ============================================

const CONFIG = {
    projectsPerPage: 6,
    animationDuration: 300,
};

// ============================================
// DOM ELEMENTS
// ============================================

const navbar = document.querySelector('.navbar');
const navLinks = document.querySelector('.nav-links');
const hamburger = document.querySelector('.hamburger');
const projectsGrid = document.getElementById('projectsGrid');

// ============================================
// INICIALIZAÇÃO
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    loadProjects();
    setupScrollEffects();
    setupIntersectionObserver();
});

// Hide preloader after page loads
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.classList.add('fade-out');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});

// ============================================
// NAVEGAÇÃO E MENU MOBILE
// ============================================

function initNavigation() {
    // Toggle menu mobile
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Fechar menu ao clicar em um link
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(link => {
        link.addEventListener('click', () => {
            hamburger?.classList.remove('active');
            navLinks?.classList.remove('active');
        });
    });

    // Fechar menu ao clicar fora
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar')) {
            hamburger?.classList.remove('active');
            navLinks?.classList.remove('active');
        }
    });
}

// ============================================
// EFEITOS DE SCROLL
// ============================================

function setupScrollEffects() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ============================================
// PROJETOS
// ============================================

function loadProjects() {
    // Simulando dados de projetos (em produção, viria de uma API)
    const projects = [
        {
            id: 1,
            title: 'E-commerce Platform',
            description: 'Plataforma de e-commerce completa com React, Node.js e MongoDB',
            tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
            emoji: '🛍️',
            link: '#'
        },
        {
            id: 2,
            title: 'Task Management App',
            description: 'Aplicativo de gerenciamento de tarefas em tempo real com Socket.io',
            tags: ['React', 'Express', 'Socket.io', 'PostgreSQL'],
            emoji: '✅',
            link: '#'
        },
        {
            id: 3,
            title: 'Analytics Dashboard',
            description: 'Dashboard interativo com gráficos e análise de dados',
            tags: ['React', 'Chart.js', 'API REST', 'MySQL'],
            emoji: '📊',
            link: '#'
        },
        {
            id: 4,
            title: 'Social Media App',
            description: 'Rede social com feed, comentários e sistema de notificações',
            tags: ['React', 'Firebase', 'Node.js', 'WebSocket'],
            emoji: '👥',
            link: '#'
        },
        {
            id: 5,
            title: 'CRM System',
            description: 'Sistema de CRM para gestão de clientes e vendas',
            tags: ['React', 'TypeScript', 'Express', 'PostgreSQL'],
            emoji: '💼',
            link: '#'
        },
        {
            id: 6,
            title: 'Blog Platform',
            description: 'Plataforma de blog com editor rico e sistema de comentários',
            tags: ['Next.js', 'Prisma', 'PostgreSQL', 'MDX'],
            emoji: '📝',
            link: '#'
        }
    ];

    renderProjects(projects.slice(0, 3)); // Mostrar apenas 3 no início
}

function renderProjects(projects) {
    if (!projectsGrid) return;

    projectsGrid.innerHTML = '';

    projects.forEach((project, index) => {
        const card = createProjectCard(project);
        projectsGrid.appendChild(card);

        // Animar entrada
        setTimeout(() => {
            card.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s both`;
        }, 0);
    });
}

function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.innerHTML = `
        <div class="project-image">${project.emoji}</div>
        <div class="project-content">
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <div class="project-tags">
                ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        </div>
    `;

    card.addEventListener('click', () => {
        // Abre projeto ou redireciona
        if (project.link !== '#') {
            window.open(project.link, '_blank');
        }
    });

    return card;
}

// ============================================
// INTERSECTION OBSERVER
// ============================================

function setupIntersectionObserver() {
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, options);

    // Observar elementos com classe animável
    document.querySelectorAll('.project-card, .skill-category, .hero-content').forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// SMOOTH SCROLL
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// FORMULÁRIO DE CONTATO (se existir)
// ============================================

function initContactForm() {
    const form = document.querySelector('form[name="contact"]');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        try {
            // Implementar envio via API
            console.log('Enviando formulário:', data);
            showMessage('Mensagem enviada com sucesso!', 'success');
            form.reset();
        } catch (error) {
            console.error('Erro ao enviar:', error);
            showMessage('Erro ao enviar mensagem', 'error');
        }
    });
}

function showMessage(message, type) {
    const div = document.createElement('div');
    div.className = `message message-${type}`;
    div.textContent = message;
    document.body.appendChild(div);

    setTimeout(() => {
        div.remove();
    }, 3000);
}

// ============================================
// UTILITÁRIOS
// ============================================

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// Get theme preference
function getTheme() {
    return localStorage.getItem('theme') || 'dark';
}

function setTheme(theme) {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
}

// Log de inicialização
console.log('%c🚀 Portfolio carregado com sucesso!', 'color: #6c63ff; font-size: 16px; font-weight: bold;');
