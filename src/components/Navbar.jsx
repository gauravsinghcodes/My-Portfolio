import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { profile } from '../data/profile'

function ThemeButton() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  function toggleTheme() {
    const root = document.documentElement
    const next = root.classList.toggle('dark')
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--paper').trim()
    setDark(next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      // The theme still works when the browser blocks storage.
    }
  }

  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'
  return (
    <button className="icon-button" onClick={toggleTheme} aria-label={label} title={label}>
      {dark ? <Sun size={21} /> : <Moon size={21} />}
    </button>
  )
}

function useScrollNavigation(sections) {
  const [current, setCurrent] = useState(sections[0].id)
  const progressRef = useRef(null)

  useEffect(() => {
    const elements = sections.map(({ id }) => document.getElementById(id))
    function update() {
      const root = document.documentElement
      const distance = root.scrollHeight - root.clientHeight
      const fraction = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0
      const atBottom = distance > 0 && Math.ceil(window.scrollY) >= distance
      const active = atBottom ? elements.at(-1) : elements.findLast(el => el.getBoundingClientRect().top <= 120)
      progressRef.current.style.transform = `scaleX(${atBottom ? 1 : fraction})`
      setCurrent(active?.id ?? sections[0].id)
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [sections])

  return { current, progressRef }
}

export default function Navbar({ sections }) {
  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)
  const { current, progressRef } = useScrollNavigation(sections)

  function closeMenu() {
    setOpen(false)
  }

  function onKeyDown(event) {
    if (event.key === 'Escape' && open) {
      closeMenu()
      menuButton.current.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={onKeyDown}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu()
      }}
    >
      <div className="container-width header-inner">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label={`${profile.name} home`}>
          GS
        </a>
        <button className="icon-button menu-toggle" ref={menuButton}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className="navigation" data-open={open} aria-label="Main">
          {sections.map(({ id, label }) => (
            <a href={`#${id}`} key={id} onClick={closeMenu}
              aria-current={current === id ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions flex items-center gap-2 sm:gap-5">
          <ThemeButton />
          <a className="button resume" href={profile.resume} target="_blank" rel="noreferrer" onClick={closeMenu}>
            Resume <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
      {open && <div className="menu-backdrop" aria-hidden="true" onClick={closeMenu} />}
      <span ref={progressRef} className="scroll-progress" aria-hidden="true" />
    </header>
  )
}
