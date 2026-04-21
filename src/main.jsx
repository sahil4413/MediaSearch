// Import StrictMode to help detect potential problems in our React app during development
import { StrictMode } from 'react'
// createRoot handles injecting our React application into the browser's raw HTML DOM
import { createRoot } from 'react-dom/client'
// Import tailwind CSS configuration
import './index.css'
// Import our parent App component
import App from './App.jsx'

// Provider is essentially a giant wrapper component given to us by react-redux
// It allows any component inside of it to access the Redux global store!
import { Provider } from 'react-redux'
// Import the actual centralized store we set up in store.js
import { store } from './redux/store.js'

// Grab the HTML element with id='root' and "render" (inject) our React code inside of it
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* By wrapping <App /> in <Provider>, ALL components in our entire app get access to Redux! */}
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
