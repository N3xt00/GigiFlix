# Streaming Platform Premium

Projeto: plataforma de streaming de vídeo premium (inspirada na navegação Netflix + catálogo WatchSeries), construída com Next.js App Router, React 18, TypeScript, Tailwind CSS, Supabase (Auth + PostgreSQL + RLS), TMDB API, HLS.js, Vitest + React Testing Library + Playwright. Deploy na Vercel.

## Stack

- **Framework:** Next.js 14.2.15 (App Router, Server Components default)
- **React:** 18.3.1
- **Styling:** Tailwind CSS 3.4.11, shadcn/ui primitives
- **Auth/DB:** Supabase (@supabase/supabase-js 2.45.4, @supabase/ssr 0.4.0) com RLS
- **Catálogo:** TMDB API (proxy server-side, cache 5 min)
- **Vídeo:** HLS.js 1.5.19 + HTML5 video; VideoProvider interface abstrai fontes
- **Testes:** Vitest 2.0.5 + React Testing Library 16 + Playwright 1.46
- **Ícones:** Lucide React 0.441.0
- **Deploy:** Vercel

## Estrutura de diretórios

```
src/
  app/                    # App Router (Server Components por padrão)
    layout.tsx            # Root layout, Inter font, metadados globais
    page.tsx              # Homepage (hero + seções)
    globals.css           # CSS design tokens + Tailwind base
    sitemap.ts            # Sitemap XML
    robots.ts             # Robots.txt
    movies/page.tsx       # Catálogo filmes (server)
    series/page.tsx       # Catálogo séries (server)
    movies/[id]/page.tsx  # Detalhe filme (server + metadata)
    series/[id]/page.tsx  # Detalhe série (server + metadata, temporadas)
    search/page.tsx       # Busca global (server)
    watch/[contentId]/page.tsx  # Player de vídeo (server)
    favorites/page.tsx    # Favoritos (server wrapper)
    history/page.tsx      # Histórico (server wrapper)
    profile/page.tsx      # Perfil (client)
    login/page.tsx        # Login (client)
    signup/page.tsx       # Cadastro (client)
    api/search/route.ts   # Proxy busca TMDB
    api/tmdb/route.ts     # Proxy TMDB
  components/
    layout/header.tsx     # Header fixo, busca, mobile menu
    layout/footer.tsx     # Rodapé
    navigation/nav-links.tsx   # Links desktop
    navigation/mobile-menu.tsx # Menu drawer mobile
    hero/hero.tsx         # Hero cinemático (TMDB backdrop)
    catalog/section.tsx   # Wrapper de seção de catálogo
    catalog/movie-card.tsx  # Card de filme (pôster 2:3, avaliação real TMDB)
    catalog/series-card.tsx # Card de série
    carousel/carousel.tsx # Carrossel horizontal (scroll, drag, teclado)
    carousel/carousel-arrow.tsx # Seta de navegação
    details/movie-details.tsx # Conteúdo detalhe filme
    details/series-details.tsx # Conteúdo detalhe série
    details/seasons-selector.tsx # Seletor de temporadas (sem recarregar)
    details/episodes-list.tsx   # Lista de episódios
    player/video-player.tsx     # Player HLS.js/HTML5 com controles
    search/search-input.tsx     # Input busca com debounce (300ms)
    search/suggestions.tsx      # Lista de sugestões
    favorites/favorites-client.tsx # Grid de favoritos (client)
    history/history-client.tsx   # Lista histórico (client)
  config/
    design-tokens.ts      # Tokens de cor, tipografia, raios, sombras
    tmdb.ts               # Config TMDB (base URL, tamanhos de imagem)
    supabase.ts           # Config Supabase (URL, chaves)
  hooks/
    use-search.ts         # Busca debounced (300ms)
    use-favorites.ts      # Favoritos (carregar/adicionar/remover)
    use-watch-history.ts  # Histórico de exibição
  lib/
    utils.ts              # cn() helper (clsx + tailwind-merge)
    validators.ts         # Schemas Zod (querySchema, contentIdSchema)
    video-provider.ts     # Interfaces VideoSource / VideoProvider
  services/
    supabase/server.ts    # Cliente Supabase (server, service role)
    supabase/browser.ts   # Cliente Supabase (browser, anon key)
    supabase/middleware.ts# Middleware auth (protege /profile, /favorites, /history)
    tmdb/client.ts        # Cliente TMDB fetch
    tmdb/cache.ts         # Cache em memória (server-side, 5 min TTL)
    video/playback.ts     # save/get progresso de reprodução
    video/superflix-provider.ts # SuperflixProvider (desabilitado por padrão)
    video/test-provider.ts  # TestVideoProvider (fontes de teste licenciadas)
  types/
    supabase.ts           # Tipos do banco Supabase
    tmdb.ts               # Tipos TMDB

supabase/
  migrations/001_initial.sql  # 5 tabelas + RLS (auth.uid() = user_id)

tests/
  unit/                   # Vitest + RTL (49 testes, 11 arquivos)
  e2e/                    # Playwright (20 testes, 5 arquivos)
```

