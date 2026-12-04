import './app.css'
import App from './App.svelte'
import { mount } from 'svelte'
import { splitPath } from './i18n/locales.ts'
import { loadCatalog, setLocale } from './i18n/i18n.svelte.ts'

// Load the URL's language before the first render: the page paints once,
// already translated. The generated HTML for each route modulepreloads
// this catalog, so it arrives in parallel with the entry.
const { locale } = splitPath(location.pathname)
loadCatalog(locale).then((m) => {
  setLocale(locale, m)
  mount(App, { target: document.getElementById('app')! })
})
