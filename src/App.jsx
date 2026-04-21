import { useState } from "react";
import { useSelector } from "react-redux";
import HomePage from "./pages/homePage";
import CollectionPage from "./pages/CollectionPage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// App is the primary parent component for our application
const App = () => {
  // Grab the collection items to display the count in the header
  const { items } = useSelector((state) => state.collection);
  
  // Simple local state to handle routing between Home and Collection views
  const [currentPage, setCurrentPage] = useState("home");

  return (
    // Wrap everything in a dark-themed container
    <div className="min-h-screen bg-black text-gray-100 font-sans">
      <header className="flex flex-col sm:flex-row justify-between items-center px-6 sm:px-10 py-6 bg-gray-900 border-b border-gray-800 shadow-md">
        <h1 className="text-3xl font-extrabold text-white tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400 mb-4 sm:mb-0 cursor-pointer" onClick={() => setCurrentPage("home")}>
          MediaSearch
        </h1>
        <div className="flex gap-4">
          <button 
            onClick={() => setCurrentPage("home")}
            className={`font-semibold py-2 px-6 rounded-full transition-all active:scale-95 ${currentPage === 'home' ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.4)]' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}>
            SEARCH
          </button>
          <button 
            onClick={() => setCurrentPage("collection")}
            className={`font-semibold py-2 px-6 rounded-full transition-all active:scale-95 ${currentPage === 'collection' ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.4)]' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}>
            ADDED TO COLLECTIONS ({items ? items.length : 0})
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {currentPage === "home" ? <HomePage /> : <CollectionPage />}
      </main>
      
      {/* Container for popup toast notifications */}
      <ToastContainer />
    </div>
  )
}

// Export the App component so it can be injected into the main DOM in 'main.jsx'
export default App