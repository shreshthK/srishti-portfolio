import { useEffect, useState } from 'react'
import { FiArrowUp, FiArrowUpRight, FiPlus, FiRefreshCw } from 'react-icons/fi'
import { PiFlowerBold, PiSmileyWinkBold, PiStampBold, PiSparkleFill } from 'react-icons/pi'
import { credentials, education, jobs, social, tools } from '../data/portfolio-data'
import portrait from './art/postcard-glasses.webp'

function Doodle({ item }: { item: string }) {
  return <span className={'doodle ' + item} aria-hidden="true" />
}

function Trail() {
  return (
    <svg className="trail" viewBox="0 0 300 130" fill="none" aria-hidden="true">
      <path d="M7 32 C90 -23 190 82 140 90 C90 98 134 12 210 46 Q262 67 289 112"
        stroke="currentColor" strokeWidth="3" strokeDasharray="7 10" strokeLinecap="round" />
      <path d="m265 106 27 11 -1 -29" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Experience() {
  return (
    <section id="experience" className="career band">
      <div className="shell">
        <h2 className="underlined">Experience</h2>
        <div className="career-path">
          {jobs.map((job, index) => (
            <article key={job.company}>
              <Doodle item={job.illustration} />
              {index < jobs.length - 1 && <Trail />}
              <span className="date-sticker">{job.dates}</span>
              <h3>{job.company}</h3>
              <strong>{job.position}</strong>
              <p>{job.impact}</p>
              {job.details.length > 0 && <details>
                <summary>More about this role <FiPlus /></summary>
                {job.details.map(detail => <p key={detail}>{detail}</p>)}
              </details>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function DallasTime() {
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10000)
    return () => clearInterval(timer)
  }, [])
  return <time>{now.toLocaleTimeString('en-US', { timeZone: 'America/Chicago', hour: 'numeric', minute: '2-digit' })}</time>
}

export function About() {
  const [flipped, setFlipped] = useState(false)
  return (
    <section className="about-studio shell band" id="about">
      <button className="postcard" aria-label="Flip the Dallas postcard" aria-pressed={flipped} onClick={() => setFlipped(!flipped)}>
        <span className="photo">
          <img src={portrait} width="880" height="880" loading="lazy" alt="Srishti waving in front of the Dallas skyline" />
          <span>Dallas–Fort Worth, TX <FiRefreshCw /></span>
        </span>
        <span className="postcard-back" aria-hidden={!flipped}>
          <PiStampBold />
          <strong>Howdy from Dallas!</strong>
          <span>Local time</span>
          {flipped && <DallasTime />}
          <span>Thanks for stopping by!<br />– Srishti</span>
        </span>
      </button>
      <div>
        <h2>About me <PiSmileyWinkBold /></h2>
        <p>I’m Srishti, a PMP-certified business analyst and implementation consultant based in Dallas–Fort Worth.</p>
        <p>I start by asking people to walk me through their work. Where do requests pile up? Which questions keep coming back? Then I build a prototype and test it with the people who’ll use it.</p>
        <p>I’ve spent over five years helping teams across five industries put new software to work. These days, I’m building <a href="#projects">AI tools for client onboarding</a> and exploring how to spot when clients need help after launch.</p>
      </div>
    </section>
  )
}

export function Toolbox() {
  const [active, setActive] = useState(0)
  return (
    <section className="toolbox shell band" id="tools">
      <div>
        <h2>My toolbox</h2>
        <Doodle item="toolkit" />
      </div>
      <div className="folders">
        <div className="folder-tabs" role="group" aria-label="Tool categories">
          {tools.map(({ name }, i) =>
            <button key={name} aria-pressed={active === i} onClick={() => setActive(i)} aria-controls="tool-list">
              {name}
            </button>
          )}
        </div>
        <div id="tool-list" className={'folder folder-' + active} aria-live="polite">
          <ul key={active}>
            {tools[active].items.map(tool => <li key={tool}>{tool}</li>)}
          </ul>
          <p>{tools[active].example}</p>
        </div>
      </div>
    </section>
  )
}

export function Notebook() {
  return (
    <div className="study band">
      <div className="shell notebook">
        <section id="certifications">
          <Doodle item="medal" />
          <h2>Certifications</h2>
          {credentials.map(([title, year]) => (
            <div key={title} className="entry">
              <time>{year}</time><h3>{title}</h3>
            </div>
          ))}
        </section>
        <span className="wire" aria-hidden="true" />
        <section id="education">
          <Doodle item="books" />
          <h2>Education</h2>
          {education.map(({ degree, school, year }) => (
            <div key={degree} className="entry">
              <time>{year}</time><div><h3>{degree}</h3><p>{school}</p></div>
            </div>
          ))}
        </section>
      </div>
    </div>
  )
}

export function Contact() {
  return (
    <footer id="contact" className="sign-off">
      <div className="shell">
        <h2>Let’s talk<PiSparkleFill /></h2>
        <div>
          <a href={'mailto:' + social.email}>{social.email} <FiArrowUpRight /></a>
          <a href={social.linkedin} target="_blank" rel="noreferrer">LinkedIn <FiArrowUpRight /></a>
        </div>
        <a href="#home" aria-label="Back to top"><PiFlowerBold /><FiArrowUp /></a>
      </div>
    </footer>
  )
}
