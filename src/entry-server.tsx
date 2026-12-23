import { renderToString } from 'react-dom/server'
import App from './App'
import { links } from './config/links'

export const render = () => renderToString(<App />)
export const site = links.site.replace(/\/+$/, '')
