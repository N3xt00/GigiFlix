# Streaming Platform Premium

Plataforma de streaming de vídeo premium, minimalista e cinematográfica, inspirada na navegação da Netflix e na organização de catálogo do WatchSeries. Dados reais da TMDB, autenticação com Supabase, favoritos/histórico/progresso persistidos, player de vídeo com suporte a HLS.js, busca com debounce, SEO completo, testes unitários (Vitest) e E2E (Playwright).

## Tech Stack

| Camada | Tecnologia |
|--------|-----------|
| Framework | Next.js 14.2.15 (App Router) |
| React | 18.3.1 |
| Estilização | Tailwind CSS 3.4.11, shadcn/ui |
| Autenticação/BD | Supabase Auth + PostgreSQL + RLS |
| Catálogo | TMDB API |
| Vídeo | HLS.js + HTML5 video |
| Ícones | Lucide React |
| Testes | Vitest + React Testing Library + Playwright |
| Deploy | Vercel |

## Funcionalidades

- **Homepage:** hero cinemático com backdrop TMDB + seções em carrossel
- **Catálogos:** filmes e séries com navegação, carregamento server-side
- **Detalhes:** páginas de filme e série com elenco, trailer, produções similares; séries com seletor de temporadas/episódios sem recarregar
- **Busca global:** com debounce (300ms), sugestões, teclado, histórico
- **Player de vídeo:** play/pause, volume, mute, tela cheia, barra de progresso, tela cheia, auto-save de progresso
- **Autenticação:** cadastro, login, logout, recuperação de senha (Supabase)
- **Favoritos:** adicionar/remover, persistido por usuário (RLS)
- **Histórico:** lista de títulos assistidos com datas
- **Progresso:** resume reprodução do ponto onde parou
- **SEO:** metadados dinâmicos por rota, sitemap.xml, robots.txt, Open Graph
- **Responsivo:** mobile/tablet/desktop, sem overflow horizontal
- **Visitantes:** navegam pelo catálogo sem cadastro; apenas favoritos/histórico exigem login

## Começando

### Pré-requisitos

- Node.js 20+ (recomendado 26.x LTS)
- Conta TMDB (api.themoviedb.org) — para API key
- Conta Supabase (supabase.com) — para Auth + PostgreSQL

### Instalação

```bash
# Instalar dependências
npm install

# Copiar variáveis de ambiente
cp .env.example .env.local

# Editar .env.local com suas credenciais reais
# TMDB_API_KEY, NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY

# Iniciar servidor de desenvolvimento
npm run dev
```

Acesse http://localhost:3000

### Banco de dados (Supabase)

Aplique a migração inicial no seu projeto Supabase:

```sql
-- supabase/migrations/001_initial.sql
```

Cria 5 tabelas com RLS: `profiles`, `favorites`, `watch_history`, `playback_progress`, `user_preferences`.

## Scripts

```bash
npm run dev          # Servidor de desenvolvimento
npm run build        # Build de produção
npm run start        # Servidor de produção (após build)
npm run lint         # ESLint
npm run test:unit    # Testes unitários (Vitest)
npm run test:e2e     # Testes E2E (Playwright)
npm run test         # Unitários + E2E
```

## Testes

- **Unitários:** 49 testes, 11 arquivos — cobrem validadores, tokens de design, cliente TMDB, header, hero, carousel, cards, provedor Superflix (desabilitado), busca debounced, favoritos, políticas RLS
- **E2E:** 20 testes, 5 arquivos (chromium desktop + mobile Pixel 7) — homepage, catálogo, detalhes, busca, player, auth

```bash
npm run test:unit    # Apenas unitários
npm run test:e2e     # Apenas E2E (requer servidor dev rodando)
npm run test         # Ambos
```

## Estrutura de pastas

```
src/app/           # App Router (Server Components por padrão)
src/components/    # Componentes React (client onde há interatividade)
src/config/        # Tokens de design, config TMDB/Supabase
src/hooks/         # Hooks personalizados (busca, favoritos, histórico)
src/lib/           # Utilitários (cn, validadores Zod, interfaces de vídeo)
src/services/      # Camada de serviço (Supabase, TMDB, vídeo/playback)
src/types/         # Tipos TypeScript compartilhados
supabase/          # Migrações SQL do banco
tests/             # Testes unitários e E2E
```

## Provedores de vídeo

A plataforma abstrai fontes de vídeo através da interface `VideoProvider`:

- **SuperflixProvider** — desabilitado por padrão (documentação da SuperflixAPI retornou 403). Pronto para wiring assim que docs/credenciais forem liberadas.
- **TestVideoProvider** — ativo por padrão, retorna fonte de vídeo de teste licenciada (MP4).

Não são presumidos endpoints nem parâmetros da SuperflixAPI. O adaptador lança um erro descritivo se chamado enquanto desabilitado.

## Segurança

- RLS ativo em todas as 5 tabelas: `auth.uid() = user_id`
- Chaves de API TMDB e Supabase service role apenas no servidor
- Middleware protege rotas `/profile`, `/favorites`, `/history`
- Visitantes navegam livremente; apenas gravações de dados de usuário exigem auth
- Nenhum token privado armazenado no navegador

## Deploy na Vercel

1. Conecte o repositório ao Vercel
2. Adicione as variáveis de ambiente no painel do Vercel (mesmas do `.env.example`)
3. Implante — Next.js é detectado automaticamente
4. Configure o banco Supabase e aplique a migração `001_initial.sql`

## Documentação adicional

- `CLAUDE.md` — instruções para Claude Code (estrutura, comandos, decisões)
- `docs/superpowers/specs/2026-11-26-streaming-platform-design.md` — design document
- `docs/superpowers/plans/2026-11-26-streaming-platform.md` — plano de implementação (20 tarefas TDD)
- `.env.example` — placeholders de variáveis de ambiente

## Licença

Privado — projeto de portfólio.