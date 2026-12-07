import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Braces, Copy, Globe2, Layers3, Mail, ShieldCheck, Terminal } from 'lucide-react'
import portrait from '@/assets/profile.webp'
import { EMAIL_ADDRESS } from '@/lib/contact'
import './portfolio-preview.css'
import SignalCore from '@/components/home/SignalCore'

const paths = [
  { label: '01 / WEBSITE BUILDS', icon: Globe2, title: 'Make your website easier to use.', description: 'New websites and thoughtful redesigns for small businesses. Make it clear what you do, why it matters and how customers can reach you.', detail: 'Business sites · online shops · responsive design' },
  { label: '02 / IMPROVEMENTS', icon: Layers3, title: 'Improve what’s already there.', description: 'Fix a clumsy mobile layout, update an existing WordPress site, or make contact and enquiry paths more straightforward.', detail: 'WordPress · front-end development · maintenance' },
  { label: '03 / APPLIED AI', icon: ShieldCheck, title: 'Explore AI with people in control.', description: 'Prototype a specific workflow, make approval points clear, and test it with fictional data before connecting real systems.', detail: 'Prototyping · human review · decision records' },
]

function WorkVisual({ variant }) {
  if (variant === 'agent') return <div className="p-work-image p-work-image--agent" aria-hidden="true">
    <div className="p-flowline" />
    <div className="p-flowcell"><Terminal size={19} /><span>01</span><b>AI proposes</b></div>
    <div className="p-flowcell p-flowcell--active"><ShieldCheck size={21} /><span>02</span><b>Human review</b></div>
    <div className="p-flowcell"><Braces size={19} /><span>03</span><b>Recorded outcome</b></div>
  </div>
  return <div className={`p-work-image p-work-image--${variant}`} aria-hidden="true">
    <div className="p-mock-window"><span/><span/><span/><div><i/><i/><i/></div></div>
    <div className="p-mock-glow"/>
  </div>
}

function Contact() {
  const text = useRef(null)
  const [copyState, setCopyState] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
      setCopyState('Email address copied.')
    } catch {
      const selection = window.getSelection()
      if (selection && text.current) {
        const range = document.createRange()
        range.selectNodeContents(text.current)
        selection.removeAllRanges()
        selection.addRange(range)
      }
      setCopyState('Copy wasn’t available. You can select and copy the address above.')
    }
  }
  return <section className="p-contact p-shell" id="contact" tabIndex={-1} aria-labelledby="portfolio-contact">
    <div className="p-contact-content">
      <p className="p-eyebrow"><span/> OPEN A CONVERSATION</p>
      <h2 id="portfolio-contact">What are you<br/>looking to build?</h2>
      <p>Tell me what you’re working on and what you want to change. A few lines are enough to get started.</p>
      <div className="p-actions p-contact-actions">
        <a className="p-button p-button--primary" href={`mailto:${EMAIL_ADDRESS}`}><Mail size={17} aria-hidden="true"/> Email me</a>
        <button className="p-button p-button--secondary" onClick={copyEmail} type="button"><Copy size={17} aria-hidden="true"/> Copy email address</button>
      </div>
      <p className="p-address"><span ref={text}>{EMAIL_ADDRESS}</span></p>
      <p className="p-copy-status" role="status">{copyState}</p>
    </div>
    <div aria-hidden="true" className="p-contact-grid"><span>ET<span>.</span></span></div>
  </section>
}

