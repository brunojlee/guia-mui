// Next.js + Material UI Guide Application
class GuideApp {
    constructor() {
        this.sections = {
            "sections": [
                {
                    "id": "intro",
                    "title": "Introdução",
                    "icon": "🎯",
                    "content": {
                        "objectives": [
                            "Aprender Next.js 15 com App Router",
                            "Implementar Material UI v7 eficientemente", 
                            "Aplicar princípios Material Design 3",
                            "Criar aplicações responsivas e acessíveis"
                        ],
                        "prerequisites": [
                            "Conhecimento básico de React.js",
                            "HTML, CSS e JavaScript/TypeScript",
                            "Node.js v18+ instalado",
                            "Editor de código (VS Code)"
                        ]
                    }
                },
                {
                    "id": "overview",
                    "title": "Visão Geral",
                    "icon": "📋",
                    "content": {
                        "technologies": [
                            {
                                "name": "Next.js 15",
                                "description": "Framework React de produção com App Router, Server Components, Streaming e Turbopack",
                                "version": "15.5 (Agosto 2025)",
                                "features": ["App Router", "Server Components", "Streaming", "Turbopack", "SSG/SSR"]
                            },
                            {
                                "name": "Material UI v7",
                                "description": "Biblioteca de componentes React implementando Material Design",
                                "version": "v7.3.1 (Agosto 2025)",
                                "features": ["40+ componentes", "Sistema de temas", "CSS-in-JS", "TypeScript", "Accessibility"]
                            },
                            {
                                "name": "Material Design 3",
                                "description": "Sistema de design expressivo do Google com cores dinâmicas",
                                "version": "M3 Expressive",
                                "features": ["Dynamic Color", "Material You", "Componentes expressivos", "Tipografia variável"]
                            }
                        ]
                    }
                },
                {
                    "id": "setup",
                    "title": "Configuração",
                    "icon": "⚙️",
                    "content": {
                        "steps": [
                            {
                                "title": "Criar Projeto Next.js",
                                "code": "npx create-next-app@latest meu-app-mui --typescript --tailwind --eslint --app --src-dir\ncd meu-app-mui"
                            },
                            {
                                "title": "Instalar MUI",
                                "code": "npm install @mui/material @emotion/react @emotion/styled\nnpm install @mui/material-nextjs @emotion/cache\nnpm install @mui/icons-material"
                            },
                            {
                                "title": "Configurar Next.js",
                                "code": "/** @type {import('next').NextConfig} */\nconst nextConfig = {\n  experimental: {\n    optimizePackageImports: ['@mui/material', '@mui/icons-material'],\n  },\n  compiler: {\n    emotion: true,\n  },\n}\n\nmodule.exports = nextConfig"
                            }
                        ]
                    }
                },
                {
                    "id": "nextjs",
                    "title": "Next.js 15",
                    "icon": "⚡",
                    "content": {
                        "concepts": [
                            {
                                "title": "App Router vs Pages Router",
                                "description": "Nova arquitetura de roteamento baseada em diretórios",
                                "code": "// src/app/layout.tsx\nexport default function RootLayout({\n  children,\n}: {\n  children: React.ReactNode\n}) {\n  return (\n    <html lang=\"pt-BR\">\n      <body>{children}</body>\n    </html>\n  )\n}"
                            },
                            {
                                "title": "Server vs Client Components",
                                "description": "Renderização otimizada entre servidor e cliente",
                                "code": "// Server Component (padrão)\nexport default function ServerComponent() {\n  return <div>Renderizado no servidor</div>\n}\n\n// Client Component\n'use client'\nexport default function ClientComponent() {\n  const [state, setState] = useState(0)\n  return <button onClick={() => setState(state + 1)}>{state}</button>\n}"
                            }
                        ]
                    }
                },
                {
                    "id": "mui",
                    "title": "Material UI",
                    "icon": "🎨",
                    "content": {
                        "setup": {
                            "title": "Configuração do Theme Provider",
                            "code": "'use client'\nimport { createTheme, ThemeProvider } from '@mui/material/styles'\nimport { CssBaseline } from '@mui/material'\n\nconst theme = createTheme({\n  palette: {\n    primary: { main: '#1976d2' },\n    secondary: { main: '#dc004e' },\n  },\n})\n\nexport default function MUIProvider({ children }) {\n  return (\n    <ThemeProvider theme={theme}>\n      <CssBaseline />\n      {children}\n    </ThemeProvider>\n  )\n}"
                        },
                        "components": [
                            {
                                "name": "Button",
                                "code": "import { Button, Stack } from '@mui/material'\n\n<Stack spacing={2} direction=\"row\">\n  <Button variant=\"contained\">Primary</Button>\n  <Button variant=\"outlined\">Secondary</Button>\n</Stack>"
                            },
                            {
                                "name": "Card",
                                "code": "import { Card, CardContent, Typography } from '@mui/material'\n\n<Card>\n  <CardContent>\n    <Typography variant=\"h5\">Título</Typography>\n    <Typography variant=\"body2\">Conteúdo do card</Typography>\n  </CardContent>\n</Card>"
                            }
                        ]
                    }
                },
                {
                    "id": "md3",
                    "title": "Material Design 3",
                    "icon": "🎭",
                    "content": {
                        "principles": [
                            "Dynamic Color - cores adaptáveis",
                            "Material You - personalização",
                            "Componentes expressivos",
                            "Tipografia variável",
                            "Tokens de design expandidos"
                        ],
                        "colorSystem": {
                            "primary": ["#000000", "#001f2a", "#003544", "#004d61", "#006780"],
                            "secondary": ["#0f1419", "#24292e", "#3a3f44", "#52575c", "#6b7075"],
                            "description": "Sistema de cores baseado em tokens M3"
                        }
                    }
                },
                {
                    "id": "examples",
                    "title": "Exemplos Práticos",
                    "icon": "🔧",
                    "content": {
                        "projects": [
                            {
                                "title": "Dashboard Responsivo",
                                "description": "Interface administrativa com cards de estatísticas",
                                "code": "import { Grid, Card, CardContent, Typography, Box } from '@mui/material'\n\nconst StatCard = ({ title, value, icon: Icon }) => (\n  <Card>\n    <CardContent>\n      <Box display=\"flex\" alignItems=\"center\">\n        <Box flexGrow={1}>\n          <Typography color=\"textSecondary\">{title}</Typography>\n          <Typography variant=\"h4\">{value}</Typography>\n        </Box>\n        <Icon sx={{ fontSize: 40 }} />\n      </Box>\n    </CardContent>\n  </Card>\n)"
                            },
                            {
                                "title": "Sistema de Autenticação",
                                "description": "Formulário de login com validação",
                                "code": "import { TextField, Button, Card, CardContent } from '@mui/material'\n\nconst LoginForm = () => {\n  const [email, setEmail] = useState('')\n  const [password, setPassword] = useState('')\n  \n  return (\n    <Card>\n      <CardContent>\n        <TextField\n          label=\"Email\"\n          value={email}\n          onChange={(e) => setEmail(e.target.value)}\n          fullWidth\n          margin=\"normal\"\n        />\n        <TextField\n          label=\"Senha\"\n          type=\"password\"\n          value={password}\n          onChange={(e) => setPassword(e.target.value)}\n          fullWidth\n          margin=\"normal\"\n        />\n        <Button variant=\"contained\" fullWidth>\n          Entrar\n        </Button>\n      </CardContent>\n    </Card>\n  )\n}"
                            }
                        ]
                    }
                },
                {
                    "id": "best-practices",
                    "title": "Boas Práticas",
                    "icon": "✅",
                    "content": {
                        "dos": [
                            "Use TypeScript para projetos maiores",
                            "Implemente testes desde o início",
                            "Siga princípios do Material Design 3",
                            "Mantenha componentes pequenos e reutilizáveis",
                            "Use hooks customizados para lógica complexa"
                        ],
                        "donts": [
                            "Não importar toda biblioteca MUI de uma vez",
                            "Não misturar diferentes sistemas de design",
                            "Não ignorar acessibilidade",
                            "Não criar componentes muito acoplados",
                            "Não esquecer de otimizar para mobile"
                        ],
                        "performance": {
                            "title": "Otimizações de Performance",
                            "code": "// ✅ Importação específica\nimport { Button } from '@mui/material'\n\n// ✅ Lazy loading\nconst LazyComponent = dynamic(() => import('./Component'), {\n  loading: () => <CircularProgress />\n})\n\n// ✅ Memoização\nconst ExpensiveComponent = memo(({ data }) => {\n  return <ComplexUI data={data} />\n})"
                        }
                    }
                },
                {
                    "id": "testing",
                    "title": "Testes & Deploy",
                    "icon": "🚀",
                    "content": {
                        "testing": {
                            "setup": "npm install --save-dev @testing-library/react @testing-library/jest-dom",
                            "example": "import { render, screen } from '@testing-library/react'\nimport { ThemeProvider } from '@mui/material/styles'\n\ntest('renders component', () => {\n  render(\n    <ThemeProvider theme={theme}>\n      <MyComponent />\n    </ThemeProvider>\n  )\n  expect(screen.getByText('Hello')).toBeInTheDocument()\n})"
                        },
                        "deploy": {
                            "vercel": "npm install -g vercel\nvercel",
                            "netlify": "npm run build\n# Upload dist folder to Netlify"
                        }
                    }
                },
                {
                    "id": "resources",
                    "title": "Recursos",
                    "icon": "📚",
                    "content": {
                        "documentation": [
                            { "name": "Next.js 15 Docs", "url": "https://nextjs.org/docs" },
                            { "name": "MUI v7 Docs", "url": "https://mui.com/" },
                            { "name": "Material Design 3", "url": "https://m3.material.io/" }
                        ],
                        "tools": [
                            { "name": "Material Theme Builder", "url": "https://material-foundation.github.io/material-theme-builder/" },
                            { "name": "MUI Theme Creator", "url": "https://mui.com/material-ui/customization/theming/" },
                            { "name": "Material Icons", "url": "https://fonts.google.com/icons" }
                        ],
                        "learning": [
                            "Pratique criando projetos reais",
                            "Contribua para projetos open source",
                            "Participe da comunidade React/Next.js",
                            "Mantenha-se atualizado com releases"
                        ]
                    }
                }
            ]
        };

        this.currentSection = null; // Iniciar sem seção selecionada para mostrar welcome
        this.progress = this.loadProgress();
        this.isDarkMode = this.loadTheme();
        this.readingProgress = this.loadReadingProgress();
        this.isWelcomeVisible = true;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderNavigation();
        this.renderSections();
        this.updateProgress();
        this.applyTheme();
        this.setupScrollToTop();
        this.highlightCurrentSection();
        this.createScrollIndicator();
        this.createKeyboardHints();
        
        // Mostrar boas-vindas por padrão (sem navegar automaticamente)
        this.updateWelcomeStats();
        
        // Restaurar última seção visitada se houver
        if (this.readingProgress.lastSection) {
            this.showToast(`Bem-vindo de volta! Continue de onde parou.`, 'info');
            setTimeout(() => {
                const continueBtn = document.createElement('button');
                continueBtn.className = 'btn btn--primary btn--sm';
                continueBtn.innerHTML = `<span class="material-icons">play_arrow</span> Continuar: ${this.getSectionTitle(this.readingProgress.lastSection)}`;
                continueBtn.style.position = 'fixed';
                continueBtn.style.bottom = '20px';
                continueBtn.style.right = '20px';
                continueBtn.style.zIndex = '999';
                continueBtn.style.boxShadow = 'var(--shadow-lg)';
                continueBtn.onclick = () => {
                    this.navigateToSection(this.readingProgress.lastSection);
                    continueBtn.remove();
                };
                document.body.appendChild(continueBtn);
                
                // Auto-remove depois de 10 segundos
                setTimeout(() => {
                    if (document.body.contains(continueBtn)) {
                        continueBtn.style.transition = 'all 0.3s ease';
                        continueBtn.style.transform = 'translateX(100%)';
                        continueBtn.style.opacity = '0';
                        setTimeout(() => continueBtn.remove(), 300);
                    }
                }, 10000);
            }, 1000);
        }
    }

