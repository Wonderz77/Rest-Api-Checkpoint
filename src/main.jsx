// Import React components for rendering
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Import Bootstrap CSS for styling
import 'bootstrap/dist/css/bootstrap.min.css'

// Import custom CSS
import './index.css'

// Import the main App component
import App from './App.jsx'

// Create the root element and render the App component in StrictMode
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)