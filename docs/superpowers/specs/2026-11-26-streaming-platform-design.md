# Design Document — Plataforma de Streaming Premium

**Data:** 2026-11-26  
**Status:** Pendente de aprovação do parceiro  
**Local:** `docs/superpowers/specs/2026-11-26-streaming-platform-design.md`

---

## 1. Intenção e por quê

Construir uma plataforma de streaming de vídeo real (não demo visual), com identidade visual própria, minimalista e cinematográfica, inspirada na navegação da Netflix e na organização de catálogo do WatchSeries. O usuário quer algo funcional, com dados reais da TMDB, autenticação real (Supabase), favoritos/histórico persistidos, player de vídeo com fonte autorizada (SuperflixAPI) e deploy na Vercel.

Serve como produto de portfólio e como base operacional futura; o parceiro tem credenciais TMDB e Supabase prontas e deseja a SuperflixAPI como fonte de vídeo.

---

## 2. Metas, não-metas e anti-metas

**Metas (critérios de aceitação):**
- Homepage funcional com hero dinâmico (TMDB) + 14 seções em carrossel independente.
- Catálogos navegáveis de filmes e séries com filtros (gênero, ano, popularidade, avaliação, lançamento), busca, ordenação, paginação, loading, estado vazio e tratamento de erros.
- Páginas de detalhes funcionais (filme e série), com elenco, trailer, produções semelhantes; séries com seletor de temporadas/episódios sem recarregar a página.
- Pesquisa global com debounce, sugestões, teclado, histórico.
- Player de vídeo mínimo funcional (play/pause, volume, mute, tela cheia, progresso, qualidade, legendas, áudio, próximo/anterior, loading, retry, erro).
- Autenticação Supabase (cadastro, login, logout, recuperação de senha) com RLS; visitantes navegam sem cadastro.
- Favoritos, histórico e progresso de reprodução persistidos por usuário.
- Layout responsivo (mobile/tablet/desktop), sem overflow horizontal.
- SEO: metadados dinâmicos, sitemap, robots.txt, Open Graph, URLs amigáveis.
- Testes: Vitest, React Testing Library, Playwright.
- Documentação: CLAUDE.md, README.md, .env.example.
- Nenhum botão sem função; nenhuma página vazia; nenhum dado fictício como conteúdo definitivo; nenhum endpoint inventado.

**Não-metas:**
- Não reproduzir logotipos/marca de terceiros.
- Não colocar anúncios no player.
- Não contornar DRM, autenticação ou restrições de acesso de provedores de vídeo.

**Anti-metas (fariam o projeto falhar mesmo que tecnicamente funcione):**
- Simular integrações TMDB/Supabase/Superflix como se fossem reais.
- Usar dados fictícios como conteúdo definitivo.
- Deixar erros de TypeScript ou do navegador ignorados.
- Comprometer responsividade.

---

## 3. Restrições

- Stack fixa: Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui, Lucide React, Supabase (Auth + PostgreSQL + RLS), TMDB API, Vercel, Vitest + RTL + Playwright.
- Documentação SuperflixAPI inacessível (403 Forbidden) → adaptador `SuperflixProvider` fica **desabilitado por padrão**, com interface pronta para wiring assim que docs/credenciais forem liberadas. Player usa fontes de vídeo licenciadas para testes enquanto isso.
- Não inventar endpoints nem parâmetros da SuperflixAPI.
- Não armazenar tokens privados no navegador.
- Não permitir acesso arbitrário a URLs internas.
- Trabalhar diretamente na pasta atual (início do zero, não há projeto existente).

---

## 4. Abordagens consideradas

### Abordagem A — Next.js + Supabase + TMDB + Superflix (escolhida)
Usar a stack prescrita na especificação. TMDB para metadados de catálogo, Supabase para auth/dados do usuário, SuperflixAPI para fontes de vídeo (via adaptador desabilitado até docs liberadas).

**Vantagens:** atende exatamente ao pedido do parceiro; dados reais da TMDB; autenticação real; player pronto para ligar a fonte quando a documentação estiver disponível.  
**Desvantagens:** player não reproduz vídeo real até o adaptador Superflix ser configurado com credenciais válidas (mitigado com fontes de teste licenciadas).

### Abordagem B — Next.js + TMDB apenas, player com vídeo de teste estático
Mesma stack, mas sem Supabase nem Superflix. Catálogo e navegação funcionam; player reproduz um arquivo de vídeo fixo.

**Vantagens:** mais rápido de entregar, sem dependência externa de vídeo.  
**Desvantagens:** não atende ao requisito de autenticação, favoritos/história persistidos, nem à fonte SuperflixAPI solicitada. Descartada.

### Abordagem C — Next.js + backend próprio (Node/PostgreSQL) em vez de Supabase
Substituir Supabase por API própria.

**Vantagens:** controle total.  
**Desvantagens:** foge da stack prescrita, mais trabalho, não traz benefício claro. Descartada.

