import React, { useState, useEffect, createContext, useContext } from 'react';
import './index.css';
import * as api from './services/api';

// ============================================
// CONTEXTOS
// ============================================
const AppContext = createContext();

// Datos de películas (simulación de base de datos)
const initialMovies = [
  {
    id: 1,
    title: "El Viaje del Destino",
    year: 2024,
    genre: ["Aventura", "Drama"],
    rating: 4.5,
    synopsis: "Un explorador descubre un secreto ancestral que cambiará su vida para siempre. Una historia de superación y aventura que te llevará a los confines del mundo.",
    director: "María García",
    cast: ["Javier Bardem", "Penélope Cruz", "Antonio Banderas"],
    poster: "🎬",
    backdrop: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    duration: "2h 25min",
    imdbRating: 8.2
  },
  {
    id: 2,
    title: "Sombras de la Noche",
    year: 2023,
    genre: ["Acción", "Thriller"],
    rating: 4.2,
    synopsis: "Un agente secreto debe infiltrate una organización criminal mientras lidia con sus propios demonios internos. Acción trepidante con giros inesperados.",
    director: "Alejandro González",
    cast: ["Brad Pitt", "Eva Green", "Ryan Gosling"],
    poster: "🎭",
    backdrop: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    duration: "2h 10min",
    imdbRating: 7.8
  },
  {
    id: 3,
    title: "Amor en el Horizonte",
    year: 2024,
    genre: ["Romance", "Drama"],
    rating: 4.7,
    synopsis: "Dos personas que creen que el amor no es para ellas se encuentran en circunstancias inesperadas. Una historia conmovedora sobre segundas oportunidades.",
    director: "Pedro Almodóvar",
    cast: ["Maribel Verdú", "Antonio de la Torre", "Elvira Mínguez"],
    poster: "💕",
    backdrop: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=800",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    duration: "1h 55min",
    imdbRating: 7.5
  },
  {
    id: 4,
    title: "Mentes Brillantes",
    year: 2023,
    genre: ["Ciencia Ficción", "Drama"],
    rating: 4.8,
    synopsis: "En un futuro cercano, un científico crea una inteligencia artificial que desafía los límites de la consciencia humana. Una reflexión profunda sobre lo que significa ser humano.",
    director: "Christopher Nolan",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Michael Caine"],
    poster: "🧠",
    backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    duration: "2h 45min",
    imdbRating: 8.7
  },
  {
    id: 5,
    title: "La Gran Aventura",
    year: 2024,
    genre: ["Aventura", "Comedia"],
    rating: 4.3,
    synopsis: "Un grupo de amigos embarca en un viaje épico que los llevará por parajes increíbles. Risass, emotion y aventura aseguradas.",
    director: "Javier Fesser",
    cast: ["Santiago Segura", "Ch funny", "Margarita Rosa"],
    poster: "🏔️",
    backdrop: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    duration: "1h 50min",
    imdbRating: 7.2
  },
  {
    id: 6,
    title: "El Último Samurai",
    year: 2023,
    genre: ["Acción", "Drama"],
    rating: 4.6,
    synopsis: "Un guerrero moderno descubre las tradiciones ancestrales de los samurái y debe decidir entre su pasado y un nuevo camino. Acción épica con profundos mensajes.",
    director: "Martin Scorsese",
    cast: ["Ken Watanabe", "Tom Cruise", "Kenji Koyamada"],
    poster: "⚔️",
    backdrop: "https://images.unsplash.com/photo-1520038410233-7141be7e6f97?w=800",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    duration: "2h 30min",
    imdbRating: 8.0
  },
  {
    id: 7,
    title: "Misterio en la Mansión",
    year: 2024,
    genre: ["Misterio", "Suspenso"],
    rating: 4.4,
    synopsis: "Una familia hereda una mansión aparentemente encantada. Pero los secretos que esconde son más aterradoradores de lo que jamás imaginaron.",
    director: "Guillermo del Toro",
    cast: ["Oscar Isaac", "Charlotte Gainsbourg", "Mads Mikkelsen"],
    poster: "🏚️",
    backdrop: "https://images.unsplash.com/photo-1509248961895-b886fded9647?w=800",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    duration: "2h 05min",
    imdbRating: 7.6
  },
  {
    id: 8,
    title: "Ritmo Salvaje",
    year: 2023,
    genre: ["Musical", "Drama"],
    rating: 4.1,
    synopsis: "Un joven musician de calle descubre que tiene un talento extraordinario. Su viaje hacia la fama le enseñará el verdadero significado del éxito.",
    director: "Damien Chazelle",
    cast: ["Andrew Garfield", "Emma Stone", "John Legend"],
    poster: "🎵",
    backdrop: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    duration: "2h 15min",
    imdbRating: 7.9
  },
  {
    id: 9,
    title: "Guerreros del Pasado",
    year: 2024,
    genre: ["Fantasía", "Aventura"],
    rating: 4.5,
    synopsis: "Un joven aprendiz de magia debe detener a un antiguo evils que amenaza con destruir el mundo. Fant épica con efectos visuales impresionantes.",
    director: "Peter Jackson",
    cast: ["Arnold Schwarzenegger", "Gwendoline Christie", "Micheal Fassbender"],
    poster: "🐉",
    backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    duration: "2h 40min",
    imdbRating: 8.1
  },
  {
    id: 10,
    title: "Decisiones Difíciles",
    year: 2023,
    genre: ["Drama", "Thriller"],
    rating: 4.6,
    synopsis: "Un juez должен решить судьбу человека, который когда-то спас ему la vida. Un thriller jurídico que mantendrá al espectador en vilo.",
    director: "Aaron Sorkin",
    cast: ["Denzel Washington", "Michael Fassbender", "Natalie Portman"],
    poster: "⚖️",
    backdrop: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    duration: "2h 20min",
    imdbRating: 8.4
  },
  {
    id: 11,
    title: "El Chef Definitivo",
    year: 2024,
    genre: ["Comedia", "Drama"],
    rating: 4.2,
    synopsis: "Un chef reconocido pierde todo y debe empezar de cero en un pequeño restaurante. Una historia sobre humildad y pasión por la cocina.",
    director: "Jon Favreau",
    cast: ["Robert De Niro", "Scarlett Johansson", "Sofia Vergara"],
    poster: "👨‍🍳",
    backdrop: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    duration: "1h 55min",
    imdbRating: 7.3
  },
  {
    id: 12,
    title: "En las Sombras",
    year: 2023,
    genre: ["Acción", "Crimen"],
    rating: 4.3,
    synopsis: "Un expolicía se ve obligado a regresar al mundo del crimen para salvar a su familia. Acción sin límites.",
    director: "Chad Stahelski",
    cast: ["Keanu Reeves", "Halle Berry", "Laurence Fishburne"],
    poster: "🔫",
    backdrop: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    duration: "2h 25min",
    imdbRating: 7.7
  }
];

