import { useEffect, useRef, useState } from 'react'
import { config } from '../config'
import { brandingMethods } from '../data/content'
import { categories } from '../data/categories'
import Icon from './Icon'
import { Link } from '../router'

const mediaBase = `${import.meta.env.BASE_URL}media/`

const heroStats = [
  { value: `${categories.length}+`, label: 'Gift categories' },
  { value: `${brandingMethods.length}`, label: 'Branding methods' },
  { value: 'KSA', label: 'Nationwide delivery' },
]

// Respect reduced-motion: show the poster frame instead of autoplaying.
const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

// iPhone / iPad (iPadOS reports itself as a Mac with touch support).
const isAppleMobile = () => /iPhone|iPad|iPod/.test(navigator.userAgent)
  || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

export default function Hero() {
  const videoRef = useRef(null)
  const userPausedRef = useRef(false)
  const [autoPlay] = useState(() => !prefersReducedMotion())
  const [playing, setPlaying] = useState(false)
  // The still image stays underneath; the video only fades in once frames are actually playing.
  const [videoShown, setVideoShown] = useState(false)
  // iPhone only: a play button appears when Safari refuses to autoplay (e.g. Low Power Mode).
  const [iosNeedsTap, setIosNeedsTap] = useState(() => isAppleMobile() && prefersReducedMotion())

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const ios = isAppleMobile()
    const onPlaying = () => {
      setPlaying(true)
      setVideoShown(true)
      setIosNeedsTap(false)
    }
    const markBlocked = () => {
      if (ios && video.paused) setIosNeedsTap(true)
    }
    const onPause = () => setPlaying(false)
    const tryPlay = () => {
      if (!autoPlay || userPausedRef.current || !video.paused) return
      // Autoplay can be refused (e.g. iPhone Low Power Mode); the still image remains visible.
      video.play()?.catch(markBlocked)
    }
    // A blocked autoplay is allowed again after the visitor's first tap anywhere on the page.
    const onFirstGesture = () => tryPlay()
    const onVisible = () => {
      if (document.visibilityState === 'visible') tryPlay()
    }

    // React does not write the `muted` attribute to the DOM; iOS Safari needs it to allow autoplay.
    video.muted = true
    video.defaultMuted = true
    video.setAttribute('muted', '')
    video.setAttribute('playsinline', '')
    video.setAttribute('webkit-playsinline', '')
    // Low Power Mode can refuse silently, so also check after a short wait.
    const blockedTimer = autoPlay ? window.setTimeout(markBlocked, 2500) : 0
    video.addEventListener('playing', onPlaying)
    video.addEventListener('pause', onPause)
    video.addEventListener('canplay', tryPlay)
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('touchend', onFirstGesture, { once: true, passive: true })
    window.addEventListener('click', onFirstGesture, { once: true })
    tryPlay()

    return () => {
      window.clearTimeout(blockedTimer)
      video.removeEventListener('playing', onPlaying)
      video.removeEventListener('pause', onPause)
      video.removeEventListener('canplay', tryPlay)
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('touchend', onFirstGesture)
      window.removeEventListener('click', onFirstGesture)
    }
  }, [autoPlay])

  const playFromTap = () => {
    const video = videoRef.current
    if (!video) return
    userPausedRef.current = false
    video.muted = true
    video.play()?.catch(() => {})
  }

  const togglePlayback = () => {
    const video = videoRef.current
    if (!video) return
    userPausedRef.current = !video.paused
    if (video.paused) video.play()?.catch(() => setPlaying(false))
    else video.pause()
  }

  return (
    <section aria-labelledby="hero-title" className="hero-section" id="home">
      <div aria-hidden="true" className={`hero-media${videoShown ? ' is-playing' : ''}`}>
        <img alt="" className="hero-poster" decoding="async" fetchPriority="high" src={`${mediaBase}hero-gifts-poster.jpg`} />
        <video
          autoPlay={autoPlay}
          className="hero-video"
          disablePictureInPicture
          disableRemotePlayback
          loop
          muted
          playsInline
          preload={autoPlay ? 'auto' : 'none'}
          ref={videoRef}
          tabIndex={-1}
        >
          <source media="(max-width: 860px)" src={`${mediaBase}hero-gifts-720.mp4`} type="video/mp4" />
          <source src={`${mediaBase}hero-gifts.mp4`} type="video/mp4" />
        </video>
        <div className="hero-scrim" />
        <div className="hero-grain" />
      </div>

      {iosNeedsTap && (
        <button aria-label="Play video" className="hero-play" onClick={playFromTap} type="button">
          <span aria-hidden="true" className="hero-play-ring" />
          <Icon name="play" size={24} />
        </button>
      )}

      <div className="hero-inner content-width">
        <div className="hero-copy">
          <span className="hero-eyebrow">
            <span className="hero-eyebrow-line" aria-hidden="true" />
            <span dir="rtl" lang="ar">هدايا الشركات بالجملة</span>
            <span className="hero-eyebrow-line" aria-hidden="true" />
          </span>
          <h1 id="hero-title">
            Corporate gifts, <em>crafted</em> to carry your name.
          </h1>
          <p className="hero-lead">Premium wholesale gifts for Saudi businesses — branded with your logo, presented with care and delivered across the Kingdom.</p>
          <div className="hero-actions">
            <Link className="button button--gold" href="/contact">Request wholesale prices <Icon name="arrow" size={18} /></Link>
            <a className="button button--glass" href={config.catalogUrl} rel="noreferrer" target="_blank">Explore the 2027 catalog</a>
          </div>
        </div>
      </div>

      <div className="hero-footer content-width">
        <div className="hero-footer-start">
          <dl className="hero-stats">
            {heroStats.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
          <button
            aria-label={playing ? 'Pause background video' : 'Play background video'}
            className="hero-video-toggle"
            onClick={togglePlayback}
            type="button"
          >
            <Icon name={playing ? 'pause' : 'play'} size={15} />
          </button>
        </div>
        <a className="hero-scroll" href="#products">
          <span>Discover</span>
          <span aria-hidden="true" className="hero-scroll-line" />
        </a>
      </div>
    </section>
  )
}
