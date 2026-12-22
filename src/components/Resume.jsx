import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Copy, Download, FileText, Github, Linkedin, Mail, Moon, Sun, Sunset } from 'lucide-react';
import { profile, resume, employment, experience, skills, skillGroups, navigation, resolveTheme } from '../data/resume.js';

function SectionTitle({ number, title }) {
  return <h2 className="section-title"><span>{number}</span>{title}</h2>;
}
function showFallbackPortrait(event) {
  const img = event.currentTarget;
  if (img.src !== resume.portraitFallback) img.src = resume.portraitFallback;
}

export default function Resume() {
  const [theme, setTheme] = useState('light');
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState('about');
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [download, setDownload] = useState('idle');
  const [selectedSkill, setSelectedSkill] = useState(null);
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    let saved = null;
    try { saved = localStorage.getItem('ankush-resume-theme'); } catch { /* private browsing */ }
    const initial = resolveTheme(saved, media.matches); setTheme(initial);
    document.documentElement.setAttribute('data-theme', initial); setReady(true);
    const onChange = () => {
      let preference = null;
      try { preference = localStorage.getItem('ankush-resume-theme'); } catch { /* optional preference */ }
      if (!preference) { const next = resolveTheme(null, media.matches); setTheme(next); document.documentElement.setAttribute('data-theme', next); }
    };
    media.addEventListener('change', onChange);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-15% 0px -65% 0px' });
    document.querySelectorAll('.resume-section').forEach(section => observer.observe(section));
    return () => { observer.disconnect(); media.removeEventListener('change', onChange); };
  }, []);
  function changeTheme(next) {
    setTheme(next); document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('ankush-resume-theme', next); } catch { /* appearance still changes */ }
  }
  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setCopyError(false); setTimeout(() => setCopied(false), 2500); }
    catch { setCopyError(true); }
  }
  async function downloadPdf() {
    setDownload('loading');
    try { const { downloadResumePdf } = await import('../utils/resumePdf.js'); downloadResumePdf(); setDownload('done'); setTimeout(() => setDownload('idle'), 3000); }
    catch { setDownload('error'); }
  }
  const skill = skills.find(item => item.id === selectedSkill);
  return <div className="resume-app" data-ready={ready}>
    <header className="app-bar">
      <a href="#top" className="brand"><FileText size={18} strokeWidth={1.5} /><span>ANKUSH KUMAR<span className="brand-divider">/</span><span className="brand-sub">RESUME</span></span></a>
      <div className="app-controls">
        <div className="theme-switch" role="group" aria-label="Appearance">
          {([{ id: 'light', Icon: Sun }, { id: 'dim', Icon: Sunset }, { id: 'dark', Icon: Moon }]).map(({ id, Icon }) => <button key={id} aria-label={`${id[0].toUpperCase()}${id.slice(1)} mode`} aria-pressed={theme === id} onClick={() => changeTheme(id)} className={theme === id ? 'selected' : ''}><Icon size={14} /><span>{id}</span></button>)}
        </div>
        <button className="download-button" onClick={downloadPdf} disabled={!ready || download === 'loading'}>{download === 'done' ? <Check size={15} /> : <Download size={15} />}<span>{download === 'loading' ? 'Preparing PDF…' : download === 'done' ? 'Downloaded' : 'Download Resume'}</span></button>
      </div>
    </header>
    <div className="workspace">
      <aside className="document-nav"><div className="nav-caption">IN THIS DOCUMENT</div><nav aria-label="Resume sections">{navigation.map((label, index) => <a key={label} href={`#${label.toLowerCase()}`} onClick={() => setActive(label.toLowerCase())} className={active === label.toLowerCase() ? 'active' : ''} aria-current={active === label.toLowerCase() ? 'location' : undefined}><span className="nav-number">0{index + 1}</span>{label}<span className="nav-dot" /></a>)}</nav><div className="nav-note"><span className="status-dot" />{profile.availability}</div><a className="pdf-note" href="#top" onClick={e => { e.preventDefault(); void downloadPdf(); }}><ArrowDown size={13} /> Download Resume</a></aside>
      <main id="top" className="document-area">
        <div className="paper-caption"><span><span className="status-dot" /> RESUME</span><span>A4 · DIGITAL RESUME</span></div>
        <article className="resume-paper" aria-label="Ankush Kumar resume">
          <div className="paper-topline"><span>ANKUSH KUMAR</span><span>CURRICULUM VITAE <span className="tiny-plus">+</span></span></div>
          <header className="resume-header"><div><div className="role-eyebrow">SOFTWARE DEVELOPER</div><h1>Ankush Kumar<span className="name-dot">.</span></h1><div className="header-links"><a href={`mailto:${profile.email}`}><Mail size={12} />{profile.email}</a><a href={profile.socials[0].href} target="_blank" rel="noreferrer"><Github size={12} />GitHub<ArrowUpRight size={11} /></a><a href={profile.socials[1].href} target="_blank" rel="noreferrer"><Linkedin size={12} />LinkedIn<ArrowUpRight size={11} /></a></div></div><div className="portrait-wrap"><img src={resume.portrait} alt={profile.portraitAlt} fetchPriority="high" onError={showFallbackPortrait} /></div></header>
          <section id="about" className="resume-section summary-section"><SectionTitle number="01" title="Professional summary" /><p>{resume.summary}</p></section>
          <section id="skills" className="resume-section"><SectionTitle number="02" title="Technical skills" /><div className="skill-groups">{skillGroups.map(group => <div className="skill-group" key={group}><h3><span className="category-mark" />{group}</h3><div className="skill-tags">{skills.filter(item => item.group === group).map(item => <button key={item.id} className={selectedSkill === item.id ? 'skill-tag active' : 'skill-tag'} onClick={() => setSelectedSkill(selectedSkill === item.id ? null : item.id)} aria-pressed={selectedSkill === item.id}>{item.name}</button>)}</div></div>)}</div>{skill && <div className="skill-detail" role="status"><strong>{skill.name}</strong><p>{skill.note}</p></div>}</section>
          <section id="experience" className="resume-section"><SectionTitle number="03" title="Professional experience" /><div className="employment-header"><div><h3>{employment.company}</h3><p>{employment.role}</p><p>{employment.period} · {employment.location}</p></div><span className="tenure">{employment.tenure}<span>PROFESSIONAL EXPERIENCE</span></span></div><div className="experience-timeline">{experience.map((area, index) => <details open key={area.area} className="experience-entry"><summary><span className="timeline-dot" /><span className="experience-number">0{index + 1}</span><h4>{area.area}</h4><ChevronDown size={13} /></summary><ul>{area.duties.map(duty => <li key={duty}>- {duty}</li>)}</ul></details>)}</div></section>
          <section id="project" className="resume-section"><SectionTitle number="04" title="Project" /><div className="education-entry"><h3>{resume.project.name}</h3><p className="education-help">{resume.project.stack}</p><p>{resume.project.description}</p><div className="bottom-socials"><a href={profile.portfolioUrl} target="_blank" rel="noreferrer">{profile.portfolioUrl.replace('https://', '')}<ArrowUpRight size={12} /></a></div></div></section>
          <section id="education" className="resume-section"><SectionTitle number="05" title="Education & languages" /><div className="education-list">{resume.education.map(entry => <details open className="education-entry" key={entry.qualification}><summary><div><h3>{entry.qualification}</h3><p>{entry.institution}{entry.period ? ` · ${entry.period}` : ''}</p></div><ChevronDown size={14} /></summary><p className="education-help">{entry.subjects}</p></details>)}</div><p className="education-help">Languages: {resume.languages.map(l => `${l.name} (${l.level})`).join(' · ')}</p></section>
          <section id="contact" className="resume-section contact-section"><SectionTitle number="06" title="Contact" /><div className="contact-row"><div><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={15} /></a></div><button onClick={copyEmail} className="copy-button" aria-label="Copy email">{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? 'Copied!' : 'Copy email'}</button></div><div className="bottom-socials">{profile.socials.map(social => <a href={social.href} key={social.label} target="_blank" rel="noreferrer">{social.label}<ArrowUpRight size={12} /></a>)}<span><span className="status-dot" />{profile.availability}</span></div></section>
          <footer className="paper-footer"><span>ANKUSH KUMAR <span>/</span> SOFTWARE DEVELOPER</span><span>01 <span>/</span> 01</span></footer>
        </article>
        
      </main>
    </div>
    <div className="feedback" role="status">{copyError ? 'Please select the email address and copy it manually.' : download === 'error' ? 'PDF could not be prepared. Please try again.' : ''}</div>
  </div>;
}
