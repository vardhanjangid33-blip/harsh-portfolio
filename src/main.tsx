import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './styles'

const root = document.getElementById('root')!
// The built page already contains all content as HTML, so it shows even without JavaScript.
if (root.firstElementChild) hydrateRoot(root, <App />)
else createRoot(root).render(<App />)
