import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { EMAIL_ADDRESS } from '@/lib/contact'

export default function Footer() {
  return <footer className="p-footer p-shell">
    <p><b>Ermias Tadesse Kifle</b><span> · Software developer, London</span></p>
    <nav aria-label="Footer">
      <a href={`mailto:${EMAIL_ADDRESS}`}>Email <ArrowUpRight size={14} aria-hidden="true"/></a>
      <a href="https://github.com/ermyg1">GitHub <ArrowUpRight size={14} aria-hidden="true"/></a>
      <a href="https://www.linkedin.com/in/ermiastadesse/">LinkedIn <ArrowUpRight size={14} aria-hidden="true"/></a>
    </nav>
  </footer>
}
