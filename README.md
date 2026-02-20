# 🎬 FilmVault – Movie Explorer

A React movie explorer app built with OMDb API, React Router, and localStorage favorites.

## Folder Structure

```
movie-explorer/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              ← Entry point
    ├── App.jsx               ← Routes setup
    ├── index.css             ← Global styles
    ├── components/
    │   ├── Navbar.jsx        ← Sticky navbar with fav count badge
    │   ├── MovieCard.jsx     ← Reusable movie card
    │   ├── SearchBar.jsx     ← Search input + button
    │   └── FilterBar.jsx     ← Type + Year filters
    ├── pages/
    │   ├── HomePage.jsx      ← / (search + grid)
    │   ├── MovieDetailPage.jsx  ← /movie/:id
    │   ├── FavoritesPage.jsx ← /favorites
    │   └── AboutPage.jsx     ← /about
    ├── hooks/
    │   └── useFavorites.js   ← Custom hook for favorites state
    └── utils/
        ├── api.js            ← OMDb API calls
        └── favorites.js      ← localStorage helpers
```

## Getting Started

```bash
npm install
npm run dev
```

## API
- Key: `97613d4e`
- Base: `https://www.omdbapi.com`

## Features
- Search movies/series by title
- Filter by type (movie / series / episode)
- Filter by year
- View full movie details
- Add/remove favorites (stored in localStorage)
- Favorites count badge in navbar
