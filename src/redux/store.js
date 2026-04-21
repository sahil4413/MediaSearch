// configureStore is the official Redux Toolkit function used to create a centralized Redux store
import { configureStore } from "@reduxjs/toolkit";
// Import our searchReducer that we created using createSlice
import searchReducer from "./features/searchSlice";
import collectionReducer from "./features/collectionSlice";

// We create and export the global Redux store here
export const store = configureStore({
    // The "reducer" object combines all our individual slices into one giant global state tree
    reducer: {
        // Here, we tie the 'search' slice of state to our searchReducer logic
        // This means any data related to 'state.search' will be handled by searchSlice!
        search: searchReducer,
        collection: collectionReducer
    }
})