import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from '../hooks'
import '../styles/gallery.css'

const assets = import.meta.glob('../assets/gallery/image*.{jpg,jpeg,png,webp}', {
  eager: true, import: 'default', query: '?url',
})
const photos = Object.entries(assets)
  .filter(([path]) => /\/image\d+\./.test(path))
  .sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }))
  .map(([, url]) => url)

export default function PhotoGallery() {
  return photos.length ? <Carousel /> : null
}

function Carousel() {
  const track = useRef(null)
  const visible = useInView(track)
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hover, setHover] = useState(false)

  function move(step) {
    const el = track.current
    const next = (index + step + photos.length) % photos.length
    el.scrollTo({ left: next * el.clientWidth, behavior: reduced ? 'instant' : 'smooth' })
  }

  useEffect(() => {
    if (photos.length < 2 || paused || hover || reduced || !visible) return
    const timer = setInterval(() => { if (!document.hidden) move(1) }, 4500)
    return () => clearInterval(timer)
  }, [index, paused, hover, reduced, visible])

  return <section className="section photo-gallery" aria-labelledby="gallery-title">
    <div className="container">
      <h2 id="gallery-title">Hackathon <span className="grad-text">Gallery</span></h2>
      <div className="gallery-frame" onPointerEnter={e => setHover(e.pointerType === 'mouse')} onPointerLeave={() => setHover(false)}>
        <div className="gallery-track" ref={track} tabIndex={0} aria-label="Hackathon photos"
          onFocus={() => setPaused(true)} onPointerDown={() => setPaused(true)}
          onKeyDown={e => {
            if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
              e.preventDefault()
              move(e.key === 'ArrowLeft' ? -1 : 1)
            }
          }}
          onScroll={e => { const el = e.currentTarget; setIndex(Math.round(el.scrollLeft / el.clientWidth)) }}>
          {photos.map((src, i) => <figure key={src}><img src={src} alt={'Hackathon photo ' + (i + 1)} loading="lazy" decoding="async" /></figure>)}
        </div>
        {photos.length > 1 && <div className="gallery-controls">
          <span>{String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</span>
          {!reduced && <button onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>}
          <button aria-label="Previous photo" onClick={() => { setPaused(true); move(-1) }}>←</button>
          <button aria-label="Next photo" onClick={() => { setPaused(true); move(1) }}>→</button>
        </div>}
      </div>
    </div>
  </section>
}
