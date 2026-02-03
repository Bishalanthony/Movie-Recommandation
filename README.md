# MovieFlix - Movie Recommendation System

A Netflix-style movie recommendation system with a modern, responsive interface.

## Features

- 🎬 **Netflix-style Interface** - Beautiful, modern UI inspired by Netflix
- 🔍 **Search Functionality** - Search for any movie in the database
- 🎯 **Smart Recommendations** - Personalized movie suggestions based on your viewing history
- 📊 **Multiple Categories** - Browse trending, top-rated, action, comedy, and drama movies
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile devices
- 🎭 **Detailed Movie Info** - View comprehensive details including cast, director, and similar movies
- 💾 **Watchlist** - Save movies to watch later
- ⭐ **Ratings & Reviews** - See ratings from TMDB community

## Setup Instructions

### 1. Get TMDB API Key

1. Go to [The Movie Database (TMDB)](https://www.themoviedb.org/)
2. Create a free account or sign in
3. Go to Settings → API → [Create API Key](https://www.themoviedb.org/settings/api)
4. Choose "Developer" option
5. Fill in the application details (you can use dummy information for personal use)
6. Copy your API Key (v3 auth)

### 2. Configure the Application

1. Open `script.js` file
2. Find this line at the top:
   ```javascript
   const API_KEY = 'YOUR_TMDB_API_KEY_HERE';
   ```
3. Replace `YOUR_TMDB_API_KEY_HERE` with your actual API key:
   ```javascript
   const API_KEY = 'your_actual_api_key_here';
   ```

### 3. Run the Application

**Option A: Using a simple HTTP server (Recommended)**

If you have Python installed:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then open your browser and go to: `http://localhost:8000`

**Option B: Using Node.js**

If you have Node.js installed:
```bash
npx http-server -p 8000
```

Then open your browser and go to: `http://localhost:8000`

**Option C: Direct file opening**

Simply double-click the `index.html` file. However, some features might not work due to CORS restrictions.

## File Structure

```
movie-recommendation-system/
│
├── index.html          # Main HTML structure
├── styles.css          # Styling and animations
├── script.js           # JavaScript logic and API integration
└── README.md          # This file
```

## How the Recommendation System Works

The system uses a simple but effective algorithm:

1. **Tracking**: Monitors which movies you view
2. **Genre Analysis**: Identifies your preferred genres based on viewing history
3. **Personalization**: Recommends highly-rated movies from your favorite genres
4. **Filtering**: Excludes movies you've already seen
5. **Persistence**: Saves your preferences in browser localStorage

## Features Breakdown

### Movie Categories
- **Trending Now**: Most popular movies this week
- **Top Rated**: Highest rated movies of all time
- **Action & Adventure**: Action-packed movies
- **Comedy**: Funny and entertaining films
- **Drama**: Dramatic and emotional stories
- **Recommended For You**: Personalized based on your history

### Movie Details Modal
- High-quality backdrop image
- Movie overview and description
- Release year and runtime
- Rating from TMDB community
- Cast and director information
- Similar movie suggestions
- Add to watchlist functionality

## Browser Compatibility

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

## Data Source

This application uses [The Movie Database (TMDB) API](https://www.themoviedb.org/documentation/api):
- Free API with generous rate limits
- Comprehensive movie database
- High-quality images and metadata
- Regular updates

## Privacy

- All user preferences are stored locally in your browser
- No data is sent to external servers (except TMDB API calls)
- Your viewing history never leaves your device

## Limitations

- This is a demonstration system - it doesn't stream actual movies
- API has rate limits (check TMDB documentation)
- Requires internet connection to fetch movie data

## Future Enhancements

Potential features you could add:
- User authentication system
- Advanced filtering options
- Movie trailers integration
- Social features (share recommendations)
- TV shows support
- Multi-language support
- Dark/light theme toggle

## Legal Notice

This is an educational project demonstrating:
- Frontend web development
- API integration
- Recommendation algorithms
- Responsive design

**Important**: This system only displays movie information and does not host or stream copyrighted content. All movie data and images are provided by TMDB API.

## Troubleshooting

**Problem**: "Please add your TMDB API key" alert
**Solution**: Make sure you've added your API key in script.js

**Problem**: Movies not loading
**Solution**: Check browser console for errors. Ensure API key is valid and you have internet connection.

**Problem**: CORS errors when opening index.html directly
**Solution**: Use a local web server (see Setup Instructions above)

**Problem**: Images not showing
**Solution**: Check if TMDB image CDN is accessible from your network

## Credits

- Movie data provided by [The Movie Database (TMDB)](https://www.themoviedb.org/)
- Design inspired by Netflix
- Created as an educational demonstration

## License

This is a demonstration project for educational purposes. Please respect TMDB's API terms of service and movie copyright laws.

---

Enjoy your movie browsing experience! 🎬🍿