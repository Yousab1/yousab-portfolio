
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, GraduationCap, BriefcaseBusiness, ExternalLink, Check, Download, Globe
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } }
};

const skills = [
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'SASS', 'JavaScript (ES6+)', 'React.js', 'Bootstrap', 'Responsive Design'] },
  { title: 'Programming', items: ['C#', 'C++', 'Python'] },
  { title: 'Database & APIs', items: ['MySQL', 'REST APIs'] },
  { title: 'Tools & Design', items: ['Git', 'GitHub', 'Figma'] }
];

const projects = [
  {
    number: '01',
    name: 'Bulkify',
    type: 'Graduation project',
    description: 'A graduation project that includes a website and an application. I served as the web development lead and took responsibility for the website interface using React.js.',
    stack: ['React', 'JavaScript', 'Bootstrap'],
    className: 'bulkify',
    mark: 'bulk<span>ify</span>',
    status: 'Graduation project',
    github: 'https://github.com/graduation-project-bulkify'
  },
  {
    number: '02',
    name: 'Shreif & Monica',
    type: 'Personal project',
    description: 'An interactive wedding invitation website featuring RSVP, music controls and Google Sheets integration.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Google Apps Script'],
    className: 'wedding',
    mark: 'S <i>&</i> M',
    status: 'Personal project',
    github: 'https://github.com/Yousab1/shreif-monica-wedding'
  },
  {
    number: '03',
    name: 'Ethiopius Theatre',
    type: 'Web platform',
    description: 'A theatre-school platform concept for presenting productions, sharing updates and supporting online bookings.',
    stack: ['React', 'JavaScript', 'CSS'],
    className: 'theatre',
    mark: 'ETHIOPIUS',
    status: 'In progress',
    github: 'https://github.com/Yousab1/ethiopius-theatre'
  }
];

