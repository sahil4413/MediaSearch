import { useDispatch, useSelector } from "react-redux"
import CollectionCard from "../components/CollectionCard"
import { clearCollection } from '../redux/features/collectionSlice'


const CollectionPage = () => {

  const collection = useSelector(state => state.collection.items)

  const dispatch = useDispatch()

  const clearAll = () => {
    dispatch(clearCollection())
  }

  return (
    <div className="py-6">

      {collection.length > 0 ? (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center justify-between mb-8 border-b border-gray-800 pb-4">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400 tracking-wider">
            YOUR COLLECTIONS
          </h2>
          <button onClick={() => {
            clearAll()
          }} className="w-full sm:w-auto active:scale-95 transition-all outline-none cursor-pointer border border-red-500 hover:bg-red-600 hover:text-white text-red-500 px-6 py-3 text-md font-semibold rounded-full shadow-lg">Clear All</button>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-32 space-y-4">
          <h2 className="text-4xl text-gray-500 font-bold tracking-widest text-center">
            COLLECTION IS EMPTY
          </h2>
          <p className="text-gray-400 text-lg">Click the search button up top to find and save media!</p>
        </div>
      )}

      {/* Utilize the identical grid setup from ResultGrid for consistency */}
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-20'>
        {collection.map((item, idx) => {
          return <CollectionCard key={item.id || idx} item={item} />
        })}
      </div>
    </div>
  )
}

export default CollectionPage