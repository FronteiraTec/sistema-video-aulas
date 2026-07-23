# Aula — Plataforma de cursos online

Front-end estático de uma plataforma de cursos em vídeo (LMS), construído em React + Vite
e publicado no GitHub Pages.

**Não há back-end, autenticação real nem API.** Todo o conteúdo vem de arquivos JSON em
`src/mocks/`, servidos por uma camada de serviços que simula latência de rede — o que dá
às telas um ciclo de vida realista de carregamento, sucesso, vazio e erro.

## Stack

| Camada | Escolha |
| --- | --- |
| Build | Vite 8 + React 19 (React Compiler ativo) |
| UI | Material UI 9 com tema próprio (claro/escuro) |
| Rotas | React Router 7 (`HashRouter`) |
| Animação | Framer Motion |
| Gráficos | Recharts |
| Ícones | React Icons (Lucide) |
| Estilos | Tema MUI + `sx` e CSS Modules onde a estilização é estrutural |

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # gera dist/
npm run preview  # serve o build de produção
```

## Publicação no GitHub Pages

O workflow em `.github/workflows/deploy.yml` roda lint, build e publica `dist/` a cada
push na `main`. Para ativar: **Settings → Pages → Source: GitHub Actions**.

Dois detalhes importam para o site funcionar em um subdiretório:

- `vite.config.js` define `base: '/sistema-video-aulas/'` no build. Se o repositório tiver
  outro nome, ajuste a constante `REPO_NAME`.
- O app usa **`HashRouter`**. O GitHub Pages não tem fallback de servidor para rotas, então
  uma URL como `/cursos/c-1` retornaria 404 ao ser recarregada. Com hash (`#/cursos/c-1`)
  qualquer link compartilhado abre direto na página certa.

## Estrutura

```
src/
├── components/
│   ├── comments/    Comment (recursivo), CommentForm, CommentsSection
│   ├── common/      Surface, StatCard, ProgressBar/Card, Thumbnail, Breadcrumb,
│   │                CategoryChip, RichText, StaggerGroup, states/ (loading, vazio, erro)
│   ├── course/      VideoPlayer, CourseCard/Grid/Filters, LessonCard,
│   │                ModuleAccordion, CurriculumPanel, LessonAttachments
│   ├── dashboard/   WeeklyStudyChart, StudyHoursChart, CategoryBreakdown,
│   │                StudyCalendar, ActivityFeed, ContinueWatchingCard
│   ├── forum/       ForumCard, TopicPost, ForumSidebar
│   ├── home/        HeroBanner, CategoryGrid, CtaBanner
│   ├── layout/      Sidebar, Topbar, SearchBar, NotificationMenu, Logo
│   └── profile/     ProfileCard, CertificateCard
├── contexts/        ColorMode (tema), User (sessão simulada), Progress (aulas concluídas)
├── hooks/           useAsync, useThread, useInstantSearch, useDebouncedValue, useLocalStorage
├── layouts/         MainLayout (sidebar fixa + Drawer no mobile)
├── mocks/           courses, modules, lessons, comments, users, categories,
│                    forumTopics, forumReplies, forumCategories, stats, notifications
├── pages/           Home, Dashboard, Courses, CourseDetail, Lesson, MyLearning,
│                    Forum, ForumTopic, Profile, Settings, NotFound
├── routes/          Definição das rotas (lazy) e configuração da navegação
├── services/        db (normalização/índices), api (latência simulada),
│                    course/forum/user/searchService
├── styles/          tokens, theme (MUI), global.css
└── utils/           format, motion, thread, icons
```

## Decisões que valem uma nota

**Dados derivados são calculados, não escritos à mão.** `services/db.js` recalcula duração,
número de aulas e de módulos de cada curso a partir do currículo real, então o mock nunca
fica inconsistente com ele mesmo.

**O progresso é a fonte da verdade da interface.** `ProgressContext` guarda as aulas
concluídas (persistidas em `localStorage`) e todo indicador — card, anel, barra da sidebar,
estatística do dashboard — deriva dele. Marcar uma aula como concluída atualiza a
plataforma inteira na hora.

**Sem imagens externas.** Capas de curso são gradientes determinísticos com o ícone da
categoria; avatares são iniciais coloridas. O site funciona offline e nada quebra por CDN
indisponível.

**Animação por bloco, não por página.** Cada seção declara seu próprio `<StaggerGroup>`.
Um único container de stagger no topo da página propaga variantes por toda a árvore e o
atraso acumulado deixa o conteúdo mais abaixo preso em `opacity: 0`.

**Gráficos de série única.** Nos três gráficos do dashboard a cor não carrega identidade —
quem identifica cada barra é o rótulo. Isso evita uma paleta categórica que precisaria
passar por validação de daltonismo, e cada gráfico traz uma tabela equivalente recolhida
(“Ver dados em tabela”) para o dado não depender da leitura visual.

## Estados visuais

Todas as listas passam por `<AsyncBoundary>`, que resolve carregando → erro → vazio →
conteúdo. Para ver cada um sem mexer no código, use **Configurações → Modo demonstração**:

- **Simular conexão lenta** — segura as respostas por ~2s e exibe os esqueletos.
- **Simular falha de carregamento** — faz as consultas falharem e mostra o estado de erro
  com “Tentar novamente”.
- **Zerar meu progresso** — devolve os cursos ao estado inicial.

## Responsividade

Layout de três faixas: `xs` (coluna única, sidebar vira Drawer), `md` (grades de duas
colunas) e `lg+` (sidebar fixa recolhível e, na página de aula, o currículo em coluna
lateral fixa). A busca instantânea aceita `/` como atalho e navegação por teclado
(`↑` `↓` `Enter` `Esc`).

## Limitações conhecidas

Comentários, respostas do fórum e curtidas criados durante a navegação vivem apenas na
sessão — não há persistência entre recarregamentos, exceto o progresso das aulas e a
preferência de tema. O player não reproduz vídeo: a barra de progresso avança por um
contador, o suficiente para exercitar a marcação automática de aula concluída.