function CodeWindow() {
  return (
    <div className="code-window">
      <div className="window-top">
        <div className="window-dots"><i /><i /><i /></div>
        <span>yousab.js</span>
        <span className="window-language">JavaScript</span>
      </div>
      <div className="code-body">
        <div className="line"><b>1</b><span><em>const</em> developer = {'{'}</span></div>
        <div className="line"><b>2</b><span className="indent"><small>name:</small> <strong>'Yousab Said'</strong>,</span></div>
       <div className="line"><b>3</b><span className="indent"><small>role:</small> <strong>'Software Developer'</strong>,</span></div>
        <div className="line"><b>4</b><span className="indent"><small>focus:</small> [</span></div>
        <div className="line"><b>5</b><span className="indent2"><strong>'Web Development'</strong>,</span></div>
        <div className="line"><b>6</b><span className="indent2"><strong>'Problem Solving'</strong></span></div>
        <div className="line"><b>7</b><span className="indent">],</span></div>
        <div className="line"><b>8</b><span className="indent"><small>building:</small> <em>true</em></span></div>
        <div className="line"><b>9</b><span>{'}'};</span></div>
        <div className="line line-comment"><b>10</b><span>// Turning ideas into working products.</span></div>
      </div>
      <div className="code-footer"><span><i className="status-dot" /> Available for opportunities</span><span>UTF-8&nbsp; · &nbsp;JavaScript</span></div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, text }) {
  return (
    <motion.div className="section-heading" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const email = 'yousabsaid100@gmail.com';

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>YS<span>.</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {['About', 'Skills', 'Projects', 'Contact'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.13 } } }}>
            <motion.div className="availability" variants={fadeUp}><span className="pulse" /> OPEN TO OPPORTUNITIES</motion.div>
            <motion.p className="hero-kicker" variants={fadeUp}>HELLO, I'M YOUSAB SAID</motion.p>
           <motion.h1 variants={fadeUp}>Software<br /><span>Developer</span><b>.</b></motion.h1>
            <motion.p className="hero-description" variants={fadeUp}>
              I'm a Software Developer focused on building responsive web applications and scalable solutions using React.js, JavaScript, and C#.
            </motion.p>
            <motion.div className="hero-actions" variants={fadeUp}>
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="/Yousab_Said_CV.pdf" download>Download CV <Download size={16} /></a>
            </motion.div>
            <motion.div className="hero-socials" variants={fadeUp}>
              <a href="https://github.com/Yousab1" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
              <a href="https://www.linkedin.com/in/yousab-said-149688271/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href={`mailto:${email}`} aria-label="Email"><Mail size={18} /></a>
              <span className="social-line" /><span className="social-caption">CAIRO, EGYPT</span>
            </motion.div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, x: 35 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.85, delay: 0.35 }}>
            <div className="visual-grid" />
            <div className="floating-chip chip-top"><Code2 size={15} /> Clean code, clear thinking</div>
            <CodeWindow />
            <div className="floating-chip chip-bottom"><span className="chip-spark">✳</span> Always learning. Always building.</div>
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          </motion.div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </section>

        <section className="section-wrap about-section" id="about">
          <SectionHeading eyebrow="01 / ABOUT ME" title="A little about me." />
          <div className="about-grid">
            <motion.div className="about-main" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h3>Curious by nature.<br /><span>Developer by choice.</span></h3>
              <p>I'm Yousab, a Computer Science graduate from El Shorouk Academy and a Software Developer. I build modern web interfaces using React.js, JavaScript, HTML5 and CSS3, with a focus on clean architecture and useful user experiences.</p>
              <p>I was the web development lead for the Bulkify graduation project and independently developed an interactive wedding website. I'm currently strengthening my backend foundations with C# and .NET.</p>
            </motion.div>
            <motion.div className="about-facts" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="fact-card"><GraduationCap /><div><span>EDUCATION</span><strong>Computer Science</strong><small>El Shorouk Academy · 2025</small></div></div>
              <div className="fact-card"><BriefcaseBusiness /><div><span>PROFESSIONAL FOCUS</span><strong>Software Developer</strong><small>React.js · JavaScript · C# & .NET</small></div></div>
              <div className="fact-card"><Code2 /><div><span>CURRENTLY EXPLORING</span><strong>C# & .NET</strong><small>Currently expanding my backend skills</small></div></div>
            </motion.div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <SectionHeading eyebrow="02 / TOOLKIT" title="Technologies I work with." text="A growing toolkit for building modern applications." />
          <div className="skills-grid">
            {skills.map((group, index) => (
              <motion.div className="skill-card" key={group.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <div className="skill-card-top"><span>0{index + 1}</span><Code2 size={19} /></div>
                <h3>{group.title}</h3>
                <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <SectionHeading eyebrow="03 / SELECTED WORK" title="Things I've built." text="A selection of projects that reflect what I enjoy creating." />
          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article className="project-card" key={project.name} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.12 }}>
                <div className={`project-preview ${project.className}`}>
                  <div className="preview-top"><span>PROJECT_{project.number}</span><span className="preview-window-dots">•••</span></div>
                  <div className="preview-mark" dangerouslySetInnerHTML={{ __html: project.mark }} />
                  <div className="preview-bottom"><span>{project.type}</span><ArrowUpRight size={18} /></div>
                </div>
                <div className="project-info">
                  <div className="project-title-row"><span className="project-number">{project.number}</span><span className="project-status">{project.status}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                  {project.github ? <a className="project-link" href={project.github} target="_blank" rel="noreferrer">View on GitHub <ExternalLink size={14} /></a> : <a className="project-link" href="#contact">Project details available on request <ArrowUpRight size={14} /></a>}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section-wrap journey-section">
          <SectionHeading eyebrow="04 / LEARNING JOURNEY" title="Education & training." />
          <div className="timeline">
            <div className="timeline-item"><span className="timeline-dot" /><div><span className="timeline-date">2025</span><h3>B.Sc. Computer Science</h3><p>El Shorouk Academy</p></div></div>
            <div className="timeline-item"><span className="timeline-dot" /><div><span className="timeline-date">TRAINING</span><h3>Frontend React Course</h3><p>Root Academy</p></div></div>
            <div className="timeline-item"><span className="timeline-dot" /><div><span className="timeline-date">2 WEEKS · ONLINE</span><h3>Artificial Intelligence Training</h3><p>Huawei</p></div></div>
          </div>
          <div className="profile-details">
            <div className="profile-detail"><Globe size={18} /><div><span>LANGUAGES</span><strong>Arabic — Native · English — Good</strong></div></div>
            <div className="profile-detail"><BriefcaseBusiness size={18} /><div><span>MILITARY SERVICE</span><strong>Completed · December 2026</strong></div></div>
          </div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div className="contact-panel">
            <div className="contact-glow" />
            <span className="eyebrow">05 / CONTACT</span>
            <h2>Have an idea?<br /><span>Let's build it.</span></h2>
            <p>I'm open to opportunities, collaborations and conversations about software development.</p>
            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${email}`}>Send me an email <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="/Yousab_Said_CV.pdf" download>Download CV <Download size={16} /></a>
              <button className="button button-ghost copy-button" onClick={copyEmail}>{copied ? <Check size={16} /> : <Mail size={16} />}{copied ? 'Copied!' : 'Copy email'}</button>
            </div>
            <div className="contact-email">{email} &nbsp;·&nbsp; 01278879946</div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">YS<span>.</span></a>
        <span>Designed & built by Yousab Said</span>
        <div><a href="https://github.com/Yousab1" target="_blank" rel="noreferrer"><Github size={17} /></a><a href="https://www.linkedin.com/in/yousab-said-149688271/" target="_blank" rel="noreferrer"><Linkedin size={17} /></a></div>
        <span className="copyright">© {new Date().getFullYear()} · ALL RIGHTS RESERVED</span>
      </footer>
    </div>
  );
}

export default App;
