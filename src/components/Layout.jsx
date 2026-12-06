import React, { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Footer from './Footer'

const sections = [
  ['#services', 'Services'], ['#projects', 'Work'], ['#about', 'About'], ['#contact', 'Contact'],
]
function getSectionElement(documentObject, hash) {
  if (typeof hash !== 'string' || hash.length < 2 || hash[0] !== '#') return null
  try { return documentObject.getElementById(decodeURIComponent(hash.slice(1))) }
  catch { return null }
}

export default function Layout({ children }) {
  const location = useLocation()
  const [opened, setOpened] = useState(false)
  const toggle = useRef(null)
  const main = useRef(null)
  const transferFocus = useRef(false)
  useEffect(() => {
    const shouldFocus = transferFocus.current
    transferFocus.current = false
    if (!location.hash) {
      if (shouldFocus) main.current?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
      return
    }
    const target = getSectionElement(document, location.hash)
    if (shouldFocus) target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'start' })
  }, [location.key, location.pathname, location.hash])

  const chooseLink = event => {
    if (event?.metaKey || event?.ctrlKey || event?.shiftKey || event?.altKey) return
    transferFocus.current = true
    setOpened(false)
  }
  return <div className="p-layout">
    <a className="p-skip" href="#main-content">Skip to content</a>
    <header className="p-header" onBlur={event => {
      if (opened && !event.currentTarget.contains(event.relatedTarget)) setOpened(false)
    }} onKeyDown={event => {
      if (event.key === 'Escape' && opened) {
        event.preventDefault()
        setOpened(false)
        toggle.current?.focus()
      }
    }}>
      <div className="p-header-inner p-shell">
        <Link className="p-brand" to="/" onClick={chooseLink} aria-label="Ermias Tadesse, home"><span aria-hidden="true">ET<span>.</span></span><b aria-hidden="true">ERMIAS<br/>TADESSE</b></Link>
        <button className="p-menu" type="button" ref={toggle} onClick={() => setOpened(value => !value)} aria-expanded={opened} aria-controls="portfolio-nav" aria-label={opened ? 'Close menu' : 'Open menu'}>{opened ? <X aria-hidden="true"/> : <Menu aria-hidden="true"/>}</button>
        <nav aria-label="Main navigation" className={`p-nav ${opened ? 'p-nav--open' : ''}`} id="portfolio-nav">
          {sections.map(([hash, title]) => <Link key={hash} to={{ pathname: '/', hash }} onClick={chooseLink}>{title}</Link>)}
          <Link to="/blog" onClick={chooseLink} aria-current={location.pathname === '/blog' ? 'page' : undefined}>Blog</Link>
          <Link to="/resume" onClick={chooseLink} aria-current={location.pathname === '/resume' ? 'page' : undefined}>CV <ArrowUpRight size={14} aria-hidden="true"/></Link>
        </nav>
        <Link className="p-header-contact" to="/#contact" onClick={chooseLink}>Let’s talk <ArrowUpRight size={15} aria-hidden="true"/></Link>
      </div>
    </header>
    <main id="main-content" tabIndex={-1} ref={main}>{children}</main>
    <Footer/>
  </div>
}
