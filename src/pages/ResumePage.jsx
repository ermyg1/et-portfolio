import { Download, Printer } from "lucide-react";
import { EMAIL_ADDRESS } from "../lib/contact.js";
import "./resume-print.css";

const downloads = [
  ["Technical CV", "Software Development", "/cv/Ermias_Tadesse_Kifle_Technical_CV_2026_Updated.pdf"],
  ["AI Engineering CV", "AI & Machine Learning", "/cv/Ermias_Tadesse_Kifle_AI_Engineering_CV_2026_Updated.pdf"],
];

const skills = [
  ["Web", "JavaScript, TypeScript, React, HTML, CSS, Vite, WordPress and PHP; hosting and domain configuration."],
  ["Engineering", "Git and GitHub, responsive design, browser testing, technical documentation, controlled releases and rollback planning."],
  ["AI & ML", "Human approval, auditability and risk-aware workflows; coursework exposure to Python, Google Colab, TensorFlow and PyTorch."],
];

const education = [
  ["BSc (Hons) Applied Computing, 2:2", "Northumbria University · February 2020"],
  ["Postgraduate coursework in AI and machine learning", "Northumbria University · Model training and evaluation; programme not completed (no MSc awarded)."],
  ["HND Computing and Systems Development", "UK College of Business and Computing (UKCBC), London"],
  ["Level 2 Certificate in IT, Numeracy & Literacy", "Mathew Boulton College · 2008"],
];

export default function ResumePage() {
  return (
    <div className="resume-page pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <p className="p-eyebrow mb-3"><span aria-hidden="true" /> Online CV</p>
            <h1 className="text-4xl font-bold">Ermias Tadesse Kifle</h1>
            <p className="mt-2">Software Developer | React, TypeScript &amp; AI Governance</p>
            <p className="mt-2 text-muted-foreground">London, UK · <a className="underline break-words" href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a></p>
            <nav aria-label="Professional links" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              <a className="underline" href="https://ermiastadesse.dev/">Portfolio</a>
              <a className="underline" href="https://github.com/ermyg1">GitHub</a>
              <a className="underline" href="https://www.linkedin.com/in/ermiastadesse/">LinkedIn</a>
              <a className="underline" href="https://etagent.io/">E.T. Agent</a>
            </nav>
          </div>

          <section className="resume-actions mb-8" aria-labelledby="cv-options">
            <h2 id="cv-options" className="text-xl font-semibold mb-3">Download or print</h2>
            <div className="resume-options">
              {downloads.map(([title, focus, url]) => (
                <a key={url} className="p-button p-button--secondary resume-download" href={url} download>
                  <Download size={20} aria-hidden="true" />
                  <span><strong>{title}</strong><span>{focus} · PDF</span></span>
                </a>
              ))}
              <button type="button" className="p-button p-button--secondary resume-print-button" onClick={() => window.print()}>
                <Printer size={18} aria-hidden="true" /> Print CV
              </button>
            </div>
          </section>

          <div className="space-y-12">
            <section aria-labelledby="cv-summary">
              <h2 id="cv-summary" className="text-2xl font-semibold mb-3">Professional Profile</h2>
              <p>London-based Applied Computing graduate with practical experience building, deploying and maintaining websites since 2019. Focused on responsive web interfaces, reliable releases and AI governance prototypes that support human oversight and auditable decisions.</p>
            </section>

            <section aria-labelledby="cv-projects">
              <h2 id="cv-projects" className="text-2xl font-semibold mb-3">Independent Projects</h2>
              <div className="space-y-6">
                <article className="resume-card p-6 rounded-lg">
                  <h3 className="text-xl font-semibold">E.T. Agent</h3>
                  <p className="text-sm text-muted-foreground mb-2">Founder, independent AI project · Ongoing</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Designed a governance workflow that separates AI recommendations from execution authority, using policy checks, human approval and decision records.</li>
                    <li>Built public React and TypeScript demonstrations using fictional data. They illustrate approval and audit workflows without executing real-world actions.</li>
                    <li>Use AI-assisted development, GitHub reviews, automated browser tests and rollback planning to support controlled releases. Exploring Python-based governance prototypes.</li>
                  </ul>
                </article>
                <article className="resume-card p-6 rounded-lg">
                  <h3 className="text-xl font-semibold">Independent web development</h3>
                  <p className="text-sm text-muted-foreground mb-2">London · December 2019 to present</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Built and maintained unpaid websites for friends and their businesses, turning requirements into responsive interfaces and managing hosting, domains, troubleshooting and browser testing.</li>
                    <li>Selected work: Square Mile Couriers and Empire Mines (React); Channón Tea (React and TypeScript); FYI Media Namibia (custom WordPress theme and PHP enquiry form).</li>
                  </ul>
                </article>
              </div>
            </section>

            <section aria-labelledby="cv-skills">
              <h2 id="cv-skills" className="text-2xl font-semibold mb-3">Technical Skills</h2>
              <ul className="space-y-2">
                {skills.map(([area, detail]) => <li key={area}><strong>{area}:</strong> {detail}</li>)}
              </ul>
            </section>

            <section aria-labelledby="cv-education">
              <h2 id="cv-education" className="text-2xl font-semibold mb-3">Education</h2>
              <div className="space-y-6">
                {education.map(([degree, detail]) => (
                  <div key={degree} className="resume-card p-6 rounded-lg">
                    <h3 className="text-xl font-semibold">{degree}</h3>
                    <p className="text-muted-foreground">{detail}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="cv-languages">
              <h2 id="cv-languages" className="text-2xl font-semibold mb-3">Languages</h2>
              <p>English (C1) · Italian (C1) · Amharic (C2)</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