**Decisão:** Abordagem A. A especificação já define a stack; as únicas variações são o estado do adaptador Superflix (desabilitado até docs liberadas) e o uso de fontes de teste para o player funcionar hoje.

---

## 5. Como será construído (decisões tomadas)

### Arquitetura geral
Next.js App Router com Server Components por padrão, Client Components onde há interatividade (carrosséis, player, busca, auth). Módulos independentes sob `src/` conforme estrutura sugerida na especificação.

### Camada de vídeo (independente de provedor)
- `src/providers/video/interfaces/VideoProvider.ts` — interface: listar fontes autorizadas, normalizar resposta, validar formatos, idiomas, qualidades, erros padronizados, seleção de fonte.
- `src/providers/video/adapters/SuperflixProvider.ts` — adaptador opcional, **desabilitado por padrão** (exporta `enabled = false` e lançam erro descritivo se chamado sem configuração). Não presume endpoints nem parâmetros. Estrutura pronta para receber `baseUrl`, `apiKey`, endpoints e mapeamento de resposta assim que a documentação estiver disponível.
- `src/services/playback/` — orquestra o provedor ativo e expõe fontes para o player.
- Player em `src/components/player/` com HTML5 Video + HLS.js (quando necessário), controles mínimos que aparecem na interação e somem após inatividade, respeitando `prefers-reduced-motion`.

### Fontes de vídeo para teste
Vídeos curtos licenciados/domínio público (ex. Big Buck Bunny ou similares hospedados em CDN confiável) usados enquanto o adaptador Superflix não estiver configurado. Nunca apresentados como conteúdo definitivo.

### Catálogo (TMDB)
- Serviço em `src/services/tmdb/` com cliente fetch centralizado, cache em memória (server-side) e revalidação; nunca uma requisição por card — endpoints de lista são usados diretamente.
- Páginas: `/movies`, `/series`, `/movies/[id]`, `/series/[id]`, `/search`, `/watch/[type]/[id]`, `/favorites`, `/history`, `/profile`.

### Autenticação e dados de usuário (Supabase)
- `src/services/supabase/` com cliente Server + cliente Browser.
- Tabelas: `profiles`, `favorites`, `watch_history`, `playback_progress`, `user_preferences` com chaves estrangeiras, índices, constraints, timestamps e RLS. Cada usuário acessa somente seus dados.
- Visitantes navegam sem cadastro; favoritos/histórico/progresso só persistem para autenticados (visitantes podem usar `localStorage` opcional).

### Design system
CSS variables (tokens de cor, tipografia, espaçamentos, bordas, raios, sombras, transições, breakpoints) + Tailwind. Paleta oficial da especificação. Fonte Inter. Ícones Lucide outline. Animações 150–250ms, respeitando `prefers-reduced-motion`.

### Responsividade
Mobile (≤640px), Tablet (641–1024px), Desktop (>1024px). Desktop-first visual, mobile não negligenciado. Sem overflow horizontal.

### SEO
Metadados dinâmicos por rota, `sitemap.xml`, `robots.txt`, Open Graph, URLs amigáveis, `next/image` com domínios da TMDB configurados.

### Testes
Vitest (unitário), React Testing Library (componentes), Playwright (E2E: navegação, catálogo, detalhes, busca, player, auth).

### Segurança
Validação de entradas, rotas privadas protegidas, chaves de API só no servidor, validação de URLs de provedores, HTTPS, CORS correto no Supabase, RLS ativo.

---

## 6. O que fica a cargo do construtor (decisões em aberto)

1. **Credenciais reais de TMDB e Supabase:** o parceiro as tem, mas ainda não foram informadas. As variáveis de ambiente ficarão em `.env.example` com placeholders; a conexão real será feita quando o parceiro fornecer os valores.
2. **Documentação da SuperflixAPI:** inacessível (403). O adaptador fica desabilitado e documentado com o que falta confirmar (endpoints, parâmetros, autenticação, formato de resposta, autorização de reprodução). Quando o parceiro liberar a documentação ou credenciais, o adaptador é implementado de fato.
3. **Fontes de vídeo licenciadas para testes:** escolher URLs estáveis de vídeo curto (domínio público/licenciado) para o player funcionar hoje.
4. **Nome da marca/logotipo:** a especificação pede identidade própria e proíbe marcas de terceiros; o parceiro ainda não definiu nome/marca própria. Vou usar um logotipo minimalista baseado em texto (sem imitar terceiros), ajustável depois.

---

## 7. Próximo passo

Com a aprovação deste design, invoco `superpowers:writing-plans` para gerar o plano de execução faseado (planejamento → configuração → design system → páginas → integrações → testes → finalização) e só então começo a escrever código.

---

Aprova este design? Se houver algo a ajustar (escopo, prioridade, decisões em aberto), fale agora que ajusto antes de avançar.
