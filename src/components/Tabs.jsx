import React from 'react'
// useDispatch lets us send actions to Redux, useSelector lets us read data from Redux
import { useDispatch, useSelector } from 'react-redux'
// Import the action that updates which tab is currently active
import { setActiveTab } from '../redux/features/searchSlice'

const Tabs = () => {
  // An array defining the layout and keys for our navigation tabs
  const tabs  = [
    {id:1, label:"photos"},
    {id:2, label:"videos"},
    {id:3, label:"gifs"},
  ]

  // Initialize the dispatch function so we can send updates to Redux
  const dispatch = useDispatch();
  
  // Read the current 'activeTab' from the Redux store state
  // Whenever the active tab changes in the store, this component will automatically re-render!
  const activeTab = useSelector((state) => state.search.activeTab);

  return (
    <div className='flex flex-wrap justify-center gap-3 pb-8 pt-4'>
     {/* Loop through our tabs array and render a button for each one */}
     {tabs.map(function(elem, idx){
        return <button 
        // Dynamic styling: If this tab is the "active" one, make it blue. Otherwise, make it gray.
        className={`${activeTab === elem.label ? "bg-indigo-600 shadow-[0_0_10px_rgba(79,70,229,0.5)]" : "bg-gray-800 hover:bg-gray-700"} uppercase tracking-wider font-semibold text-white px-5 py-3 rounded-full cursor-pointer transition-all active:scale-95 min-w-[100px] text-center`}
        // React needs a unique 'key' when looping over arrays to keep track of elements efficiently
        key={idx}
        // When the user clicks this tab, we dispatch an action to tell Redux to update the global 'activeTab' state
        onClick={()=>{
            dispatch(setActiveTab(elem.label))
        }}
        >
          {elem.label}
        </button>
     })}
    </div>
  )
}

export default Tabs