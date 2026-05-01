// Import the API fetching functions we defined to get photos, videos, and gifs
import {fetchPhotos, fetchVideo, fetchGify} from "../api/mediaApi";
// useEffect is a React Hook that lets you synchronize a component with an external system or run code when variables change
import { useEffect } from "react";
// Import Redux hooks: useSelector reads data from the store, useDispatch sends actions to update the store
import { useSelector, useDispatch } from "react-redux";
// Import our state-updating actions from the Redux slice
import { setQuery, setLoading, setResults, setError } from "../redux/features/searchSlice";
import ResultCard from "./ResultCard";

const ResultGrid = () => {
  // 'dispatch' allows us to send commands (actions) to our Redux store
  const dispatch = useDispatch();
  
  // 'useSelector' grabs the exact pieces of state we need from our Redux store (state.search)
  const {query, activeTab, results, loading, error} = useSelector((state) => state.search);

  // This is an asynchronous function that handles fetching the data
  const getData = async ()=>{
    // Safety check: if the user hasn't typed a query yet, don't do anything
    if(!query) return; 
    
    // Tell Redux that we are currently loading data (this will show a loading message)
    dispatch(setLoading());
    
    try {
      let data;
      
      // Depending on which tab is active, we call the correct API function
      if(activeTab === 'photos'){
        data = await fetchPhotos(query); // Fetch from Unsplash
      }
      else if(activeTab === 'videos'){
        data = await fetchVideo(query);  // Fetch from Pexels
      }
      else if(activeTab === 'gifs'){
        data = await fetchGify(query);   // Fetch from Giphy
      }
      
      // Once data successfully comes back, save it into the Redux store!
      dispatch(setResults(data));
    } catch (err) {
      // If the API call fails (like no internet), save the error message into Redux
      dispatch(setError(err.message));
    }
  }

  // useEffect watches the [query, activeTab] array. 
  // Any time the user types a new query OR clicks a different tab, it runs getData() automatically!
  useEffect(() => {
    getData();
  },[query, activeTab])

  return (
    <div className="pt-2">
        {/* Conditional Rendering: Only show the error message if an error exists */}
        {error && <div className="bg-red-500/10 border border-red-500 rounded p-4 text-red-500 text-center my-10">{error}</div>}

        {/* Conditional Rendering: Improved loading animation */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 px-10 gap-4">
            <div className="w-12 h-12 border-4 border-gray-800 border-t-indigo-500 rounded-full animate-spin"></div>
            <p className="text-indigo-400 font-semibold animate-pulse text-xl tracking-widest uppercase">Fetching amazing content...</p>
          </div>
        )}
        
        {/* Responsive grid: 1 column small, 2 medium, 3 large, 4 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-20">
            
            {/* If we aren't loading, AND "photos" is active, loop over the photo results array */}
            {!loading && activeTab === 'photos' && results?.results?.map((item) => (
                <ResultCard key={item.id} item={{ 
                  id: item.id, 
                  type: 'photo', 
                  title: item.alt_description || 'Untitled Photo', 
                  src: item.urls.small, 
                  url: item.links.html 
                }} />
            ))}

            {/* If we aren't loading, AND "videos" is active, loop over the video results array */}
            {!loading && activeTab === 'videos' && results?.videos?.map((item) => (
                <ResultCard key={item.id} item={{ 
                  id: item.id, 
                  type: 'video', 
                  title: item.url.split('/')[4]?.replace(/-/g, ' ') || 'Untitled Video', 
                  src: item.video_files[0]?.link, 
                  url: item.url 
                }} />
            ))}

            {/* If we aren't loading, AND "gifs" is active, loop over the gif results array */}
            {!loading && activeTab === 'gifs' && results?.data?.map((item) => (
                <ResultCard key={item.id} item={{ 
                  id: item.id, 
                  type: 'gif', 
                  title: item.title || 'Untitled GIF', 
                  src: item.images.fixed_height.url, 
                  url: item.url 
                }} />
            ))}
        </div>
    </div>
  )
}

export default ResultGrid