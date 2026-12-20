import { useState } from 'react'
import { FiArrowDown, FiArrowUpRight, FiDownload, FiMenu, FiX } from 'react-icons/fi'
import { PiChartLine, PiChatCircleDots, PiFlowArrow, PiFlowerBold } from 'react-icons/pi'
import { projects, social } from '../data/portfolio-data'
import { Desk } from './Desk'

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-head" onKeyDown={event => { if (event.key === 'Escape') setOpen(false) }}>
      <div className="shell">
        <a className="mark" aria-label="Srishti Rawat home" href="#home" onClick={() => setOpen(false)}><PiFlowerBold /> Srishti.</a>
        <nav aria-label="Main navigation" id="sections" className={open ? 'expanded' : ''}>
          {['Projects', 'Experience', 'About', 'Contact'].map(section => (
            <a key={section} href={'#' + section.toLowerCase()} onClick={() => setOpen(false)}>{section}</a>
          ))}
        </nav>
        <a className="cv" download="Srishti-Rawat-Resume.pdf" href="/Srishti Rawat resume.pdf">Resume <FiDownload /></a>
        <button className="menu" aria-controls="sections" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  )
}

function Actions() {
  return (
    <div className="actions">
      <a className="primary" href="#projects">View projects <FiArrowDown /></a>
      <a href={social.linkedin} target="_blank" rel="noreferrer">LinkedIn <FiArrowUpRight /></a>
    </div>
  )
}

export function Hero() {
  return (
    <>
      <div className="shell studio-stage">
        <div className="intro">
          <span className="sticker">Hello from Texas!</span>
          <h1>I’m Srishti<br /><span>Rawat.</span></h1>
          <p>I’m a <strong>business analyst</strong> and <strong>implementation consultant</strong> who loves finding a simpler way to get the work done.</p>
          <Actions />
        </div>
        <Desk />
      </div>
      <div className="tape" aria-hidden="true">
        {['Salesforce', 'Power BI', 'Agentforce', 'Dynamics 365', 'n8n', 'Power Automate'].map(tool => <span key={tool}>{tool}<PiFlowerBold /></span>)}
      </div>
    </>
  )
}

export function Projects() {
  const icons = [PiChatCircleDots, PiFlowArrow, PiChartLine]
  return (
    <section id="projects" className="shell">
      <div className="chapter-heading"><h2>Selected projects</h2><span className="eyebrow">Independent work · 2026</span></div>
      <div className="project-list">
        {projects.map(({ title, description, tools, link, action }, i) => {
          const Icon = icons[i]
          return (
            <a href={link} key={title} target="_blank" rel="noreferrer">
              <div className="project-icon"><Icon /><span>0{i + 1}</span></div>
              <div><span className="eyebrow">{tools}</span><h3>{title}</h3></div>
              <p>{description}</p>
              <strong>{action} <FiArrowUpRight /></strong>
            </a>
          )
        })}
      </div>
    </section>
  )
}
