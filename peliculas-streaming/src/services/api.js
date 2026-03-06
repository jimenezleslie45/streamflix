// ============================================
// SERVICIO DE API - TMDB (The Movie Database)
// ============================================

// Configuración de la API
// NOTA: Reemplaza con tu propia API key de TMDB
// Obtén una gratis en: https://www.themoviedb.org/settings/api
const API_KEY = process.env.REACT_APP_TMDB_API_KEY || 'YOUR_API_KEY_HERE';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// Tamaños de imagen disponibles
export const IMAGE_SIZES = {
  poster: 'w500',
  backdrop: 'w1280',
  profile: 'w185'
};

// Función helper para construir URLs de imágenes
export const getImageUrl = (path, size = 'w500') => {
  if (!path) return null;
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

// Función helper para hacer peticiones
const fetchFromAPI = async (endpoint, params = {}) => {
  const urlParams = new URLSearchParams({
    api_key: API_KEY,
    language: 'es-ES', // Español
    ...params
  });

  const url = `${BASE_URL}${endpoint}?${urlParams}`;

  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching from TMDB:', error);
    throw error;
  }
};

// ============================================
// FUNCIONES DE LA API
// ============================================

// Obtener películas populares
export const getPopularMovies = async (page = 1) => {
  const data = await fetchFromAPI('/movie/popular', { page });
  return data.results.map(transformMovie);
};

// Obtener películas mejor valoradas
export const getTopRatedMovies = async (page = 1) => {
  const data = await fetchFromAPI('/movie/top_rated', { page });
  return data.results.map(transformMovie);
};

// Obtener películas en cartelera (ahora mismo en cines)
export const getNowPlayingMovies = async (page = 1) => {
  const data = await fetchFromAPI('/movie/now_playing', { page });
  return data.results.map(transformMovie);
};

// Obtener películas próximas a estrenar
export const getUpcomingMovies = async (page = 1) => {
  const data = await fetchFromAPI('/movie/upcoming', { page });
  return data.results.map(transformMovie);
};

// Buscar películas por título
export const searchMovies = async (query, page = 1) => {
  if (!query.trim()) return [];
  const data = await fetchFromAPI('/search/movie', { query, page });
  return data.results.map(transformMovie);
};

// Obtener detalles de una película específica
export const getMovieDetails = async (movieId) => {
  const data = await fetchFromAPI(`/movie/${movieId}`);
  return transformMovie(data);
};

// Obtener películas por género
export const getMoviesByGenre = async (genreId, page = 1) => {
  const data = await fetchFromAPI('/discover/movie', { 
    with_genres: genreId,
    page 
  });
  return data.results.map(transformMovie);
};

// Obtener lista de géneros
export const getGenres = async () => {
  const data = await fetchFromAPI('/genre/movie/list');
  return data.genres;
};

// Obtener trailers de una película
export const getMovieVideos = async (movieId) => {
  const data = await fetchFromAPI(`/movie/${movieId}/videos`);
  return data.results.filter(video => video.site === 'YouTube' && video.type === 'Trailer');
};

// Obtener créditos (reparto) de una película
export const getMovieCredits = async (movieId) => {
  const data = await fetchFromAPI(`/movie/${movieId}/credits`);
  return {
    cast: data.cast.slice(0, 10), // Top 10 actores
    crew: data.crew
  };
};

// ============================================
// TRANSFORMADOR DE DATOS
// ============================================

// Transformar datos de TMDB al formato de la aplicación
const transformMovie = (movie) => {
  return {
    id: movie.id,
    title: movie.title,
    originalTitle: movie.original_title,
    year: movie.release_date ? new Date(movie.release_date).getFullYear() : null,
    releaseDate: movie.release_date,
    genre: movie.genre_ids ? movie.genre_ids : [], // IDs de géneros (se necesitan convertir)
    genreNames: [], // Se filled later
    rating: movie.vote_average ? Math.round(movie.vote_average * 10) / 10 : 0,
    voteCount: movie.vote_count,
    synopsis: movie.overview,
    director: null, // Se filled from credits
    cast: [], // Se filled from credits
    poster: movie.poster_path ? getImageUrl(movie.poster_path, 'w500') : null,
    posterPath: movie.poster_path,
    backdrop: movie.backdrop_path ? getImageUrl(movie.backdrop_path, 'w1280') : null,
    backdropPath: movie.backdrop_path,
    trailer: null, // Se filled from videos
    imdbId: movie.imdb_id,
    runtime: movie.runtime,
    status: movie.status,
    tagline: movie.tagline,
    popularity: movie.popularity,
    adult: movie.adult,
    originalLanguage: movie.original_language
  };
};

// ============================================
// FUNCIONES DE PELÍCULAS COMPLETAS
// ============================================

// Obtener una película con todos los detalles (créditos, videos, etc.)
export const getFullMovieDetails = async (movieId) => {
  try {
    // Hacer múltiples peticiones en paralelo
    const [movie, credits, videos] = await Promise.all([
      getMovieDetails(movieId),
      getMovieCredits(movieId),
      getMovieVideos(movieId)
    ]);

    // Añadir información adicional
    return {
      ...movie,
      director: credits.crew.find(person => person.job === 'Director')?.name || 'Desconocido',
      cast: credits.cast.map(actor => actor.name),
      trailer: videos[0]?.key ? `https://www.youtube.com/embed/${videos[0].key}` : null,
      genre: movie.genre // Ahora es un array de objetos con id y nombre
    };
  } catch (error) {
    console.error('Error getting full movie details:', error);
    throw error;
  }
};

// Obtener películas agrupadas por categoría
export const getHomePageMovies = async () => {
  try {
    const [popular, topRated, nowPlaying, upcoming] = await Promise.all([
      getPopularMovies(),
      getTopRatedMovies(),
      getNowPlayingMovies(),
      getUpcomingMovies()
    ]);

    return {
      popular,
      topRated,
      nowPlaying,
      upcoming
    };
  } catch (error) {
    console.error('Error getting home page movies:', error);
    throw error;
  }
};

// ============================================
// MANEJO DE ERRORES
// ============================================

export class ApiError extends Error {
  constructor(message, status, code) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

// ============================================
// CONFIGURACIÓN DE LA API
// ============================================

export const API_CONFIG = {
  BASE_URL,
  IMAGE_BASE_URL,
  API_KEY: API_KEY.substring(0, 5) + '...', // Solo mostrar primeros 5 caracteres
  
  // Configuración de paginación
  DEFAULT_PAGE: 1,
  MAX_PAGES: 1000,
  
  // Configuración de caché (opcional)
  CACHE_DURATION: 5 * 60 * 1000, // 5 minutos
  
  // Métodos disponibles
  AVAILABLE_ENDPOINTS: {
    popular: '/movie/popular',
    topRated: '/movie/top_rated',
    nowPlaying: '/movie/now_playing',
    upcoming: '/movie/upcoming',
    search: '/search/movie',
    movie: '/movie/{movie_id}',
    genres: '/genre/movie/list',
    credits: '/movie/{movie_id}/credits',
    videos: '/movie/{movie_id}/videos'
  }
};

export default {
  getPopularMovies,
  getTopRatedMovies,
  getNowPlayingMovies,
  getUpcomingMovies,
  searchMovies,
  getMovieDetails,
  getMoviesByGenre,
  getGenres,
  getMovieVideos,
  getMovieCredits,
  getFullMovieDetails,
  getHomePageMovies,
  getImageUrl,
  API_CONFIG
};
