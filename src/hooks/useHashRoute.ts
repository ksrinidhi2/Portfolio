import { useEffect, useState } from 'react'

/** Home page, or a project page at #/work/<project id>. */
export type Route = { kind: 'home' } | { kind: 'project'; id: string }

function parse(hash: string): Route {
  const match = /^#\/work\/([a-z0-9-]+)$/i.exec(hash)
  return match ? { kind: 'project', id: match[1] } : { kind: 'home' }
}

/** Follows the URL hash, so project pages work without a router library. */
export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash))

  useEffect(() => {
    const onChange = () => setRoute(parse(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}