    setupEventListeners() {
        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // Search toggle
        document.getElementById('searchToggle').addEventListener('click', () => {
            this.toggleSearch();
        });

        // Mobile menu toggle
        document.getElementById('mobileMenuToggle').addEventListener('click', () => {
            this.toggleMobileMenu();
        });

        // Search modal close
        document.getElementById('closeSearch').addEventListener('click', () => {
            this.closeSearch();
        });

        document.getElementById('searchModalBackdrop').addEventListener('click', () => {
            this.closeSearch();
        });

        // Search input
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });

        // Back to top
        document.getElementById('backToTop').addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // Scroll listener
        window.addEventListener('scroll', () => {
            this.handleScroll();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'k') {
                e.preventDefault();
                this.toggleSearch();
            }
            if (e.key === 'Escape') {
                this.closeSearch();
                this.closeMobileMenu();
            }
            // Navegação com setas
            if (e.altKey) {
                if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    this.navigateNext();
                } else if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    this.navigatePrevious();
                }
            }
        });

        // Salvar progresso de leitura quando usuário sai da página
        window.addEventListener('beforeunload', () => {
            this.saveReadingProgress();
        });

        // Auto-save reading progress periodically
        setInterval(() => {
            this.saveReadingProgress();
        }, 30000); // A cada 30 segundos
    }

    renderNavigation() {
        const navList = document.getElementById('navList');
        navList.innerHTML = '';

        this.sections.sections.forEach(section => {
            const listItem = document.createElement('li');
            listItem.className = 'nav-item';
            
            const link = document.createElement('a');
            link.className = 'nav-link';
            link.setAttribute('data-section', section.id);
            link.innerHTML = `
                <span class="nav-icon">${section.icon}</span>
                <span>${section.title}</span>
            `;
            
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateToSection(section.id);
                // Remover a chamada duplicada de markSectionAsVisited aqui
                // pois já é chamada dentro de navigateToSection
            });

            listItem.appendChild(link);
            navList.appendChild(listItem);
        });
    }

    renderSections() {
        const container = document.getElementById('sectionsContainer');
        container.innerHTML = '';

        this.sections.sections.forEach(section => {
            const sectionElement = this.createSectionElement(section);
            container.appendChild(sectionElement);
        });

        // Initialize syntax highlighting
        if (typeof Prism !== 'undefined') {
            Prism.highlightAll();
        }
    }

    createSectionElement(section) {
        const sectionDiv = document.createElement('section');
        sectionDiv.className = 'content-section hidden fade-in';
        sectionDiv.id = `section-${section.id}`;

        let contentHTML = `
            <div class="section-header">
                <span class="section-icon">${section.icon}</span>
                <h2 class="section-title">${section.title}</h2>
            </div>
        `;

        switch (section.id) {
            case 'intro':
                contentHTML += this.renderIntroContent(section.content);
                break;
            case 'overview':
                contentHTML += this.renderOverviewContent(section.content);
                break;
            case 'setup':
                contentHTML += this.renderSetupContent(section.content);
                break;
            case 'nextjs':
                contentHTML += this.renderNextjsContent(section.content);
                break;
            case 'mui':
                contentHTML += this.renderMuiContent(section.content);
                break;
            case 'md3':
                contentHTML += this.renderMd3Content(section.content);
                break;
            case 'examples':
                contentHTML += this.renderExamplesContent(section.content);
                break;
            case 'best-practices':
                contentHTML += this.renderBestPracticesContent(section.content);
                break;
            case 'testing':
                contentHTML += this.renderTestingContent(section.content);
                break;
            case 'resources':
                contentHTML += this.renderResourcesContent(section.content);
                break;
        }

        sectionDiv.innerHTML = contentHTML;
        return sectionDiv;
    }

    renderIntroContent(content) {
        return `
            <h3>Objetivos do Curso</h3>
            <ul class="feature-list">
                ${content.objectives.map(obj => `
                    <li><span class="material-icons">check_circle</span>${obj}</li>
                `).join('')}
            </ul>

            <h3>Pré-requisitos</h3>
            <div class="info-card">
                <ul class="feature-list">
                    ${content.prerequisites.map(req => `
                        <li><span class="material-icons">info</span>${req}</li>
                    `).join('')}
                </ul>
            </div>

            <div class="progress-section">
                <h4>Seu Progresso</h4>
                ${this.renderProgressChecklist('beginner')}
            </div>
        `;
    }

    renderOverviewContent(content) {
        return `
            <h3>Tecnologias Principais</h3>
            ${content.technologies.map(tech => `
                <div class="info-card">
                    <h4>${tech.name} <span class="status status--info">${tech.version}</span></h4>
                    <p>${tech.description}</p>
                    <ul class="feature-list">
                        ${tech.features.map(feature => `
                            <li><span class="material-icons">star</span>${feature}</li>
                        `).join('')}
                    </ul>
                </div>
            `).join('')}
        `;
    }

    renderSetupContent(content) {
        return `
            <h3>Configuração Passo a Passo</h3>
            ${content.steps.map((step, index) => `
                <div class="setup-step">
                    <h4>Passo ${index + 1}: ${step.title}</h4>
                    ${this.createCodeBlock(step.code, 'bash', step.title)}
                </div>
            `).join('')}
            
            <div class="success-card">
                <h4><span class="material-icons">check_circle</span> Configuração Completa</h4>
                <p>Após seguir todos os passos, você terá um projeto Next.js 15 configurado com Material UI v7 pronto para desenvolvimento!</p>
            </div>
        `;
    }

    renderNextjsContent(content) {
        return `
            <h3>Conceitos Fundamentais</h3>
            ${content.concepts.map(concept => `
                <div class="concept-card">
                    <h4>${concept.title}</h4>
                    <p>${concept.description}</p>
                    ${this.createCodeBlock(concept.code, 'typescript', concept.title)}
                </div>
            `).join('')}
        `;
    }

    renderMuiContent(content) {
        return `
            <h3>Configuração Inicial</h3>
            <div class="setup-section">
                <h4>${content.setup.title}</h4>
                ${this.createCodeBlock(content.setup.code, 'typescript', 'Theme Provider')}
            </div>

            <h3>Componentes Essenciais</h3>
            <div class="tabs">
                <div class="tab-buttons">
                    ${content.components.map((comp, index) => `
                        <button class="tab-button ${index === 0 ? 'active' : ''}" data-tab="component-${index}">
                            ${comp.name}
                        </button>
                    `).join('')}
                </div>
                ${content.components.map((comp, index) => `
                    <div class="tab-content ${index === 0 ? 'active' : ''}" id="component-${index}">
                        ${this.createCodeBlock(comp.code, 'typescript', comp.name)}
                    </div>
                `).join('')}
            </div>
        `;
    }

    renderMd3Content(content) {
        return `
            <h3>Princípios do Material Design 3</h3>
            <ul class="feature-list">
                ${content.principles.map(principle => `
                    <li><span class="material-icons">palette</span>${principle}</li>
                `).join('')}
            </ul>

            <h3>Sistema de Cores</h3>
            <div class="info-card">
                <h4>Paleta de Cores M3</h4>
                <p>${content.colorSystem.description}</p>
                <div class="color-palette">
                    <div class="color-group">
                        <h5>Primary</h5>
                        <div class="color-swatches">
                            ${content.colorSystem.primary.map(color => `
                                <div class="color-swatch" style="background-color: ${color}" title="${color}"></div>
                            `).join('')}
                        </div>
                    </div>
                    <div class="color-group">
                        <h5>Secondary</h5>
                        <div class="color-swatches">
                            ${content.colorSystem.secondary.map(color => `
                                <div class="color-swatch" style="background-color: ${color}" title="${color}"></div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderExamplesContent(content) {
        return `
            <h3>Projetos Práticos</h3>
            ${content.projects.map(project => `
                <div class="project-card">
                    <h4>${project.title}</h4>
                    <p>${project.description}</p>
                    ${this.createCodeBlock(project.code, 'typescript', project.title)}
                </div>
            `).join('')}
        `;
    }

    renderBestPracticesContent(content) {
        return `
            <h3>Práticas Recomendadas</h3>
            <div class="dos-donts">
                <div class="dos">
                    <h4><span class="material-icons">check</span>Faça</h4>
                    <ul>
                        ${content.dos.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
                <div class="donts">
                    <h4><span class="material-icons">close</span>Não Faça</h4>
                    <ul>
                        ${content.donts.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
            </div>

            <h3>Performance</h3>
            <div class="performance-section">
                <h4>${content.performance.title}</h4>
                ${this.createCodeBlock(content.performance.code, 'typescript', 'Performance Tips')}
            </div>
        `;
    }

    renderTestingContent(content) {
        return `
            <h3>Configuração de Testes</h3>
            ${this.createCodeBlock(content.testing.setup, 'bash', 'Instalação')}
            ${this.createCodeBlock(content.testing.example, 'typescript', 'Exemplo de Teste')}

            <h3>Deploy</h3>
            <div class="tabs">
                <div class="tab-buttons">
                    <button class="tab-button active" data-tab="vercel">Vercel</button>
                    <button class="tab-button" data-tab="netlify">Netlify</button>
                </div>
                <div class="tab-content active" id="vercel">
                    ${this.createCodeBlock(content.deploy.vercel, 'bash', 'Deploy Vercel')}
                </div>
                <div class="tab-content" id="netlify">
                    ${this.createCodeBlock(content.deploy.netlify, 'bash', 'Deploy Netlify')}
                </div>
            </div>
        `;
    }

    renderResourcesContent(content) {
        return `
            <h3>Documentação Oficial</h3>
            <ul class="feature-list">
                ${content.documentation.map(doc => `
                    <li>
                        <span class="material-icons">link</span>
                        <a href="${doc.url}" target="_blank">${doc.name}</a>
                    </li>
                `).join('')}
            </ul>

            <h3>Ferramentas Úteis</h3>
            <ul class="feature-list">
                ${content.tools.map(tool => `
                    <li>
                        <span class="material-icons">build</span>
                        <a href="${tool.url}" target="_blank">${tool.name}</a>
                    </li>
                `).join('')}
            </ul>

            <h3>Próximos Passos</h3>
            <ul class="feature-list">
                ${content.learning.map(tip => `
                    <li><span class="material-icons">lightbulb</span>${tip}</li>
                `).join('')}
            </ul>
        `;
    }

    createCodeBlock(code, language = 'javascript', title = '') {
        const codeId = `code-${Math.random().toString(36).substr(2, 9)}`;
        return `
            <div class="code-block">
                <div class="code-header">
                    <span class="code-title">${title}</span>
                    <button class="copy-btn" onclick="copyCode('${codeId}')">
                        <span class="material-icons">content_copy</span>
                        Copiar
                    </button>
                </div>
                <pre><code id="${codeId}" class="language-${language}">${this.escapeHtml(code)}</code></pre>
            </div>
        `;
    }

    renderProgressChecklist(level) {
        const progressItems = {
            beginner: [
                "Configure ambiente de desenvolvimento",
                "Crie primeiro componente MUI",
                "Implemente tema básico",
                "Construa página de produtos simples"
            ],
            intermediate: [
                "Implemente sistema de autenticação",
                "Crie formulários complexos",
                "Adicione Dark Mode",
                "Construa dashboard responsivo"
            ],
            advanced: [
                "Otimize performance",
                "Implemente testes automatizados",
                "Configure CI/CD",
                "Deploy em produção"
            ]
        };

        const items = progressItems[level] || [];
        return `
            <div class="progress-checklist">
                ${items.map((item, index) => `
                    <div class="progress-checkbox">
                        <input type="checkbox" id="${level}-${index}" ${this.progress[level] && this.progress[level][index] ? 'checked' : ''}>
                        <label for="${level}-${index}">${item}</label>
                    </div>
                `).join('')}
            </div>
        `;
    }

    navigateToSection(sectionId) {
        // Hide current section
        if (this.currentSection) {
            const currentSectionEl = document.getElementById(`section-${this.currentSection}`);
            if (currentSectionEl) {
                currentSectionEl.classList.add('hidden');
            }
        }

        // Controlar visibilidade do welcome
        const welcomeSection = document.getElementById('welcome');
        if (sectionId === 'welcome' || !sectionId) {
            welcomeSection.classList.remove('hidden');
            this.currentSection = null;
            this.isWelcomeVisible = true;
            
            // Atualizar estatísticas na welcome section
            this.updateWelcomeStats();
            
            // Limpar navegação ativa
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
        } else {
            // Marcar como visitado APENAS se não for welcome
            this.markSectionAsVisited(sectionId);
            
            welcomeSection.classList.add('hidden');
            this.isWelcomeVisible = false;
            
            // Show new section
            const newSectionEl = document.getElementById(`section-${sectionId}`);
            if (newSectionEl) {
                newSectionEl.classList.remove('hidden');
                this.currentSection = sectionId;
                
                // Adicionar navegação entre seções
                this.addSectionNavigation(newSectionEl, sectionId);
            }
        }

        // Update navigation
        this.updateNavigation();
        this.updateBreadcrumbs();
        
        // Close mobile menu
        this.closeMobileMenu();
        
        // Scroll to top with smooth animation
        this.scrollToTop();

        // Re-initialize tabs and syntax highlighting
        setTimeout(() => {
            this.initializeTabs();
            if (typeof Prism !== 'undefined') {
                Prism.highlightAll();
            }
        }, 100);

        // Update reading progress
        this.updateReadingProgress();
        
        // Show toast notification
        if (sectionId && sectionId !== 'welcome') {
            this.showToast(`Navegando para: ${this.getSectionTitle(sectionId)}`, 'info');
        }
    }

    updateNavigation() {
        document.querySelectorAll('.nav-link').forEach(link => {
            const sectionId = link.getAttribute('data-section');
            link.classList.remove('active');
            
            // Adicionar indicador de visitado
            if (this.readingProgress.visitedSections.includes(sectionId)) {
                link.classList.add('visited');
            }
            
            // Marcar como ativo se for a seção atual
            if (sectionId === this.currentSection) {
                link.classList.add('active');
            }
        });
    }

    updateBreadcrumbs() {
        const currentBreadcrumb = document.getElementById('currentBreadcrumb');
        if (this.isWelcomeVisible) {
            currentBreadcrumb.textContent = 'Bem-vindo';
        } else {
            const section = this.sections.sections.find(s => s.id === this.currentSection);
            currentBreadcrumb.textContent = section ? section.title : 'Início';
        }
    }

    initializeTabs() {
        document.querySelectorAll('.tab-button').forEach(button => {
            button.addEventListener('click', (e) => {
                const tabId = e.target.getAttribute('data-tab');
                const tabGroup = e.target.closest('.tabs');
                
                // Remove active class from all buttons and contents in this group
                tabGroup.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
                tabGroup.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
                
                // Add active class to clicked button and corresponding content
                e.target.classList.add('active');
                const content = document.getElementById(tabId);
                if (content) content.classList.add('active');
            });
        });
    }

    toggleTheme() {
        this.isDarkMode = !this.isDarkMode;
        this.applyTheme();
        this.saveTheme();
    }

    applyTheme() {
        document.documentElement.setAttribute('data-color-scheme', this.isDarkMode ? 'dark' : 'light');
        const icon = document.querySelector('#themeToggle .material-icons');
        icon.textContent = this.isDarkMode ? 'light_mode' : 'dark_mode';
    }

    toggleSearch() {
        const modal = document.getElementById('searchModal');
        modal.classList.remove('hidden');
        document.getElementById('searchInput').focus();
    }

    closeSearch() {
        const modal = document.getElementById('searchModal');
        modal.classList.add('hidden');
        document.getElementById('searchInput').value = '';
        document.getElementById('searchResults').innerHTML = '';
    }

    handleSearch(query) {
        const results = document.getElementById('searchResults');
        if (!query.trim()) {
            results.innerHTML = '';
            return;
        }

        const searchResults = this.searchContent(query);
        results.innerHTML = searchResults.map(result => `
            <div class="search-result" onclick="app.navigateToSection('${result.sectionId}')">
                <div class="search-result-title">${result.title}</div>
                <div class="search-result-excerpt">${result.excerpt}</div>
            </div>
        `).join('');
    }

    searchContent(query) {
        const results = [];
        const queryLower = query.toLowerCase();

        this.sections.sections.forEach(section => {
            if (section.title.toLowerCase().includes(queryLower)) {
                results.push({
                    sectionId: section.id,
                    title: section.title,
                    excerpt: `Seção: ${section.title}`
                });
            }
        });

        return results;
    }

    toggleMobileMenu() {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.toggle('open');
    }

    closeMobileMenu() {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.remove('open');
    }

    updateProgress() {
        const totalSections = this.sections.sections.length;
        const visitedSections = this.readingProgress.visitedSections.length;
        const percentage = Math.round((visitedSections / totalSections) * 100);
        
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');
        
        // Animação suave da barra de progresso
        progressFill.style.transition = 'width 0.5s ease-in-out';
        progressFill.style.width = `${percentage}%`;
        progressText.textContent = `${visitedSections}/${totalSections} seções (${percentage}%)`;
        
        // Mudar cor da barra baseado no progresso
        if (percentage === 100) {
            progressFill.style.backgroundColor = 'var(--color-success)';
            this.showToast('🎉 Parabéns! Você completou o guia!', 'success');
        } else if (percentage >= 75) {
            progressFill.style.backgroundColor = 'var(--color-warning)';
        } else {
            progressFill.style.backgroundColor = 'var(--color-primary)';
        }
    }

    handleScroll() {
        const backToTop = document.getElementById('backToTop');
        if (window.scrollY > 300) {
            backToTop.classList.remove('hidden');
        } else {
            backToTop.classList.add('hidden');
        }
    }

    highlightCurrentSection() {
        // This would be expanded to highlight the current section based on scroll position
        // For now, we'll just ensure the active navigation item is highlighted
        this.updateNavigation();
    }

    setupScrollToTop() {
        const backToTop = document.getElementById('backToTop');
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    loadProgress() {
        try {
            return JSON.parse(localStorage.getItem('guideProgress')) || {};
        } catch {
            return {};
        }
    }

    saveProgress() {
        localStorage.setItem('guideProgress', JSON.stringify(this.progress));
    }

    loadTheme() {
        return localStorage.getItem('guideTheme') === 'dark';
    }

    saveTheme() {
        localStorage.setItem('guideTheme', this.isDarkMode ? 'dark' : 'light');
    }

    // Sistema de progresso de leitura melhorado
    loadReadingProgress() {
        try {
            const progress = JSON.parse(localStorage.getItem('guideReadingProgress')) || {
                visitedSections: [],
                timeSpent: {},
                lastSection: null,
                totalTimeSpent: 0,
                completionDate: null
            };
            
            // Filtrar seções inválidas (como 'welcome')
            progress.visitedSections = progress.visitedSections.filter(sectionId => {
                return sectionId !== 'welcome' && this.sections.sections.some(s => s.id === sectionId);
            });
            
            // Verificar se lastSection é válida
            if (progress.lastSection === 'welcome' || !this.sections.sections.some(s => s.id === progress.lastSection)) {
                progress.lastSection = null;
            }
            
            return progress;
        } catch {
            return {
                visitedSections: [],
                timeSpent: {},
                lastSection: null,
                totalTimeSpent: 0,
                completionDate: null
            };
        }
    }

    saveReadingProgress() {
        localStorage.setItem('guideReadingProgress', JSON.stringify(this.readingProgress));
    }

    clearProgress() {
        // Confirmar a ação com o usuário
        const confirmClear = confirm('Tem certeza que deseja limpar todo o progresso? Esta ação não pode ser desfeita.');
        
        if (confirmClear) {
            // Resetar o progresso
            this.readingProgress = {
                visitedSections: [],
                timeSpent: {},
                lastSection: null,
                totalTimeSpent: 0,
                completionDate: null
            };
            
            // Limpar do localStorage
            localStorage.removeItem('guideReadingProgress');
            
            // Atualizar a interface
            this.updateProgress();
            this.updateNavigation();
            this.updateWelcomeStats();
            
            // Mostrar feedback ao usuário
            this.showToast('Progresso limpo com sucesso! 🔄', 'success');
            
            // Navegar para a tela de boas-vindas
            this.navigateToSection('welcome');
        }
    }

    markSectionAsVisited(sectionId) {
        // Não marcar welcome como visitado e verificar se a seção existe
        if (!sectionId || sectionId === 'welcome') return;
        
        const sectionExists = this.sections.sections.some(s => s.id === sectionId);
        if (!sectionExists) return;
        
        if (!this.readingProgress.visitedSections.includes(sectionId)) {
            this.readingProgress.visitedSections.push(sectionId);
            this.readingProgress.lastSection = sectionId;
            this.updateProgress();
            this.saveReadingProgress();
        }
    }

    updateReadingProgress() {
        if (this.currentSection) {
            this.readingProgress.lastSection = this.currentSection;
            const now = Date.now();
            if (!this.readingProgress.timeSpent[this.currentSection]) {
                this.readingProgress.timeSpent[this.currentSection] = 0;
            }
            this.sessionStartTime = now;
        }
    }

    // Navegação com teclado
    navigateNext() {
        if (this.isWelcomeVisible) {
            this.navigateToSection('intro');
            return;
        }

        const currentIndex = this.sections.sections.findIndex(s => s.id === this.currentSection);
        if (currentIndex < this.sections.sections.length - 1) {
            const nextSection = this.sections.sections[currentIndex + 1];
            this.navigateToSection(nextSection.id);
        }
    }

    navigatePrevious() {
        if (this.isWelcomeVisible) return;

        const currentIndex = this.sections.sections.findIndex(s => s.id === this.currentSection);
        if (currentIndex > 0) {
            const prevSection = this.sections.sections[currentIndex - 1];
            this.navigateToSection(prevSection.id);
        } else {
            this.navigateToSection('welcome');
        }
    }

    // Scroll suave aprimorado
    scrollToTop() {
        const scrollOptions = {
            top: 0,
            behavior: 'smooth'
        };

        // Fallback para browsers mais antigos
        if ('scrollBehavior' in document.documentElement.style) {
            window.scrollTo(scrollOptions);
        } else {
            // Implementação manual de scroll suave
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const duration = 500;
            const startTime = performance.now();

            const animateScroll = (currentTime) => {
                const elapsedTime = currentTime - startTime;
                const progress = Math.min(elapsedTime / duration, 1);
                const easeInOutCubic = progress < 0.5 
                    ? 4 * progress * progress * progress 
                    : 1 - Math.pow(-2 * progress + 2, 3) / 2;
                
                window.scrollTo(0, scrollTop * (1 - easeInOutCubic));
                
                if (progress < 1) {
                    requestAnimationFrame(animateScroll);
                }
            };

            requestAnimationFrame(animateScroll);
        }
    }

    // Sistema de notificações toast
    showToast(message, type = 'info', duration = 3000) {
        // Remover toast anterior se existir
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }

        const toast = document.createElement('div');
        toast.className = `toast toast--${type}`;
        toast.innerHTML = `
            <span class="toast__message">${message}</span>
            <button class="toast__close" onclick="this.parentElement.remove()">
                <span class="material-icons">close</span>
            </button>
        `;

        document.body.appendChild(toast);

        // Animar entrada
        requestAnimationFrame(() => {
            toast.classList.add('toast--visible');
        });

        // Auto-remover
        setTimeout(() => {
            toast.classList.remove('toast--visible');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, duration);
    }

    // Utilitários
    getSectionTitle(sectionId) {
        const section = this.sections.sections.find(s => s.id === sectionId);
        return section ? section.title : 'Seção não encontrada';
    }

    // Melhorar busca com destaque
    handleSearch(query) {
        const results = document.getElementById('searchResults');
        if (!query.trim()) {
            results.innerHTML = '';
            return;
        }

        const searchResults = this.searchContent(query);
        if (searchResults.length === 0) {
            results.innerHTML = '<div class="search-no-results">Nenhum resultado encontrado</div>';
            return;
        }

        results.innerHTML = searchResults.map(result => `
            <div class="search-result" onclick="app.navigateToSection('${result.sectionId}'); app.closeSearch();">
                <div class="search-result-title">${this.highlightSearchTerm(result.title, query)}</div>
                <div class="search-result-excerpt">${this.highlightSearchTerm(result.excerpt, query)}</div>
            </div>
        `).join('');
    }

    highlightSearchTerm(text, term) {
        const regex = new RegExp(`(${term})`, 'gi');
        return text.replace(regex, '<mark>$1</mark>');
    }

    // Melhorar busca com mais conteúdo
    searchContent(query) {
        const results = [];
        const queryLower = query.toLowerCase();

        this.sections.sections.forEach(section => {
            // Buscar no título
            if (section.title.toLowerCase().includes(queryLower)) {
                results.push({
                    sectionId: section.id,
                    title: section.title,
                    excerpt: `Seção: ${section.title}`,
                    score: 10
                });
            }

            // Buscar no conteúdo
            const contentString = JSON.stringify(section.content).toLowerCase();
            if (contentString.includes(queryLower)) {
                results.push({
                    sectionId: section.id,
                    title: section.title,
                    excerpt: `Conteúdo encontrado em: ${section.title}`,
                    score: 5
                });
            }
        });

        // Remover duplicatas e ordenar por relevância
        const uniqueResults = results.filter((result, index, self) => 
            index === self.findIndex(r => r.sectionId === result.sectionId)
        );

        return uniqueResults.sort((a, b) => b.score - a.score);
    }

    // Criar indicador de progresso de scroll
    createScrollIndicator() {
        const scrollIndicator = document.createElement('div');
        scrollIndicator.className = 'scroll-indicator';
        document.body.appendChild(scrollIndicator);

        // Atualizar indicador no scroll
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / documentHeight) * 100;
            scrollIndicator.style.width = `${Math.min(scrollPercent, 100)}%`;
        });
    }

    // Criar dicas de navegação por teclado
    createKeyboardHints() {
        const hints = document.createElement('div');
        hints.className = 'keyboard-hint';
        hints.innerHTML = `
            <span class="kbd">Ctrl</span> + <span class="kbd">K</span> Buscar |
            <span class="kbd">Alt</span> + <span class="kbd">→</span> Próximo |
            <span class="kbd">Alt</span> + <span class="kbd">←</span> Anterior |
            <span class="kbd">Esc</span> Fechar
        `;
        document.body.appendChild(hints);

        // Mostrar dicas após alguns segundos
        setTimeout(() => {
            hints.classList.add('visible');
            
            // Ocultar após alguns segundos
            setTimeout(() => {
                hints.classList.remove('visible');
            }, 5000);
        }, 3000);

        // Mostrar dicas quando user pressiona qualquer tecla
        let keyPressTimeout;
        document.addEventListener('keydown', () => {
            clearTimeout(keyPressTimeout);
            hints.classList.add('visible');
            
            keyPressTimeout = setTimeout(() => {
                hints.classList.remove('visible');
            }, 3000);
        });
    }

    // Melhorar feedback de cópia de código
    enhancedCopyCode(codeId) {
        const codeElement = document.getElementById(codeId);
        const text = codeElement.textContent;
        
        navigator.clipboard.writeText(text).then(() => {
            const button = codeElement.closest('.code-block').querySelector('.copy-btn');
            const originalText = button.innerHTML;
            
            // Feedback visual melhorado
            button.innerHTML = '<span class="material-icons">check</span>Copiado!';
            button.style.background = 'var(--color-success)';
            button.style.color = 'white';
            
            // Mostrar toast
            this.showToast('Código copiado para área de transferência!', 'success', 2000);
            
            setTimeout(() => {
                button.innerHTML = originalText;
                button.style.background = '';
                button.style.color = '';
            }, 2000);
        }).catch(() => {
            this.showToast('Erro ao copiar código. Tente novamente.', 'error');
        });
    }

    // Atualizar estatísticas na welcome section
    updateWelcomeStats() {
        const welcomeCard = document.querySelector('.welcome-card');
        let statsContainer = welcomeCard.querySelector('.welcome-stats');
        
        // Criar container de stats se não existir
        if (!statsContainer) {
            statsContainer = document.createElement('div');
            statsContainer.className = 'welcome-stats';
            
            // Inserir antes dos botões de ação
            const actionsContainer = welcomeCard.querySelector('.welcome-actions');
            welcomeCard.insertBefore(statsContainer, actionsContainer);
        }

        const visitedSections = this.readingProgress.visitedSections.length;
        const totalSections = this.sections.sections.length;
        const progressPercent = Math.round((visitedSections / totalSections) * 100);

        statsContainer.innerHTML = `
            <div class="stat-item">
                <span class="stat-number">${visitedSections}</span>
                <span class="stat-label">Seções Visitadas</span>
            </div>
            <div class="stat-item">
                <span class="stat-number">${totalSections}</span>
                <span class="stat-label">Total de Seções</span>
            </div>
            <div class="stat-item">
                <span class="stat-number">${progressPercent}%</span>
                <span class="stat-label">Progresso</span>
            </div>
        `;

        // Atualizar botões de ação baseado no progresso
        const actionsContainer = welcomeCard.querySelector('.welcome-actions');
        actionsContainer.innerHTML = this.readingProgress.lastSection ? `
            <button class="btn btn--primary btn--lg" onclick="navigateToSection('${this.readingProgress.lastSection}')">
                <span class="material-icons">play_arrow</span>
                Continuar: ${this.getSectionTitle(this.readingProgress.lastSection)}
            </button>
            <button class="btn btn--outline btn--lg" onclick="navigateToSection('intro')">
                <span class="material-icons">restart_alt</span>
                Começar do Início
            </button>
        ` : `
            <button class="btn btn--primary btn--lg" onclick="navigateToSection('intro')">
                <span class="material-icons">rocket_launch</span>
                Começar Agora
            </button>
            <button class="btn btn--outline btn--lg" onclick="navigateToSection('overview')">
                <span class="material-icons">visibility</span>
                Visão Geral
            </button>
        `;

        // Adicionar botão de limpar progresso se houver progresso
        if (visitedSections > 0) {
            const clearProgressBtn = document.createElement('button');
            clearProgressBtn.className = 'btn btn--secondary btn--sm clear-progress-btn';
            clearProgressBtn.innerHTML = `
                <span class="material-icons">refresh</span>
                Limpar Progresso
            `;
            clearProgressBtn.onclick = () => this.clearProgress();
            
            // Inserir o botão após os botões principais
            actionsContainer.appendChild(clearProgressBtn);
        }
    }

    // Adicionar navegação entre seções
    addSectionNavigation(sectionElement, currentSectionId) {
        // Remover navegação existente
        const existingNav = sectionElement.querySelector('.section-navigation');
        if (existingNav) {
            existingNav.remove();
        }

        const currentIndex = this.sections.sections.findIndex(s => s.id === currentSectionId);
        const prevSection = currentIndex > 0 ? this.sections.sections[currentIndex - 1] : null;
        const nextSection = currentIndex < this.sections.sections.length - 1 ? this.sections.sections[currentIndex + 1] : null;

        const navigationHTML = `
            <div class="section-navigation">
                ${prevSection ? `
                    <button class="nav-btn" onclick="navigateToSection('${prevSection.id}')">
                        <span class="material-icons">arrow_back</span>
                        ${prevSection.title}
                    </button>
                ` : `
                    <button class="nav-btn" onclick="navigateToSection('welcome')">
                        <span class="material-icons">home</span>
                        Voltar ao Início
                    </button>
                `}
                
                <span class="section-progress">
                    ${currentIndex + 1} de ${this.sections.sections.length}
                </span>
                
                ${nextSection ? `
                    <button class="nav-btn" onclick="navigateToSection('${nextSection.id}')">
                        ${nextSection.title}
                        <span class="material-icons">arrow_forward</span>
                    </button>
                ` : `
                    <button class="nav-btn nav-btn--disabled">
                        <span class="material-icons">check_circle</span>
                        Concluído!
                    </button>
                `}
            </div>
        `;

        sectionElement.insertAdjacentHTML('beforeend', navigationHTML);
    }
}

