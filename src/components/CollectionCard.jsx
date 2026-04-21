/* eslint-disable react/prop-types */

import { useDispatch } from 'react-redux';
import { removeCollection, removeToast } from '../redux/features/collectionSlice';

const CollectionCard = ({item}) => {

    const dispatch = useDispatch()

    const removeFromCollection = (item)=>{
        dispatch(removeCollection(item.id))
        dispatch(removeToast())
    }
    
    return (
        <div className='w-full h-80 bg-gray-900 border border-gray-800 hover:border-red-500 transition-colors duration-300 rounded-xl overflow-hidden relative group shadow-lg'>
            <a target='_blank' rel='noreferrer' className='h-full w-full block' href={item.url}>
                {item.type === 'photo' && <img className='h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500' src={item.src} alt={item.title} />}
                {item.type === 'video' && <video className='h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500' autoPlay loop muted src={item.src}></video>}
                {item.type === 'gif' && <img className='h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500' src={item.src} alt={item.title} />}
            </a>
            
            {/* Dark gradient for text contrast */}
            <div className='flex justify-between items-end px-5 py-5 absolute bottom-0 w-full text-white bg-gradient-to-t from-black via-black/70 to-transparent pt-16 pointer-events-none'>
                <h2 className='text-md font-medium tracking-wide capitalize truncate mr-4 text-shadow-sm pointer-events-auto flex-1' title={item.title}>
                    {item.title}
                </h2>
                <button
                    onClick={() => {
                        removeFromCollection(item)
                    }}
                    className='bg-red-600 hover:bg-red-500 active:scale-95 text-white rounded-md px-4 py-1.5 cursor-pointer font-semibold shadow pointer-events-auto transition-colors'
                >
                    Remove
                </button>
            </div>
        </div>
    )
}

export default CollectionCard