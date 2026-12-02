export function Link({ href, onClick, ...props }) {
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')
  const navigate = (event) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) return
    event.preventDefault()
    window.history.pushState({}, '', `${basePath}${href}`)
    window.dispatchEvent(new PopStateEvent('popstate'))
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const isInternal = href?.startsWith('/') && !href.startsWith('//')
  return <a {...props} href={isInternal ? `${basePath}${href}` : href} onClick={navigate} />
}
