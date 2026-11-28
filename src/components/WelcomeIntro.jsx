import { useEffect, useRef, useState } from 'react'
import { site } from '../data/portfolio'
import { LogoMark } from './icons'
import Signature from './Signature'
import '../styles/welcome.css'

const storageKey = 'av.welcome.completed'

function firstVisit() {
  if (!window.HTMLDialogElement || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try { return !localStorage.getItem(storageKey) } catch { return true }
}

export default function WelcomeIntro() {
  const [visible, setVisible] = useState(firstVisit)
  const dialog = useRef(null)

  function finish() {
    try { localStorage.setItem(storageKey, '1') } catch { /* Storage may be disabled. */ }
    setVisible(false)
  }

  useEffect(() => {
    if (!visible) return
    const el = dialog.current
    const previous = document.activeElement
    try { el.showModal() } catch { setVisible(false); return }
    const root = document.documentElement
    root.classList.add('welcome-open')
    const timer = window.setTimeout(finish, 9900)
    return () => {
      clearTimeout(timer)
      el.close()
      root.classList.remove('welcome-open')
      const target = previous !== document.body && previous?.isConnected
        ? previous : document.querySelector('main section:target, main section[id="' + location.pathname.slice(1).replace(/[^a-z]/g, '') + '"]') || document.querySelector('main')
      if (target) {
        if (!target.hasAttribute('tabindex') && target.tabIndex < 0) target.tabIndex = -1
        target.focus({ preventScroll: true })
      }
    }
  }, [visible])

  if (!visible) return null
  return <dialog ref={dialog} className="welcome" aria-label={site.name} onCancel={e => { e.preventDefault(); finish() }}>
    <button className="welcome-skip" autoFocus onClick={finish}>Skip Intro</button>
    <div className="welcome-stage">
      <LogoMark size={44} />
      <img className="welcome-photo" src={site.profileImage} alt="" width="114" height="114" />
      <Signature />
      <div className="welcome-caption"><p>{site.tagline}</p><small>aka {site.alias}</small></div>
      <button className="btn btn--ghost" onClick={finish}>Enter Portfolio</button>
    </div>
    <div className="welcome-progress" aria-hidden="true" />
  </dialog>
}
