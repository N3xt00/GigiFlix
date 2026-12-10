// ============================================================================
// Gigiflix — Services index
// Re-exporta todas as camadas de serviço para facilitar a importação.
// ============================================================================

// Configuração
export { default, API_CONFIG } from './api-config.js';

// Serviço TMDB
export {
  fetchTrending,
  searchMulti,
  searchMovie,
  searchTV,
  getMovieDetails,
  getTVDetails,
  getMediaDetails,
  getGenreList,
  getSimilar,
  getCredits,
  getWatchProviders,
  getPopularMovies,
  getTopRatedMovies,
  getPopularTV,
  getTopRatedTV,
  discover,
  getImageUrl,
  getBackdropUrl,
  getPosterUrl,
  normalizeMediaItem,
  normalizeMediaList,
} from './tmdb.js';