// Global functions
function navigateToSection(sectionId) {
    app.navigateToSection(sectionId);
}

function copyCode(codeId) {
    app.enhancedCopyCode(codeId);
}

// Initialize the application
const app = new GuideApp();

// CSS for color swatches and UX improvements (added via JavaScript)
const style = document.createElement('style');
style.textContent = `
    .color-palette {
        margin: var(--space-16) 0;
    }
    
    .color-group {
        margin-bottom: var(--space-16);
    }
    
    .color-group h5 {
        margin-bottom: var(--space-8);
        font-size: var(--font-size-sm);
        color: var(--color-text-secondary);
    }
    
    .color-swatches {
        display: flex;
        gap: var(--space-8);
    }
    
    .color-swatch {
        width: 40px;
        height: 40px;
        border-radius: var(--radius-base);
        border: 1px solid var(--color-border);
        cursor: pointer;
        transition: transform var(--duration-fast) var(--ease-standard);
    }
    
    .color-swatch:hover {
        transform: scale(1.1);
    }
    
    .concept-card,
    .project-card {
        margin-bottom: var(--space-24);
        padding: var(--space-16);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-base);
        background: var(--color-bg-1);
    }
    
    .setup-step {
        margin-bottom: var(--space-24);
    }
    
    .progress-checklist {
        margin: var(--space-16) 0;
    }

    /* UX Improvements */
    
    /* Toast Notifications */
    .toast {
        position: fixed;
        top: 20px;
        right: 20px;
        min-width: 300px;
        max-width: 500px;
        padding: 16px;
        border-radius: var(--radius-base);
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-lg);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        transform: translateX(100%);
        opacity: 0;
        transition: all 0.3s ease-in-out;
        z-index: 1000;
    }

    .toast--visible {
        transform: translateX(0);
        opacity: 1;
    }

    .toast--success {
        border-color: var(--color-success);
        background: rgba(var(--color-success-rgb), 0.1);
    }

    .toast--error {
        border-color: var(--color-error);
        background: rgba(var(--color-error-rgb), 0.1);
    }

    .toast--warning {
        border-color: var(--color-warning);
        background: rgba(var(--color-warning-rgb), 0.1);
    }

    .toast--info {
        border-color: var(--color-primary);
        background: rgba(var(--color-teal-500-rgb), 0.1);
    }

    .toast__message {
        flex: 1;
        font-size: var(--font-size-sm);
        color: var(--color-text);
    }

    .toast__close {
        background: none;
        border: none;
        color: var(--color-text-secondary);
        cursor: pointer;
        padding: 4px;
        border-radius: var(--radius-sm);
        transition: background-color 0.2s ease;
    }

    .toast__close:hover {
        background: rgba(var(--color-text-secondary), 0.1);
    }

    .toast__close .material-icons {
        font-size: 18px;
    }

    /* Visited sections indicator */
    .nav-link.visited {
        position: relative;
    }

    .nav-link.visited::after {
        content: '✓';
        position: absolute;
        right: 8px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--color-success);
        font-size: 12px;
        font-weight: bold;
    }

    .nav-link.active.visited::after {
        color: var(--color-btn-primary-text);
    }

    /* Enhanced search results */
    .search-no-results {
        padding: 20px;
        text-align: center;
        color: var(--color-text-secondary);
        font-style: italic;
    }

    .search-result mark {
        background: var(--color-warning);
        color: var(--color-text);
        padding: 1px 2px;
        border-radius: 2px;
    }

    /* Better loading states */
    .loading {
        position: relative;
        opacity: 0.7;
        pointer-events: none;
    }

    .loading::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 20px;
        height: 20px;
        margin: -10px 0 0 -10px;
        border: 2px solid var(--color-border);
        border-top: 2px solid var(--color-primary);
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }

    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }

    /* Enhanced progress bar */
    .progress-bar {
        position: relative;
        overflow: hidden;
    }

    .progress-fill {
        transition: width 0.5s ease-in-out;
        position: relative;
    }

    .progress-fill::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.3),
            transparent
        );
        animation: shimmer 2s infinite;
    }

    @keyframes shimmer {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
    }

    /* Smooth section transitions */
    .content-section {
        transition: opacity 0.3s ease-in-out, transform 0.3s ease-in-out;
        transform: translateY(0);
    }

    .content-section.hidden {
        display: none !important;
        opacity: 0;
        transform: translateY(20px);
        pointer-events: none;
    }

    /* Enhanced welcome section */
    .welcome-section {
        transition: opacity 0.3s ease-in-out, transform 0.3s ease-in-out;
    }

    .welcome-section.hidden {
        display: none !important;
        opacity: 0;
        transform: translateY(-20px);
        pointer-events: none;
    }

    /* Welcome stats */
    .welcome-stats {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
        margin: 24px 0;
        padding: 20px;
        background: var(--color-bg-2);
        border-radius: var(--radius-base);
        border: 1px solid var(--color-border);
    }

    .stat-item {
        text-align: center;
    }

    .stat-number {
        display: block;
        font-size: var(--font-size-3xl);
        font-weight: var(--font-weight-bold);
        color: var(--color-primary);
        line-height: 1.2;
    }

    .stat-label {
        display: block;
        font-size: var(--font-size-sm);
        color: var(--color-text-secondary);
        margin-top: 4px;
    }

    @media (max-width: 768px) {
        .welcome-stats {
            grid-template-columns: 1fr;
            gap: 16px;
        }
    }

    /* Clear progress button */
    .clear-progress-btn {
        margin-top: 16px !important;
        background: var(--color-error) !important;
        color: white !important;
        border-color: var(--color-error) !important;
        width: auto !important;
        align-self: center;
        font-size: var(--font-size-sm) !important;
        padding: 8px 16px !important;
        transition: all 0.2s ease;
    }

    .clear-progress-btn:hover {
        background: rgba(var(--color-error-rgb), 0.8) !important;
        transform: translateY(-1px);
        box-shadow: var(--shadow-md);
    }

    .clear-progress-btn:active {
        transform: translateY(0);
    }

    .welcome-actions {
        display: flex;
        flex-direction: column;
        gap: 12px;
        align-items: center;
    }

    .welcome-actions .btn--lg {
        margin: 0;
    }

    /* Navigation arrows */
    .section-navigation {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 32px;
        padding-top: 24px;
        border-top: 1px solid var(--color-border);
    }

    .nav-btn {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 12px 20px;
        background: var(--color-secondary);
        color: var(--color-text);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-base);
        text-decoration: none;
        font-size: var(--font-size-sm);
        font-weight: var(--font-weight-medium);
        transition: all 0.2s ease;
        cursor: pointer;
    }

    .nav-btn:hover {
        background: var(--color-secondary-hover);
        transform: translateY(-2px);
        box-shadow: var(--shadow-md);
    }

    .nav-btn--disabled {
        opacity: 0.5;
        cursor: not-allowed;
        pointer-events: none;
    }

    .section-progress {
        font-size: var(--font-size-sm);
        color: var(--color-text-secondary);
        background: var(--color-bg-1);
        padding: 8px 16px;
        border-radius: var(--radius-base);
        border: 1px solid var(--color-border);
    }

    /* Keyboard navigation hints */
    .keyboard-hint {
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-base);
        padding: 8px 16px;
        font-size: var(--font-size-xs);
        color: var(--color-text-secondary);
        z-index: 100;
        opacity: 0;
        transition: opacity 0.3s ease;
    }

    .keyboard-hint.visible {
        opacity: 1;
    }

    .kbd {
        background: var(--color-border);
        border-radius: 3px;
        padding: 2px 6px;
        margin: 0 2px;
        font-family: var(--font-family-mono);
        font-size: var(--font-size-xs);
    }

    /* Mobile responsive improvements */
    @media (max-width: 768px) {
        .toast {
            right: 10px;
            left: 10px;
            min-width: unset;
        }
    }

    /* Better focus states */
    .nav-link:focus-visible,
    .btn:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: 2px;
    }

    /* Scroll indicator */
    .scroll-indicator {
        position: fixed;
        top: 0;
        left: 0;
        width: 0;
        height: 3px;
        background: var(--color-primary);
        z-index: 1000;
        transition: width 0.1s ease;
    }
`;
document.head.appendChild(style);