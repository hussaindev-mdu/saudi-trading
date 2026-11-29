import { useEffect, useState } from 'react'

const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')

function getPathname() {
  const pathname = window.location.pathname || '/'
  return pathname.startsWith(basePath) ? pathname.slice(basePath.length) || '/' : pathname
}

export function usePathname() {
  const [pathname, setPathname] = useState(getPathname)

  useEffect(() => {
    const handlePopState = () => setPathname(getPathname())
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  return pathname.replace(/\/$/, '') || '/'
}