// Proveedor del contexto
export const AppProvider = ({ children }) => {
  // Estados de la aplicación
  const [user, setUser] = useState(null);
  const [movies, setMovies] = useState(initialMovies);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [currentMovie, setCurrentMovie] = useState(null);
  const [viewHistory, setViewHistory] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [userRatings, setUserRatings] = useState({});
  const [recommendations, setRecommendations] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Cargar datos del usuario desde localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('streamflix_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    const savedHistory = localStorage.getItem('streamflix_history');
    if (savedHistory) setViewHistory(JSON.parse(savedHistory));
    const savedPlaylists = localStorage.getItem('streamflix_playlists');
    if (savedPlaylists) setPlaylists(JSON.parse(savedPlaylists));
    const savedRatings = localStorage.getItem('streamflix_ratings');
    if (savedRatings) setUserRatings(JSON.parse(savedRatings));
  }, []);

  // Guardar datos del usuario
  useEffect(() => {
    if (user) localStorage.setItem('streamflix_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('streamflix_history', JSON.stringify(viewHistory));
  }, [viewHistory]);

  useEffect(() => {
    localStorage.setItem('streamflix_playlists', JSON.stringify(playlists));
  }, [playlists]);

  useEffect(() => {
    localStorage.setItem('streamflix_ratings', JSON.stringify(userRatings));
  }, [userRatings]);

  // Sistema de recomendaciones
  useEffect(() => {
    if (user && Object.keys(userRatings).length > 0) {
      generateRecommendations();
    }
  }, [userRatings, movies]);

  const generateRecommendations = () => {
    // Algoritmo simple de recomendaciones basado en calificaciones
    const ratedMovies = Object.entries(userRatings);
    if (ratedMovies.length === 0) return;

    const likedGenres = {};
    const likedDirectors = {};

    ratedMovies.forEach(([movieId, rating]) => {
      if (rating >= 3) {
        const movie = movies.find(m => m.id === parseInt(movieId));
        if (movie) {
          movie.genre.forEach(g => {
            likedGenres[g] = (likedGenres[g] || 0) + rating;
          });
          likedDirectors[movie.director] = (likedDirectors[movie.director] || 0) + rating;
        }
      }
    });

    const scoredMovies = movies.map(movie => {
      let score = 0;
      movie.genre.forEach(g => {
        score += (likedGenres[g] || 0) * 2;
      });
      score += (likedDirectors[movie.director] || 0) * 3;
      // Añadir un poco de aleatoriedad para variedad
      score += Math.random() * 2;
      return { ...movie, score };
    });

    // Excluir películas ya calificadas
    const ratedIds = ratedMovies.map(([id]) => parseInt(id));
    const recommended = scoredMovies
      .filter(m => !ratedIds.includes(m.id))
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);

    setRecommendations(recommended);
  };

  // Funciones de autenticación
  const login = (email, password) => {
    setIsLoading(true);
    // Simulación de autenticación
    setTimeout(() => {
      const newUser = {
        id: Date.now(),
        email,
        name: email.split('@')[0],
        createdAt: new Date().toISOString()
      };
      setUser(newUser);
      showToast('¡Bienvenido a StreamFlix!', 'success');
      setIsLoading(false);
    }, 1000);
  };

  const register = (name, email, password) => {
    setIsLoading(true);
    setTimeout(() => {
      const newUser = {
        id: Date.now(),
        name,
        email,
        createdAt: new Date().toISOString()
      };
      setUser(newUser);
      showToast('¡Cuenta creada exitosamente!', 'success');
      setIsLoading(false);
    }, 1000);
  };

  const logout = () => {
    setUser(null);
    setViewHistory([]);
    setPlaylists([]);
    setUserRatings({});
    setRecommendations([]);
    showToast('Sesión cerrada correctamente', 'info');
  };

  // Funciones de búsqueda
  const searchMovies = (query) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    const results = movies.filter(movie => {
      const searchLower = query.toLowerCase();
      return (
        movie.title.toLowerCase().includes(searchLower) ||
        movie.genre.some(g => g.toLowerCase().includes(searchLower)) ||
        movie.director.toLowerCase().includes(searchLower) ||
        movie.cast.some(c => c.toLowerCase().includes(searchLower)) ||
        movie.year.toString().includes(query)
      );
    });
    setSearchResults(results);
  };

  // Funciones de película
  const addToHistory = (movie) => {
    const existingIndex = viewHistory.findIndex(m => m.id === movie.id);
    if (existingIndex >= 0) {
      const updated = [...viewHistory];
      updated[existingIndex] = { ...movie, lastWatched: new Date().toISOString() };
      setViewHistory(updated);
    } else {
      setViewHistory([{ ...movie, lastWatched: new Date().toISOString() }, ...viewHistory]);
    }
  };

  const rateMovie = (movieId, rating) => {
    setUserRatings({ ...userRatings, [movieId]: rating });
    showToast('¡Calificación guardada!', 'success');
  };

  const createPlaylist = (name) => {
    const newPlaylist = {
      id: Date.now(),
      name,
      movies: [],
      createdAt: new Date().toISOString()
    };
    setPlaylists([...playlists, newPlaylist]);
    showToast(`Lista "${name}" creada`, 'success');
  };

  const addToPlaylist = (playlistId, movie) => {
    setPlaylists(playlists.map(p => {
      if (p.id === playlistId) {
        if (p.movies.find(m => m.id === movie.id)) {
          showToast('La película ya está en la lista', 'info');
          return p;
        }
        return { ...p, movies: [...p.movies, movie] };
      }
      return p;
    }));
    showToast('Película añadida a la lista', 'success');
  };

  const removeFromPlaylist = (playlistId, movieId) => {
    setPlaylists(playlists.map(p => {
      if (p.id === playlistId) {
        return { ...p, movies: p.movies.filter(m => m.id !== movieId) };
      }
      return p;
    }));
  };

  const deletePlaylist = (playlistId) => {
    setPlaylists(playlists.filter(p => p.id !== playlistId));
    showToast('Lista eliminada', 'info');
  };

  // Funciones de toast
  const showToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  // Obtener películas por género
  const getMoviesByGenre = (genre) => {
    return movies.filter(m => m.genre.includes(genre));
  };

  // Obtener todas las géneros únicos
  const getAllGenres = () => {
    const genres = new Set();
    movies.forEach(m => m.genre.forEach(g => genres.add(g)));
    return Array.from(genres);
  };

  const value = {
    user,
    movies,
    searchQuery,
    searchResults,
    currentMovie,
    setCurrentMovie,
    viewHistory,
    playlists,
    userRatings,
    recommendations,
    toasts,
    isLoading,
    login,
    register,
    logout,
    searchMovies,
    addToHistory,
    rateMovie,
    createPlaylist,
    addToPlaylist,
    removeFromPlaylist,
    deletePlaylist,
    showToast,
    getMoviesByGenre,
    getAllGenres
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

// Hook para usar el contexto
export const useApp = () => useContext(AppContext);

// ============================================
// COMPONENTES DE LA INTERFAZ
// ============================================

// Header
const Header = ({ currentPage, setCurrentPage }) => {
  const { user, logout, searchMovies, searchQuery } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    searchMovies(value);
    if (value) setCurrentPage('search');
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-content">
        <a href="#" className="logo" onClick={() => setCurrentPage('home')}>
          <span className="logo-icon">🎬</span>
          <span>StreamFlix</span>
        </a>

        <nav className="nav">
          <a href="#" 
             className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
             onClick={() => setCurrentPage('home')}>
            Inicio
          </a>
          <a href="#" 
             className={`nav-link ${currentPage === 'movies' ? 'active' : ''}`}
             onClick={() => setCurrentPage('movies')}>
            Películas
          </a>
          {user && (
            <>
              <a href="#" 
                 className={`nav-link ${currentPage === 'recommendations' ? 'active' : ''}`}
                 onClick={() => setCurrentPage('recommendations')}>
                Para Ti
              </a>
              <a href="#" 
                 className={`nav-link ${currentPage === 'history' ? 'active' : ''}`}
                 onClick={() => setCurrentPage('history')}>
                Mi Historial
              </a>
              <a href="#" 
                 className={`nav-link ${currentPage === 'playlists' ? 'active' : ''}`}
                 onClick={() => setCurrentPage('playlists')}>
                Mis Listas
              </a>
            </>
          )}
        </nav>

        <div className="header-actions">
          <div className="search-container">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input"
              placeholder="Buscar películas..."
              value={searchValue}
              onChange={handleSearch}
            />
          </div>

          {user ? (
            <div className="user-menu">
              <div className="user-avatar">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="user-dropdown">
                <div className="dropdown-item" onClick={() => setCurrentPage('profile')}>
                  Mi Perfil
                </div>
                <div className="dropdown-item" onClick={() => setCurrentPage('playlists')}>
                  Mis Listas
                </div>
                <div className="dropdown-item" onClick={() => setCurrentPage('history')}>
                  Historial
                </div>
                <div className="dropdown-item" onClick={logout}>
                  Cerrar Sesión
                </div>
              </div>
            </div>
          ) : (
            <button className="btn btn-primary btn-sm" onClick={() => setCurrentPage('login')}>
              Iniciar Sesión
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

// Película Card
const MovieCard = ({ movie, onClick, showRating = true }) => {
  return (
    <div className="movie-card" onClick={() => onClick(movie)}>
      <div className="movie-poster-placeholder">{movie.poster}</div>
      <div className="movie-overlay">
        <div className="play-btn">▶</div>
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <div className="movie-meta">
          <span>{movie.year}</span>
          {showRating && <span className="movie-rating">★ {movie.rating}</span>}
        </div>
        <div className="movie-genre">{movie.genre.join(', ')}</div>
      </div>
    </div>
  );
};

// Carrusel de películas
const MoviesCarousel = ({ title, movies, onMovieClick, showAllLink, onShowAll }) => {
  const carouselRef = React.useRef(null);

  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (!movies || movies.length === 0) return null;

  return (
    <section className="section">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        {showAllLink && (
          <a href="#" className="section-link" onClick={(e) => { e.preventDefault(); onShowAll(); }}>
            Ver todo →
          </a>
        )}
      </div>
      <div className="movies-carousel" ref={carouselRef}>
        {movies.map(movie => (
          <MovieCard 
            key={movie.id} 
            movie={movie} 
            onClick={onMovieClick}
          />
        ))}
      </div>
    </section>
  );
};

// Detalles de película
const MovieDetail = ({ movie, onClose }) => {
  const { user, rateMovie, userRatings, addToPlaylist, playlists, addToHistory } = useApp();
  const [rating, setRating] = useState(userRatings[movie.id] || 0);
  const [showPlaylistModal, setShowPlaylistModal] = useState(false);

  useEffect(() => {
    addToHistory(movie);
  }, [movie.id]);

  const handleRate = (value) => {
    setRating(value);
    if (user) {
      rateMovie(movie.id, value);
    } else {
      // Mostrar mensaje para iniciar sesión
    }
  };

  const handleAddToPlaylist = (playlistId) => {
    addToPlaylist(playlistId, movie);
    setShowPlaylistModal(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{movie.title}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="movie-detail">
            <div>
              <div className="movie-poster-placeholder" style={{ height: '400px', fontSize: '6rem' }}>
                {movie.poster}
              </div>
            </div>
            <div className="movie-detail-info">
              <h1>{movie.title}</h1>
              <div className="movie-detail-meta">
                <span>📅 {movie.year}</span>
                <span>⏱️ {movie.duration}</span>
                <span>⭐ {movie.imdbRating}/10</span>
                <span className="movie-rating">★ {movie.rating}</span>
              </div>
              <div className="movie-genre" style={{ marginBottom: '15px' }}>
                {movie.genre.join(' • ')}
              </div>
              
              <p className="movie-detail-synopsis">{movie.synopsis}</p>
              
              <div className="movie-detail-actions">
                <button className="btn btn-primary btn-lg">▶ Reproducir</button>
                <button className="btn btn-outline" onClick={() => setShowPlaylistModal(true)}>
                  + Mi Lista
                </button>
                <button className="btn btn-outline">🔔 Notificar</button>
              </div>

              {user && (
                <div style={{ marginTop: '20px' }}>
                  <h4>Califica esta película:</h4>
                  <div className="rating-stars" style={{ marginTop: '10px' }}>
                    {[1, 2, 3, 4, 5].map(star => (
                      <span 
                        key={star}
                        className={`star ${rating >= star ? 'active' : ''}`}
                        onClick={() => handleRate(star)}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ marginTop: '30px' }}>
                <h4 style={{ marginBottom: '15px' }}>Reparto Principal:</h4>
                <div className="cast-list">
                  {movie.cast.map((actor, index) => (
                    <div key={index} className="cast-item">
                      <div className="cast-avatar">🎭</div>
                      <div className="cast-name">{actor}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: '30px' }}>
                <h4 style={{ marginBottom: '10px' }}>Director:</h4>
                <p style={{ color: 'var(--text-secondary)' }}>{movie.director}</p>
              </div>
            </div>
          </div>

          {/* Trailer */}
          <div style={{ marginTop: '40px' }}>
            <h3 style={{ marginBottom: '15px' }}>Tráiler</h3>
            <div style={{ 
              background: '#000', 
              height: '300px', 
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ fontSize: '4rem' }}>▶️</span>
            </div>
          </div>

          {/* Comentarios simulated */}
          <div className="comments-section">
            <h3 style={{ marginBottom: '20px' }}>Comentarios</h3>
            <div className="comment">
              <div className="comment-avatar">C</div>
              <div className="comment-content">
                <div className="comment-header">
                  <span className="comment-author">Carlos M.</span>
                  <span className="comment-date">Hace 2 días</span>
                </div>
                <p className="comment-text">
                  ¡Excelente película! Me mantuvo intrigado hasta el final. Los efectos visuales son increibles y la actuación del protagonista es magistral.
                </p>
                <div className="comment-rating">★★★★★</div>
              </div>
            </div>
            <div className="comment">
              <div className="comment-avatar">A</div>
              <div className="comment-content">
                <div className="comment-header">
                  <span className="comment-author">Ana L.</span>
                  <span className="comment-date">Hace 1 semana</span>
                </div>
                <p className="comment-text">
                  Muy buena historia, aunque el final podría ser mejor. Recomendada para ver en familia.
                </p>
                <div className="comment-rating">★★★★☆</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Playlist Modal */}
      {showPlaylistModal && (
        <div className="modal-overlay" onClick={() => setShowPlaylistModal(false)}>
          <div className="modal-content" style={{ maxWidth: '400px' }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Añadir a Lista</h3>
              <button className="modal-close" onClick={() => setShowPlaylistModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              {playlists.length === 0 ? (
                <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                  No tienes listas aún. Crea una en "Mis Listas"
                </p>
              ) : (
                playlists.map(playlist => (
                  <div 
                    key={playlist.id}
                    className="dropdown-item"
                    onClick={() => handleAddToPlaylist(playlist.id)}
                  >
                    📁 {playlist.name} ({playlist.movies.length} películas)
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Página de Inicio
const HomePage = ({ onMovieClick, setCurrentPage }) => {
  const { movies, getAllGenres, recommendations, user } = useApp();
  const genres = getAllGenres();
  const [heroMovie] = useState(movies[0]);

  return (
    <div>
      {/* Hero Section */}
      <div className="hero" style={{ backgroundImage: `url(${heroMovie.backdrop})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-rating">
            <span className="rating-badge">{heroMovie.imdbRating}</span>
            <span style={{ color: 'var(--text-secondary)' }}>{heroMovie.year}</span>
            <span style={{ color: 'var(--text-secondary)' }}>{heroMovie.duration}</span>
          </div>
          <h1 className="hero-title">{heroMovie.title}</h1>
          <p className="hero-description">{heroMovie.synopsis}</p>
          <div className="hero-buttons">
            <button className="btn btn-primary btn-lg" onClick={() => onMovieClick(heroMovie)}>
              ▶ Reproducir
            </button>
            <button className="btn btn-secondary btn-lg" onClick={() => onMovieClick(heroMovie)}>
              + Mi Lista
            </button>
          </div>
        </div>
      </div>

      <div className="main-container">
        {/* Recomendaciones personalizadas */}
        {user && recommendations.length > 0 && (
          <MoviesCarousel 
            title="🎯 Recomendado para Ti" 
            movies={recommendations} 
            onMovieClick={onMovieClick}
          />
        )}

        {/* Películas por género */}
        {genres.slice(0, 5).map(genre => (
          <MoviesCarousel 
            key={genre}
            title={`${genre}`}
            movies={movies.filter(m => m.genre.includes(genre))}
            onMovieClick={onMovieClick}
            showAllLink={true}
            onShowAll={() => setCurrentPage('movies')}
          />
        ))}

        {/* Todas las películas */}
        <MoviesCarousel 
          title="🎬 Todas las Películas" 
          movies={movies}
          onMovieClick={onMovieClick}
        />
      </div>
    </div>
  );
};

// Página de Todas las Películas
const MoviesPage = ({ onMovieClick }) => {
  const { movies, getAllGenres } = useApp();
  const genres = getAllGenres();
  const [filters, setFilters] = useState({
    genre: '',
    year: '',
    rating: ''
  });

  const filteredMovies = movies.filter(movie => {
    if (filters.genre && !movie.genre.includes(filters.genre)) return false;
    if (filters.year && movie.year.toString() !== filters.year) return false;
    if (filters.rating && movie.rating < parseFloat(filters.rating)) return false;
    return true;
  });

  return (
    <div className="main-container" style={{ paddingTop: '100px' }}>
      <h1 style={{ marginBottom: '30px' }}>Explorar Películas</h1>
      
      <div className="search-filters">
        <div className="filter-group">
          <label className="filter-label">Género</label>
          <select 
            className="filter-select"
            value={filters.genre}
            onChange={(e) => setFilters({ ...filters, genre: e.target.value })}
          >
            <option value="">Todos los géneros</option>
            {genres.map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label className="filter-label">Año</label>
          <select 
            className="filter-select"
            value={filters.year}
            onChange={(e) => setFilters({ ...filters, year: e.target.value })}
          >
            <option value="">Todos los años</option>
            {[2024, 2023, 2022, 2021, 2020].map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label className="filter-label">Calificación Mínima</label>
          <select 
            className="filter-select"
            value={filters.rating}
            onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
          >
            <option value="">Cualquier calificación</option>
            <option value="4.5">4.5+ ★</option>
            <option value="4">4+ ★</option>
            <option value="3.5">3.5+ ★</option>
          </select>
        </div>
      </div>

      <div className="search-results">
        {filteredMovies.map(movie => (
          <MovieCard 
            key={movie.id} 
            movie={movie} 
            onClick={onMovieClick}
          />
        ))}
      </div>

      {filteredMovies.length === 0 && (
        <div style={{ textAlign: 'center', padding: '50px', color: 'var(--text-muted)' }}>
          <span style={{ fontSize: '4rem' }}>🔍</span>
          <p>No se encontraron películas con los filtros seleccionados</p>
        </div>
      )}
    </div>
  );
};

// Página de Recomendaciones
const RecommendationsPage = ({ onMovieClick }) => {
  const { recommendations, user, userRatings, movies } = useApp();

  if (!user) {
    return (
      <div className="main-container" style={{ paddingTop: '100px', textAlign: 'center' }}>
        <h2>Inicia sesión para ver recomendaciones personalizadas</h2>
      </div>
    );
  }

  const hasRatings = Object.keys(userRatings).length > 0;

  return (
    <div className="main-container" style={{ paddingTop: '100px' }}>
      <h1 style={{ marginBottom: '10px' }}>🎯 Recomendaciones para Ti</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
        Basadas en tus calificaciones y preferencias
      </p>

      {hasRatings ? (
        <div className="recommendations-section">
          <p style={{ marginBottom: '20px', color: 'var(--text-secondary)' }}>
            Has calificado {Object.keys(userRatings).length} películas. 
            ¡Sigue calificando para mejorar tus recomendaciones!
          </p>
          <div className="movies-carousel" style={{ overflowX: 'visible' }}>
            {recommendations.map(movie => (
              <MovieCard 
                key={movie.id} 
                movie={movie} 
                onClick={onMovieClick}
              />
            ))}
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <span style={{ fontSize: '4rem' }}>📊</span>
          <h3 style={{ marginTop: '20px' }}>¡Empieza a calificar películas!</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
            Cuantas más películas califiques, mejores serán tus recomendaciones
          </p>
        </div>
      )}

      <h2 style={{ marginTop: '40px', marginBottom: '20px' }}>Películas Populares</h2>
      <div className="search-results">
        {movies
          .sort((a, b) => b.imdbRating - a.imdbRating)
          .slice(0, 6)
          .map(movie => (
            <MovieCard 
              key={movie.id} 
              movie={movie} 
              onClick={onMovieClick}
            />
          ))}
      </div>
    </div>
  );
};

// Página de Historial
const HistoryPage = ({ onMovieClick }) => {
  const { viewHistory, user } = useApp();

  if (!user) {
    return (
      <div className="main-container" style={{ paddingTop: '100px', textAlign: 'center' }}>
        <h2>Inicia sesión para ver tu historial</h2>
      </div>
    );
  }

  return (
    <div className="main-container" style={{ paddingTop: '100px' }}>
      <h1 style={{ marginBottom: '30px' }}>📺 Mi Historial</h1>

      {viewHistory.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <span style={{ fontSize: '4rem' }}>📭</span>
          <h3 style={{ marginTop: '20px' }}>No has visto películas aún</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            Explora nuestro catálogo y empieza a disfrutar
          </p>
        </div>
      ) : (
        <div className="history-list">
          {viewHistory.map((movie, index) => (
            <div key={index} className="history-item" onClick={() => onMovieClick(movie)}>
              <div className="history-poster">{movie.poster}</div>
              <div className="history-info">
                <h3 className="history-title">{movie.title}</h3>
                <p className="history-meta">
                  {movie.year} • {movie.genre.join(', ')}
                </p>
                <p className="history-meta">
                  Visto: {new Date(movie.lastWatched).toLocaleDateString()}
                </p>
              </div>
              <div className="history-progress">
                <button className="btn btn-primary btn-sm">▶ Continuar</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Página de Listas de Reproducción
const PlaylistsPage = ({ onMovieClick }) => {
  const { playlists, createPlaylist, deletePlaylist, user } = useApp();
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);

  if (!user) {
    return (
      <div className="main-container" style={{ paddingTop: '100px', textAlign: 'center' }}>
        <h2>Inicia sesión para crear listas</h2>
      </div>
    );
  }

  const handleCreate = (e) => {
    e.preventDefault();
    if (newPlaylistName.trim()) {
      createPlaylist(newPlaylistName);
      setNewPlaylistName('');
      setShowCreateForm(false);
    }
  };

  return (
    <div className="main-container" style={{ paddingTop: '100px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>📁 Mis Listas</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowCreateForm(true)}
        >
          + Nueva Lista
        </button>
      </div>

      {showCreateForm && (
        <form onSubmit={handleCreate} style={{ marginBottom: '30px', padding: '20px', background: 'var(--bg-card)', borderRadius: '10px' }}>
          <h3 style={{ marginBottom: '15px' }}>Crear Nueva Lista</h3>
          <div style={{ display: 'flex', gap: '15px' }}>
            <input
              type="text"
              className="form-input"
              placeholder="Nombre de la lista..."
              value={newPlaylistName}
              onChange={(e) => setNewPlaylistName(e.target.value)}
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn btn-primary">Crear</button>
            <button type="button" className="btn btn-outline" onClick={() => setShowCreateForm(false)}>Cancelar</button>
          </div>
        </form>
      )}

      {playlists.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <span style={{ fontSize: '4rem' }}>📋</span>
          <h3 style={{ marginTop: '20px' }}>No tienes listas aún</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            Crea listas para organizar tus películas favoritas
          </p>
        </div>
      ) : (
        <div className="playlist-grid">
          {playlists.map(playlist => (
            <div key={playlist.id} className="playlist-card">
              <div className="playlist-thumbnail">
                {playlist.movies.length > 0 ? '🎬' : '📁'}
              </div>
              <div className="playlist-info">
                <h3 className="playlist-name">{playlist.name}</h3>
                <p className="playlist-count">
                  {playlist.movies.length} películas
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Página de Perfil
const ProfilePage = ({ setCurrentPage }) => {
  const { user, viewHistory, playlists, userRatings } = useApp();

  if (!user) {
    return (
      <div className="main-container" style={{ paddingTop: '100px', textAlign: 'center' }}>
        <h2>Inicia sesión para ver tu perfil</h2>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div className="profile-info">
          <h1>{user.name}</h1>
          <p>{user.email}</p>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '5px' }}>
            Miembro desde: {new Date(user.createdAt).toLocaleDateString()}
          </p>
          <div className="profile-stats">
            <div className="stat-item">
              <div className="stat-value">{viewHistory.length}</div>
              <div className="stat-label">Vistas</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{playlists.length}</div>
              <div className="stat-label">Listas</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{Object.keys(userRatings).length}</div>
              <div className="stat-label">Calificadas</div>
            </div>
          </div>
        </div>
      </div>

      <div className="profile-tabs">
        <button className="profile-tab active">Mi Actividad</button>
        <button className="profile-tab">Configuración</button>
        <button className="profile-tab">Privacidad</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        <div style={{ background: 'var(--bg-card)', padding: '20px', borderRadius: '10px' }}>
          <h3 style={{ marginBottom: '15px' }}>🎬 Recientemente Visto</h3>
          {viewHistory.slice(0, 3).map((movie, i) => (
            <p key={i} style={{ color: 'var(--text-secondary)', marginBottom: '10px' }}>
              {movie.title}
            </p>
          ))}
        </div>
        <div style={{ background: 'var(--bg-card)', padding: '20px', borderRadius: '10px' }}>
          <h3 style={{ marginBottom: '15px' }}>⭐ Películas Calificadas</h3>
          {Object.keys(userRatings).length > 0 ? (
            Object.entries(userRatings).slice(0, 3).map(([id, rating]) => (
              <p key={id} style={{ color: 'var(--text-secondary)', marginBottom: '10px' }}>
                ★ {rating}/5
              </p>
            ))
          ) : (
            <p style={{ color: 'var(--text-muted)' }}>Sin calificaciones</p>
          )}
        </div>
        <div style={{ background: 'var(--bg-card)', padding: '20px', borderRadius: '10px' }}>
          <h3 style={{ marginBottom: '15px' }}>📁 Mis Listas</h3>
          {playlists.slice(0, 3).map((playlist, i) => (
            <p key={i} style={{ color: 'var(--text-secondary)', marginBottom: '10px' }}>
              {playlist.name} ({playlist.movies.length})
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

// Página de Búsqueda
const SearchPage = ({ onMovieClick }) => {
  const { searchQuery, searchResults } = useApp();

  return (
    <div className="main-container" style={{ paddingTop: '100px' }}>
      <h1 style={{ marginBottom: '30px' }}>🔍 Resultados de Búsqueda</h1>
      
      {searchQuery && (
        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
          Buscando: "{searchQuery}" ({searchResults.length} resultados)
        </p>
      )}

      <div className="search-results">
        {searchResults.map(movie => (
          <MovieCard 
            key={movie.id} 
            movie={movie} 
            onClick={onMovieClick}
          />
        ))}
      </div>

      {searchQuery && searchResults.length === 0 && (
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <span style={{ fontSize: '4rem' }}>🔍</span>
          <h3 style={{ marginTop: '20px' }}>No se encontraron resultados</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            Intenta con otros términos de búsqueda
          </p>
        </div>
      )}
    </div>
  );
};

// Página de Login
const LoginPage = ({ setCurrentPage }) => {
  const { login, isLoading } = useApp();
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError('Por favor completa todos los campos');
      return;
    }
    if (isRegister && !formData.name) {
      setError('Por favor ingresa tu nombre');
      return;
    }
    setError('');
    if (isRegister) {
      register(formData.name, formData.email, formData.password);
    } else {
      login(formData.email, formData.password);
    }
  };

  const register = (name, email, password) => {
    // Simulación
    const { register: registerFn } = useApp();
    registerFn(name, email, password);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">{isRegister ? 'Crear Cuenta' : 'Iniciar Sesión'}</h1>
        <p className="auth-subtitle">
          {isRegister ? 'Únete a StreamFlix hoy' : 'Bienvenido de nuevo'}
        </p>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div className="form-group">
              <label className="form-label">Nombre</label>
              <input
                type="text"
                className="form-input"
                placeholder="Tu nombre"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
          )}
          <div className="form-group">
            <label className="form-label">Correo Electrónico</label>
            <input
              type="email"
              className="form-input"
              placeholder="tu@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Contraseña</label>
            <input
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '10px' }}
            disabled={isLoading}
          >
            {isLoading ? 'Cargando...' : (isRegister ? 'Crear Cuenta' : 'Iniciar Sesión')}
          </button>
        </form>

        <div className="auth-footer">
          {isRegister ? (
            <p>
              ¿Ya tienes cuenta? 
              <a href="#" onClick={(e) => { e.preventDefault(); setIsRegister(false); }}>
                Iniciar Sesión
              </a>
            </p>
          ) : (
            <p>
              ¿No tienes cuenta? 
              <a href="#" onClick={(e) => { e.preventDefault(); setIsRegister(true); }}>
                Regístrate
              </a>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>StreamFlix</h4>
          <a href="#">Acerca de nosotros</a>
          <a href="#">Empleo</a>
          <a href="#">Prensa</a>
        </div>
        <div className="footer-section">
          <h4>Ayuda</h4>
          <a href="#">Centro de ayuda</a>
          <a href="#">Terms de uso</a>
          <a href="#">Privacidad</a>
        </div>
        <div className="footer-section">
          <h4>Legal</h4>
          <a href="#">Términos de servicio</a>
          <a href="#">Política de privacidad</a>
          <a href="#">Cookies</a>
        </div>
        <div className="footer-section">
          <h4>Contáctanos</h4>
          <a href="#">soporte@streamflix.com</a>
          <a href="#">+1 234 567 890</a>
          <a href="#">FAQ</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 StreamFlix. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

// Toast Container
const ToastContainer = () => {
  const { toasts } = useApp();

  return (
    <div className="toast-container">
      {toasts.map(toast => (
        <div key={toast.id} className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      ))}
    </div>
  );
};

// ============================================
// APP PRINCIPAL
// ============================================
function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentMovie, setCurrentMovie] = useState(null);

  const handleMovieClick = (movie) => {
    setCurrentMovie(movie);
  };

  const handleCloseMovie = () => {
    setCurrentMovie(null);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onMovieClick={handleMovieClick} setCurrentPage={setCurrentPage} />;
      case 'movies':
        return <MoviesPage onMovieClick={handleMovieClick} />;
      case 'recommendations':
        return <RecommendationsPage onMovieClick={handleMovieClick} />;
      case 'history':
        return <HistoryPage onMovieClick={handleMovieClick} />;
      case 'playlists':
        return <PlaylistsPage onMovieClick={handleMovieClick} />;
      case 'profile':
        return <ProfilePage setCurrentPage={setCurrentPage} />;
      case 'search':
        return <SearchPage onMovieClick={handleMovieClick} />;
      case 'login':
        return <LoginPage setCurrentPage={setCurrentPage} />;
      default:
        return <HomePage onMovieClick={handleMovieClick} setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <AppProvider>
      <div className="app">
        <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
        {renderPage()}
        <Footer />
        {currentMovie && (
          <MovieDetail movie={currentMovie} onClose={handleCloseMovie} />
        )}
        <ToastContainer />
      </div>
    </AppProvider>
  );
}

export default App;
