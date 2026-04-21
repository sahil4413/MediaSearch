// createSlice provides a simple way to create a Redux "slice" of state and auto-generates action creators
import {createSlice} from "@reduxjs/toolkit";

const searchSlice = createSlice({
    // The name of this specific slice in our global Redux store
    name: "search",
    
    // The initial default values for our state variables when the app first loads up
    initialState: {
        query: "",           // Keyword typed into the SearchBar
        activeTab: 'photos', // Tracks which tab is active (photos, videos, or gifs)
        results: [],         // The array where we store media data fetched from APIs
        loading: false,      // Tracks whether we are currently fetching data (spins a loader)
        error: null,         // Holds onto any error message if an API request fails
    },
    
    // Reducers are simple functions that define exactly HOW our state should be updated
    reducers: {
        // Updates the query state based on the payload (the data we passed into this action)
        setQuery: (state, action) => {
            state.query = action.payload;
        },
        // Updates which tab is active
        setActiveTab: (state, action) => {
            state.activeTab = action.payload;
        },
        // Saves our fetched API data, and turns off the loading indicator simultaneously
        setResults: (state, action) => {
            state.loading = false;
            state.results = action.payload;
        },
        // Triggers the loading mode, and safely clears any old errors
        setLoading: (state) => {
            state.loading = true;
            state.error = null;
        },
        // Captures an error string and stops the loading indicator
        setError: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        // A utility function to completely wipe out our results and start fresh
        clearResults: (state) => {
            state.results = [];
            state.error = null;
        },
    },
})

// Export the auto-generated action methods so our React components can use 'dispatch(actionName())'
export const {
    setQuery,
    setActiveTab, 
    setResults, 
    setLoading, 
    setError, 
    clearResults
} = searchSlice.actions;

// Export the reducer function so it can be wired into the main Redux Store
export default searchSlice.reducer;