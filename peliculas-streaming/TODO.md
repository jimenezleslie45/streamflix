# Plan de Implementación - Conexión a API de Películas

## Tareas
- [x] Crear servicio API (src/services/api.js) con integración a TMDB
- [x] Importar API service en App.js
- [ ] Actualizar AppProvider para usar datos de la API (cargar películas desde TMDB)
- [ ] Manejar estados de carga y errores
- [ ] Crear archivo .env.example para API key

## API a utilizar
- TMDB (The Movie Database)
- Endpoints: popular, top_rated, search/movie, movie/{id}

## Próximos pasos
1. Obtener una API key de TMDB en: https://www.themoviedb.org/settings/api
2. Crear archivo .env con la API key