export default function HomePage() {
  return <div className="p-home">
    <section className="p-hero p-shell" aria-labelledby="portfolio-hero">
      <div className="p-hero-copy">
        <p className="p-eyebrow"><span/> ERMIAS TADESSE <i/> LONDON, UK</p>
        <h1 id="portfolio-hero">Websites built to work. <em>AI built for human control.</em></h1>
        <p className="p-lead">I’m Ermias, an independent software developer in London. I build and maintain websites for small businesses and prototype AI workflows that keep people in charge.</p>
        <div className="p-actions">
          <a className="p-button p-button--primary" href="#contact">Start a project <ArrowDownRight size={18} aria-hidden="true"/></a>
          <Link className="p-button p-button--secondary" to="/#projects">See selected work <ArrowDownRight size={18} aria-hidden="true"/></Link>
        </div>
      </div>
      <SignalCore portrait={portrait}/>
    </section>

    <section className="p-section p-shell" id="services" tabIndex={-1} aria-labelledby="portfolio-services">
      <div className="p-section-intro"><div><p className="p-eyebrow"><span/> 01 / SERVICES</p><h2 id="portfolio-services">What I can help with.</h2></div><p>From the first version of a site to a specific workflow you want to improve.</p></div>
      <div className="p-services">{paths.map(path => <article className="p-service" key={path.title}>
        <div className="p-service-top"><span>{path.label}</span><path.icon size={21} aria-hidden="true"/></div>
        <h3>{path.title}</h3><p>{path.description}</p><small>{path.detail}</small>
      </article>)}</div>
    </section>

    <section className="p-section p-shell" id="projects" tabIndex={-1} aria-labelledby="portfolio-work">
      <div className="p-section-intro"><div><p className="p-eyebrow"><span/> 02 / PROJECTS</p><h2 id="portfolio-work">Selected Projects</h2></div><p>Examples of what I designed, built and tested across business websites and AI prototypes.</p></div>
      <article className="p-featured p-linked-card">
        <div className="p-featured-copy">
          <p className="p-tag">FEATURED · INDEPENDENT PROTOTYPE</p>
          <h3>E.T. Agent</h3>
          <p>I built an interactive React and TypeScript demo that shows why a changed AI plan needs fresh approval and how the original decision stays on record.</p>
          <a className="p-text-link p-card-link" href="https://etagent.io/use-cases">Try the fictional demos <ArrowUpRight size={18} aria-hidden="true"/></a>
          <small>No live customer data or real actions.</small>
        </div>
        <WorkVisual variant="agent"/>
      </article>
      <div className="p-projects">
        <article className="p-project p-linked-card"><WorkVisual variant="tea"/><div><p className="p-tag">BRAND WEBSITE · REACT &amp; TYPESCRIPT</p><h3>Channón Tea</h3><p>I designed and built a responsive tea-brand site with product pages and a clear introduction to the collection.</p><a className="p-text-link p-card-link" href="https://channontea.co.uk">View Channón Tea <ArrowUpRight size={17} aria-hidden="true"/></a></div></article>
        <article className="p-project p-linked-card"><WorkVisual variant="media"/><div><p className="p-tag">BUSINESS WEBSITE · WORDPRESS &amp; PHP</p><h3>FYI Media Namibia</h3><p>I developed a custom WordPress theme, integrated a promotional video and built a campaign enquiry form.</p><a className="p-text-link p-card-link" href="https://fyi-media.com/">View FYI Media Namibia <ArrowUpRight size={17} aria-hidden="true"/></a></div></article>
      </div>
    </section>

    <section className="p-section p-about p-shell" id="about" tabIndex={-1} aria-labelledby="portfolio-about">
      <div>
        <p className="p-eyebrow"><span/> 03 / ABOUT</p>
        <h2 id="portfolio-about">Clear interfaces.<br/>Careful engineering.</h2>
        <p>I’m Ermias, a London-based developer with a BSc (Hons) in Applied Computing and postgraduate coursework in AI and machine learning. I’m open to website projects and software development roles.</p>
        <div className="p-about-links"><Link className="p-text-link" to="/resume">Read my CV <ArrowRight size={17} aria-hidden="true"/></Link><a className="p-text-link" href="https://github.com/ermyg1">Browse GitHub <ArrowUpRight size={17} aria-hidden="true"/></a></div>
      </div>
      <div id="skills" tabIndex={-1} className="p-skill-pane">
        <div className="p-profile"><img src={portrait} alt="Ermias Tadesse" width="72" height="88" loading="lazy"/><span><strong>Ermias Tadesse</strong><small>Independent developer · London, UK</small></span></div>
        <p className="p-tag">TOOLS BY PROJECT</p>
        <div><span>Web interfaces</span><b>React · TypeScript · HTML/CSS</b></div>
        <div><span>Website delivery</span><b>WordPress · PHP · hosting</b></div>
        <div><span>Prototypes and learning</span><b>Python · SQL · machine learning</b></div>
      </div>
    </section>
    <Contact/>
  </div>
}