## Variáveis de ambiente (.env.local)

Copie `.env.example` para `.env.local` e preencha com credenciais reais:

```
TMDB_API_KEY=sua_chave_tmdb
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anon
SUPABASE_SERVICE_ROLE_KEY=sua_chave_service_role
SUPERFLIX_API_BASE_URL=      # vazio = desabilitado
SUPERFLIX_API_KEY=           # vazio = desabilitado
NEXTAUTH_SECRET=seu_secret
```

## Comandos disponíveis

```bash
npm run dev           # Servidor de desenvolvimento (localhost:3000)
npm run build         # Build de produção (Next.js)
npm run start         # Servidor de produção
npm run lint          # ESLint
npm run test:unit     # Vitest (testes unitários)
npm run test:e2e      # Playwright (testes E2E)
npm run test          # Unitários + E2E
```

## Arquitetura de vídeo (provider-independent)

`VideoProvider` interface (`src/lib/video-provider.ts`):

- `name: string`
- `isAvailable(): boolean`
- `getVideoUrl(contentId, options?): Promise<VideoSource | null>`
  - `options` aceita `episodeId`, `seasonNumber`, `episodeNumber`, `contentType`

Provedores implementados:

- **SuperflixProvider** (`src/services/video/superflix-provider.ts`) — `enabled = true` apenas quando `SUPERFLIX_API_BASE_URL` está definido. Usa a documentação real da SuperflixAPI (`https://superflixapi.boats`): `/filme/{id}` para filmes, `/serie/{id}` ou `/serie/{id}/{temporada}/{episodio}` para séries. Não requer autenticação (sem `SUPERFLIX_API_KEY`). Retorna `VideoSource` com `type: 'iframe'` — o player renderiza um `<iframe>`. Desabilitado por padrão (fallback para o provedor de teste).
- **TestVideoProvider** (`src/services/video/test-provider.ts`) — `isAvailable() = true`, retorna fonte MP4 de teste licenciada. Usado enquanto o Superflix não está configurado.

O player (`src/components/player/video-player.tsx`) renderiza `<video>` para hls/mp4/dash e `<iframe>` para fontes do tipo `iframe`.

## Autenticação e RLS

- Supabase Auth com email/senha (cadastro, login, logout)
- Middleware protege rotas `/profile`, `/favorites`, `/history` (redireciona para `/login` se não autenticado)
- Rotas `/login`, `/signup` redirecionam autenticados para `/`
- Visitantes navegam pelo catálogo sem cadastro; favoritos/histórico/progresso exigem auth
- 5 tabelas com RLS: `profiles`, `favorites`, `watch_history`, `playback_progress`, `user_preferences`
- Todas as políticas RLS: `auth.uid() = user_id` (isolamento por usuário)

## Testes

- **Unitários (Vitest + RTL):** 49 testes em 11 arquivos — validadores, design tokens, cliente TMDB, header, hero, carousel, cards, Superflix disabled error, busca debounced, favoritos, RLS, provedores de vídeo
- **E2E (Playwright):** 20 testes em 5 arquivos — homepage, catálogo, detalhes, busca, player, auth (chromium + mobile/Pixel 7)

## Documentação relacionada

- `docs/superpowers/specs/2026-11-26-streaming-platform-design.md` — design document aprovado
- `docs/superpowers/plans/2026-11-26-streaming-platform.md` — plano de implementação (TDD, 20 tarefas)
- `.env.example` — placeholders de variáveis de ambiente

## Decisões em aberto

- Fontes de vídeo de teste licenciadas são usadas para o player funcionar hoje (provedor `test`).
- SuperflixAPI agora tem um provider implementado (`src/services/video/superflix-provider.ts`) mas está **desabilitado por padrão**. Para habilitar: preencha `SUPERFLIX_API_BASE_URL` e `SUPERFLIX_API_KEY` no `.env.local` (documentação: https://superflixapi.lat/docs). A watch page (`src/app/watch/[contentId]/page.tsx`) faz fallback automático para o provedor de teste quando o Superflix não está disponível.
- Se a SuperflixAPI retornar streams DASH, o player já tem branch condicional para DASH (`src/components/player/video-player.tsx`) com `dashjs` instalado como dependência.
