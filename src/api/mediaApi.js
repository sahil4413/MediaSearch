// Import axios, a popular library used to make HTTP requests to external APIs
import axios from 'axios';

// Load our secret API keys from the .env file using Vite's environment variable syntax
const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY;
const GIPHY_KEY = import.meta.env.VITE_GIPHY_KEY;


/* FETCHING PHOTOS FROM UNSPLASH API */
// We use the 'async' keyword because fetching data takes time. It returns a Promise.
export async function fetchPhotos(query){
    // 'await' pauses the function until the API responds with our data
    const res = await axios.get('https://api.unsplash.com/search/photos',{
        // 'params' are added to the end of the URL (like ?query=dogs&per_page=10)
        params:{
            query,  /* The search keyword received from the user */
            per_page:16, /* Limit the results to 16 items per page */
            page:1,
        },
        // 'headers' are hidden metadata sent with the request, required for API key authentication
        headers:{
            Authorization: `Client-ID ${UNSPLASH_KEY}`,
        },
    })
    // Return just the 'data' portion of the response so our app can use it easily
    return res.data
}

/* FETCHING VIDEOS FROM PEXELS API */
export async function fetchVideo(query){
    const res  = await axios.get('https://api.pexels.com/v1/videos/search', {
        params:{
            query,
            per_page:16,
            page:1,
        },
        headers:{
            // Pexels requires the raw API key in the Authorization header (no "Client-ID" prefix)
            Authorization: PEXELS_KEY,
        }
    })
    return res.data
}

/* FETCHING GIFS FROM GIPHY API */
export async function fetchGify(query){
    const res  = await axios.get('https://api.giphy.com/v1/gifs/search', {
        params:{
            // Giphy expects the API key as a URL parameter, rather than a hidden header
            api_key: GIPHY_KEY,
            q:query, /* Giphy strictly uses 'q' for the search query parameter */
            limit:16,
            offset:0,
        }
    })
    return res.data
}

/*
Example of an alternative way to set up Axios:
const unsplashApi = axios.create({
    baseURL: "https://api.unsplash.com",
    headers: {
        Authorization: `Client-ID ${UNSPLASH_KEY}`,
    },
});

export const fetchImages = async (query) => {
    const response = await unsplashApi.get(`/search/photos?query=${query}`);
    return response.data.results;
}; 
*/