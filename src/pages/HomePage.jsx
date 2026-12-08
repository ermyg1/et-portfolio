import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Braces, Copy, Globe2, Layers3, Mail, ShieldCheck, Terminal } from 'lucide-react'
import portrait from '@/assets/profile.webp'
import { EMAIL_ADDRESS } from '@/lib/contact'
import './portfolio-preview.css'
import SignalCore from '@/components/home/SignalCore'

const paths = [
  { label: '01 / WEBSITE BUILDS', icon: Globe2, title: 'Website development', description: 'If you need a first website or have outgrown your current one, I can build a responsive business site or online shop that makes it easier for customers to find what they need and take the next step.', detail: 'Business sites · online shops · responsive design' },
  { label: '02 / IMPROVEMENTS', icon: Layers3, title: 'Website maintenance and technical support', description: 'If your site is hard to use on a phone or enquiries aren’t getting through, I can diagnose the issue, make agreed fixes and check the affected pages. I can also help keep an existing WordPress site up to date.', detail: 'WordPress · front-end development · maintenance' },
  { label: '03 / APPLIED AI', icon: ShieldCheck, title: 'Business automation and applied AI', description: 'If a repetitive workflow takes too much time, I can map it and prototype a simpler one with sample data. You can see what’s automated, what needs human review and what should stay manual before connecting real systems.', detail: 'Prototyping · human review · decision records' },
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
      <p>Send your current website URL, if you have one, what isn’t working or what you need, and what a good outcome would look like. A few lines are enough to get started.</p>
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
      <details className="p-case-study">
        <summary>Read the E.T. Agent case study</summary>
        <dl>
          <div><dt>Objective</dt><dd>Show how someone can safely review an AI proposal without letting the system carry it out on its own.</dd></div>
          <div><dt>Requirements</dt><dd>The reviewer had to see the proposed action and the policy check. If the proposal changed, the old approval had to remain on record without applying to the new version.</dd></div>
          <div><dt>My contribution</dt><dd>I designed the review journey and built the public demonstration in React and TypeScript. It uses step-by-step screens and fictional delivery and fraud scenarios.</dd></div>
          <div><dt>What I checked</dt><dd>I checked that a revised proposal needed fresh approval and that the original decision remained visible. I also checked the public review screens at desktop and phone widths.</dd></div>
          <div><dt>Limitations</dt><dd>This was an independent project, not a paid engagement. The demonstrations use fictional data; they don’t connect to customer systems or execute real actions.</dd></div>
        </dl>
      </details>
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
        <div className="p-profile"><img src={portrait} alt="Ermias Tadesse Kifle" width="72" height="88" loading="lazy"/><span><strong>Ermias Tadesse Kifle</strong><small>Independent developer · London, UK</small></span></div>
        <p className="p-tag">TOOLS BY PROJECT</p>
        <div><span>Web interfaces</span><b>React · TypeScript · HTML/CSS</b></div>
        <div><span>Website delivery</span><b>WordPress · PHP · hosting</b></div>
        <div><span>Prototypes and learning</span><b>Python · SQL · machine learning</b></div>
      </div>
    </section>
    <Contact/>
  </div>
}
