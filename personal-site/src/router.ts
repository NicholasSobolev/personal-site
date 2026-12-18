import { useSyncExternalStore } from 'react'

const subscribe = (onChange: () => void) => {
  window.addEventListener('popstate', onChange)
  return () => window.removeEventListener('popstate', onChange)
}

// Keep existing /blog links working for the Writing section and individual posts.
const getPath = () =>
  window.location.pathname.replace(/\/+$/, '').replace(/^\/blog(?=\/|$)/, '/writing') || '/'

export const usePath = () => useSyncExternalStore(subscribe, getPath)

export const navigate = (to: string) => {
  if (to !== getPath()) {
    window.history.pushState(null, '', to)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }
  window.scrollTo(0, 0)
}
