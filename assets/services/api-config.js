// ============================================================================
// Gigiflix — Configuração de APIs (pronta para integração)
// ============================================================================
// Copie este arquivo para api-config.local.js e insira suas próprias chaves
// se quiser sobrepor os valores abaixo sem alterar este arquivo.
// ============================================================================

export const API_CONFIG = {
  // ── The Movie Database (TMDB) ──
  // Chave pública descoberta no cliente original do cinelite.st
  // (exposta no frontend; apenas para referência/development)
  tmdb: {
    baseUrl: 'https://api.themoviedb.org/',
    // ATENÇÃO: esta chave é pública no frontend do site original.
    // Para produção, obtenha sua própria chave em https://www.themoviedb.org/settings/api
    apiKey: 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzOGM0YzYxYzMwMGFjMDgwMjJkNDMxOTBmMzQ1N2MwNyIsIm5iZiI6MTc5NTYxODcxNi4yODYsInN1YiI6IjZiMDZmNzljZTEwMTc5ZTE3YzM0Zjk4NCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.KVJ4wd9JKmqROcliyQ35iI-nCYIZ57U459qTmH8UI4I',
    imageBaseUrl: 'https://image.tmdb.org/t/p',
    // Tamanhos de imagem suportados pelo TMDB
    posterSizes: ['w92', 'w154', 'w185', 'w342', 'w500', 'w780', 'original'],
    backdropSizes: ['w300', 'w780', 'w1280', 'original'],
    profileSizes: ['w45', 'w185', 'h632', 'original'],
    logoSizes: ['w45', 'w92', 'w154', 'w185', 'w300', 'w500', 'original'],
    // Tamanho padrão usado pelo site original no hero
    defaultPosterSize: 'w780',
    defaultBackdropSize: 'w1280',
  },

  // ── Backends próprios do site original (descobertos via RE) ──
  // Documentados aqui apenas como referência do que o site original consumia.
  // Não hospedamos nem reproduzimos esses serviços.
  backends: {
    cineBackend: 'https://api.mycinebackendfuckoff.site',
    cineBackendAlt: 'https://api.cinelite.xyz',
    similarEndpoint: '/similar',
    embedPlayer: 'https://embed.cinelite.xyz/',
    embedPlayerAlt: 'https://embed.cinelite.wtf/',
  },

  // ── Serviços de autenticação / sincronização ──
  auth: {
    trakt: {
      api: 'https://api.trakt.tv',
      auth: 'https://auth.trakt.tv',
    },
    simkl: {
      api: 'https://api.simkl.com',
      images: 'https://simkl.in',
    },
  },

  // ── Proxy (referência) ──
  proxy: 'https://proxy.imaloneinthisleavemealone.world',

  // ── Configurações gerais ──
  site: {
    name: 'Gigiflix',
    domain: 'https://gigiflix.xyz',
  },
};

export default API_CONFIG;
