// ============================================================================
// Gigiflix — Serviço TMDB (The Movie Database)
// ============================================================================
// Camada de serviço pronta para integração com a API pública do TMDB.
// Todas as funções usam fetch e retornam promises.
// Não são feitas chamadas de rede automaticamente — chame as funções nos
// componentes React quando necessário.
// ============================================================================

import API_CONFIG from './api-config.js';

const { tmdb } = API_CONFIG;

/**
 * Monta headers padrão para requisições TMDB
 */
function getHeaders() {
  return {
    accept: 'application/json',
    'Content-Type': 'application/json',
  };
}

/**
 * Monta URL completa de endpoint TMDB
 * @param {string} path - caminho da API (ex: '/trending/all/day')
 * @param {Object} params - parâmetros de query adicionais
 * @returns {string} URL completa
 */
function buildUrl(path, params = {}) {
  const url = new URL(`${tmdb.baseUrl}${path}`);
  url.searchParams.set('api_key', tmdb.apiKey);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.set(key, String(value));
    }
  });
  return url.toString();
}

/**
 * Tratamento padronizado de resposta JSON
 * @param {Response} response - resposta do fetch
 * @returns {Promise<any>} dados parseados
 */
async function handleResponse(response) {
  if (!response.ok) {
    const error = new Error(`TMDB API error: ${response.status} ${response.statusText}`);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

/**
 * Busca conteúdo em alta (trending) por dia
 * @param {'all'|'movie'|'tv'|'person'} type - tipo de conteúdo
 * @param {number} page - número da página
 * @returns {Promise<Object>} { results: Array, page, total_pages, total_results }
 */
export async function fetchTrending(type = 'all', page = 1) {
  const url = buildUrl(`/trending/${type}/day`, { page });
  const response = await fetch(url, { headers: getHeaders() });
  return handleResponse(response);
}

/**
 * Busca multi (filmes, séries de TV e pessoas)
 * @param {string} query - termo de busca
 * @param {number} page - número da página
 * @param {string} language - idioma (ex: 'pt-BR', 'en-US')
 * @returns {Promise<Object>} { results: Array, page, total_pages, total_results }
 */
export async function searchMulti(query, page = 1, language = 'en-US') {
  if (!query || !query.trim()) return { results: [], page: 1, total_pages: 0, total_results: 0 };
  const url = buildUrl('/search/multi', { query, page, language, include_adult: false });
  const response = await fetch(url, { headers: getHeaders() });
  return handleResponse(response);
}

/**
 * Busca apenas filmes
 * @param {string} query - termo de busca
 * @param {number} page - número da página
 * @param {string} language - idioma
 * @returns {Promise<Object>}
 */
export async function searchMovie(query, page = 1, language = 'en-US') {
  const url = buildUrl('/search/movie', { query, page, language, include_adult: false });
  const response = await fetch(url, { headers: getHeaders() });
  return handleResponse(response);
}

/**
 * Busca apenas séries de TV
 * @param {string} query - termo de busca
 * @param {number} page - número da página
 * @param {string} language - idioma
 * @returns {Promise<Object>}
 */
export async function searchTV(query, page = 1, language = 'en-US') {
  const url = buildUrl('/search/tv', { query, page, language, include_adult: false });
  const response = await fetch(url, { headers: getHeaders() });
  return handleResponse(response);
}

/**
 * Detalhes de um filme
 * @param {number|string} id - ID do filme no TMDB
 * @param {string} language - idioma
 * @returns {Promise<Object>}
 */
export async function getMovieDetails(id, language = 'en-US') {
  const url = buildUrl(`/movie/${id}`, { language });
  const response = await fetch(url, { headers: getHeaders() });
  return handleResponse(response);
}

/**
 * Detalhes de uma série de TV
 * @param {number|string} id - ID da série no TMDB
 * @param {string} language - idioma
 * @returns {Promise<Object>}
 */
export async function getTVDetails(id, language = 'en-US') {
  const url = buildUrl(`/tv/${id}`, { language });
  const response = await fetch(url, { headers: getHeaders() });
  return handleResponse(response);
}

/**
 * Detalhes genéricos de mídia (filme ou série)
 * @param {'movie'|'tv'} mediaType - tipo de mídia
 * @param {number|string} id - ID no TMDB
 * @param {string} language - idioma
 * @returns {Promise<Object>}
 */
export async function getMediaDetails(mediaType, id, language = 'en-US') {
  if (mediaType === 'tv') return getTVDetails(id, language);
  return getMovieDetails(id, language);
}

/**
 * Lista de gêneros de filme ou série
 * @param {'movie'|'tv'} type - tipo de mídia
 * @returns {Promise<Object>} { genres: Array<{id, name}> }
 */
export async function getGenreList(type = 'movie') {
  const url = buildUrl(`/genre/${type}/list`);
  const response = await fetch(url, { headers: getHeaders() });
  const data = await handleResponse(response);
  return { genres: data.genres || [] };
}

/**
 * Conteúdo similar a um filme ou série
 * @param {'movie'|'tv'} mediaType - tipo de mídia
 * @param {number|string} id - ID no TMDB
 * @param {number} page - número da página
 * @returns {Promise<Object>}
 */
export async function getSimilar(mediaType, id, page = 1) {
  const url = buildUrl(`/${mediaType}/${id}/similar`, { page });
  const response = await fetch(url, { headers: getHeaders() });
  return handleResponse(response);
}

/**
 * Créditos (elenco e equipe) de um filme ou série
 * @param {'movie'|'tv'} mediaType - tipo de mídia
 * @param {number|string} id - ID no TMDB
 * @returns {Promise<Object>}
 */
export async function getCredits(mediaType, id) {
  const url = buildUrl(`/${mediaType}/${id}/credits`);
  const response = await fetch(url, { headers: getHeaders() });
  return handleResponse(response);
}

/**
 * Provedores de streaming disponíveis para um filme/série
 * @param {'movie'|'tv'} mediaType - tipo de mídia
 * @param {number|string} id - ID no TMDB
 * @returns {Promise<Object>}
 */
export async function getWatchProviders(mediaType, id) {
  const url = buildUrl(`/${mediaType}/${id}/watch/providers`);
  const response = await fetch(url, { headers: getHeaders() });
  return handleResponse(response);
}

/**
 * Lista de filmes populares
 * @param {number} page - número da página
 * @param {string} language - idioma
 * @returns {Promise<Object>}
 */
export async function getPopularMovies(page = 1, language = 'en-US') {
  const url = buildUrl('/movie/popular', { page, language });
  const response = await fetch(url, { headers: getHeaders() });
  return handleResponse(response);
}

/**
 * Lista de filmes mais bem avaliados
 * @param {number} page - número da página
 * @param {string} language - idioma
 * @returns {Promise<Object>}
 */
export async function getTopRatedMovies(page = 1, language = 'en-US') {
  const url = buildUrl('/movie/top_rated', { page, language });
  const response = await fetch(url, { headers: getHeaders() });
  return handleResponse(response);
}

/**
 * Lista de séries de TV populares
 * @param {number} page - número da página
 * @param {string} language - idioma
 * @returns {Promise<Object>}
 */
export async function getPopularTV(page = 1, language = 'en-US') {
  const url = buildUrl('/tv/popular', { page, language });
  const response = await fetch(url, { headers: getHeaders() });
  return handleResponse(response);
}

/**
 * Lista de séries de TV mais bem avaliadas
 * @param {number} page - número da página
 * @param {string} language - idioma
 * @returns {Promise<Object>}
 */
export async function getTopRatedTV(page = 1, language = 'en-US') {
  const url = buildUrl('/tv/top_rated', { page, language });
  const response = await fetch(url, { headers: getHeaders() });
  return handleResponse(response);
}

/**
 * Descobrir conteúdo com filtros
 * @param {'movie'|'tv'} mediaType - tipo de mídia
 * @param {Object} filters - filtros (genre, year, rating, etc.)
 * @param {number} page - número da página
 * @returns {Promise<Object>}
 */
export async function discover(mediaType = 'movie', filters = {}, page = 1) {
  const url = buildUrl(`/discover/${mediaType}`, { page, ...filters });
  const response = await fetch(url, { headers: getHeaders() });
  return handleResponse(response);
}

/**
 * Monta URL completa de imagem do TMDB
 * @param {string|null|undefined} path - caminho da imagem (ex: '/abc123.jpg')
 * @param {string} size - tamanho (ex: 'w780', 'w1280', 'original')
 * @returns {string|null} URL completa ou null se não houver path
 */
export function getImageUrl(path, size = tmdb.defaultPosterSize) {
  if (!path) return null;
  // Remove barra inicial se houver (o TMDB espera o path com ou sem barra)
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${tmdb.imageBaseUrl}/${size}${cleanPath}`;
}

/**
 * Monta URL de backdrop (imagem de fundo)
 * @param {string|null|undefined} path - caminho da imagem
 * @param {string} size - tamanho (ex: 'w1280', 'original')
 * @returns {string|null}
 */
export function getBackdropUrl(path, size = tmdb.defaultBackdropSize) {
  return getImageUrl(path, size);
}

/**
 * Monta URL de poster
 * @param {string|null|undefined} path - caminho da imagem
 * @param {string} size - tamanho (ex: 'w780', 'w500')
 * @returns {string|null}
 */
export function getPosterUrl(path, size = tmdb.defaultPosterSize) {
  return getImageUrl(path, size);
}

/**
 * Normaliza um item de resultado TMDB para um formato comum usado pela UI
 * @param {Object} item - item bruto da API TMDB
 * @param {'movie'|'tv'} mediaType - tipo de mídia
 * @returns {Object} item normalizado
 */
export function normalizeMediaItem(item, mediaType = 'movie') {
  if (!item) return null;
  const isTv = mediaType === 'tv';
  return {
    id: item.id,
    mediaType: isTv ? 'tv' : 'movie',
    title: item.title || item.name || '',
    originalTitle: item.original_title || item.original_name || '',
    overview: item.overview || '',
    posterPath: item.poster_path,
    posterUrl: getPosterUrl(item.poster_path),
    backdropPath: item.backdrop_path,
    backdropUrl: getBackdropUrl(item.backdrop_path),
    releaseDate: item.release_date || item.first_air_date || '',
    voteAverage: item.vote_average || 0,
    voteCount: item.vote_count || 0,
    popularity: item.popularity || 0,
    genreIds: item.genre_ids || [],
    adult: item.adult || false,
    ...(isTv ? {
      episodeCount: item.number_of_episodes || 0,
      seasonCount: item.number_of_seasons || 0,
      status: item.status || '',
    } : {}),
    ...(!isTv ? {
      runtime: item.runtime || 0,
      budget: item.budget || 0,
      revenue: item.revenue || 0,
    } : {}),
  };
}

/**
 * Normaliza um array de resultados TMDB
 * @param {Array} results - array bruto da API
 * @param {'movie'|'tv'} mediaType - tipo de mídia
 * @returns {Array} array normalizado
 */
export function normalizeMediaList(results, mediaType = 'movie') {
  if (!Array.isArray(results)) return [];
  return results.map((item) => normalizeMediaItem(item, mediaType)).filter(Boolean);
}
