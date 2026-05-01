import React from 'react'
// useState allows us to keep local memory (state) inside this specific component
import { useState } from 'react'
// useDispatch lets us execute Redux actions to update the global app state
import { useDispatch } from 'react-redux'
// Import the action needed to update the global search query
import { setQuery } from '../redux/features/searchSlice'

const SearchBar = () => {
  // text: current value of what the user is typing
  // setText: a specialized function used to update 'text'
  const [text, setText] = useState("");

  // Initialize dispatch so we can send our search text over to Redux
  const dispatch = useDispatch();

  // This function runs the moment the user clicks 'Search' or hits Enter
  const submitHandler = (e) => {
    // Prevent the default HTML form behavior (which naturally reloads the entire webpage)
    e.preventDefault(); 
    
    // Dispatch our Redux action to save the typed keyword into our global state
    dispatch(setQuery(text)); 
    
    // Clear the input box so it's ready for a new search
    setText(""); 
  }

  return (
    <div className="pt-10 pb-4">
        {/* We use an HTML <form> so the user can submit the search simply by pressing 'Enter' */}
        <form onSubmit={submitHandler} className='flex flex-col sm:flex-row gap-3 shadow-lg rounded-xl overflow-hidden'>
            
            <input
            // Tie the input's value directly to our 'text' state
            value={text}
            // Every time the user types a keystroke, React updates our 'text' state instantly!
            onChange={(e)=>{
              setText(e.target.value)
            }}
            required /* Forces the user to type something before hitting submit */
            className='bg-gray-800 border-none text w-full text-white px-5 py-4 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 placeholder-gray-400 text-lg'
             type ="text" 
             placeholder='Search anything...' />
             
            <button className='w-full sm:w-auto bg-indigo-600 font-semibold cursor-pointer text-white px-8 py-4 transition-colors hover:bg-indigo-500'>Search</button>
        </form>
    </div>
  )
}

export default SearchBar