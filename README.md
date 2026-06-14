# Weather Vibes 🌤️

A simple static weather app UI that fetches current weather data from **WeatherAPI**.

## Files
- `vishal.html` (entry page)
- `style.css` (UI styling)
- `script.js` (API call + DOM updates)

## How it works
- `script.js` calls WeatherAPI using the API key hardcoded in the file:
  - `const API_KEY = "...";`
- It updates these elements in `vishal.html`:
  - `#city`, `#temp`, `#condition`, `#humidity`, `#wind`

## Setup
### Open locally
1. Simply open `vishal.html` in your browser.
2. Enter a city name and click **Search**.

### Important: WeatherAPI key
Because this is a **static frontend** (no backend), the API key cannot be fully hidden.

## Deploy to GitHub Pages
1. Create a GitHub repo and push the code.
2. Go to **Settings → Pages**.
3. Set **Build and deployment** to **Deploy from a branch**.
4. Set **Branch** to `main` and **Folder** to `/ (root)`.

After publishing, open the provided GitHub Pages URL.

## Notes
- If the API request fails, check that your WeatherAPI key works and that your city name is valid.

