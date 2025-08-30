# Movie Explorer

A modern, responsive movie discovery app built with React, Vite, and custom CSS. Browse, search, and filter movies using the OMDb API.

## Features

### Core Requirements ✅
- **Initial Render**: Displays "Now Playing" movies on page load
- **Movie Categories**: Switch between Now Playing, Popular, Top Rated, and Upcoming
- **Search Functionality**: Search movies with 500ms debouncing
- **Movie Listing**: Shows poster, title, and release year
- **Infinite Scrolling**: Load more movies with throttled scroll events
- **Custom Filter**: Custom `MyFilter` function for Year and Genre filtering
- **Loading & Error Handling**: Loading states and error messages
- **Responsive UI**: Clean, responsive design with Tailwind CSS

### Bonus Features ✅
- **Search History**: Saves last 5 search queries
- **Back to Top**: Smooth scroll to top button
- **Hover Effects**: Beautiful animations on movie cards
- **Movie Modal**: Detailed movie information popup
- **Advanced Filtering**: Multiple filter options

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd movie-explorer
```

2. Install dependencies:
```bash
npm install
```

3. OMDb API is already configured:
   - API key: `37fcc0e2` is already set in the code
   - No additional setup required

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.jsx      # Header with search functionality
│   ├── CategoryTabs.jsx # Movie category navigation
│   ├── Filters.jsx     # Year and genre filters
│   ├── MovieGrid.jsx   # Grid layout for movies
│   ├── MovieCard.jsx   # Individual movie card
│   ├── MovieModal.jsx  # Movie details modal
│   ├── LoadingSpinner.jsx
│   ├── ErrorMessage.jsx
│   ├── NoResults.jsx
│   └── BackToTop.jsx
├── services/           # API services
│   └── tmdbApi.js     # TMDB API integration
├── utils/             # Utility functions
│   └── customFilter.js # Custom filter implementation
├── App.jsx            # Main app component
├── main.jsx           # App entry point
└── index.css          # Global styles with Tailwind
```

## Key Features Explained

### Custom Filter Implementation
The app uses a custom `MyFilter` function instead of JavaScript's built-in `.filter()` method:

```javascript
// Custom filter function
export const MyFilter = (array, callback) => {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    if (callback(array[i], i, array)) {
      result.push(array[i]);
    }
  }
  return result;
};
```

### Debounced Search
Search input uses 500ms debouncing to prevent excessive API calls:

```javascript
const debounceTimer = setTimeout(() => {
  onSearch(query);
}, 500);
```

### Infinite Scrolling
Uses Intersection Observer API for efficient infinite scrolling:

```javascript
const observer = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      loadMore();
    }
  },
  { threshold: 0.1 }
);
```

### Search History
Saves and displays the last 5 search queries using localStorage:

```javascript
const newHistory = [query, ...searchHistory.slice(0, 4)];
setSearchHistory(newHistory);
localStorage.setItem('movieSearchHistory', JSON.stringify(newHistory));
```

## API Integration

The app integrates with the Open Movie Database (OMDb) API:

- **Base URL**: `http://www.omdbapi.com`
- **API Key**: `37fcc0e2` (already configured)
- **Endpoints Used**:
  - `/?s={query}` - Search movies by title
  - `/?t={title}` - Get movie details by title
  - `/?i={imdbID}` - Get movie details by IMDB ID

## Technologies Used

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Custom CSS** - Styled with regular CSS
- **Font Awesome** - Icons
- **OMDb API** - Movie data source

## Deployment

### Netlify Deployment

1. Build the project:
```bash
npm run build
```

2. Deploy to Netlify:
   - Connect your GitHub repository to Netlify
   - Set build command: `npm run build`
   - Set publish directory: `dist`
   - Deploy!

### Environment Variables

The OMDb API key is already configured in the code. No environment variables needed.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- [Open Movie Database (OMDb)](http://www.omdbapi.com/) for providing the movie data API
- [Font Awesome](https://fontawesome.com/) for the beautiful icons