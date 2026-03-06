# 🎬 StreamFlix - Sistema de Recomendación de Películas

## Descripción
Sistema completo de recomendación de películas para una plataforma de streaming, desarrollado con React, HTML y CSS.

## Características Principales

### ✅ Autenticación
- Registro de usuarios
- Inicio de sesión
- Perfil de usuario personalizado
- Datos guardados en localStorage

### ✅ Sistema de Búsqueda
- Búsqueda por título
- Filtros por género
- Filtros por año
- Filtros por calificación

### ✅ Recomendaciones Personalizadas
- Algoritmo basado en calificaciones del usuario
- Recomendaciones por género preferido
- Recomendaciones por director favorito

### ✅ Gestión de Películas
- Visualización de detalles
- Reparto y sinopsis
- Trailers (simulado)
- Sistema de calificación (1-5 estrellas)

### ✅ Listas de Reproducción
- Crear listas personalizadas
- Añadir películas a listas
- Gestión de favoritos

### ✅ Historial
- Registro de películas vistas
- Continuar viendo
- Tracking de actividad

## Instalación

```
bash
# Navegar al directorio
cd peliculas-streaming

# Instalar dependencias
npm install

# Iniciar la aplicación
npm start
```

La aplicación se abrirá en: http://localhost:3000

## Estructura del Proyecto

```
peliculas-streaming/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Componentes principales
│   ├── index.js        # Punto de entrada
│   └── index.css       # Estilos
├── package.json
└── README.md
```

## Tecnologías Usadas

- **React 18** - Framework de interfaz de usuario
- **React Router** - Navegación
- **CSS3** - Estilos modernos (Grid, Flexbox, Variables)
- **localStorage** - Persistencia de datos

## Capturas de Pantalla

La aplicación incluye:
- Diseño oscuro estilo Netflix
- Hero con películas destacadas
- Carruseles de películas
- Modal de detalles
- Sistema de calificación
- Perfil de usuario

## Notas

- Los datos se almacenan en el navegador del usuario
- La aplicación es completamente funcional sin backend
- Compatible con dispositivos móviles (responsive)
