import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const github = 'https://github.com/radspatidar';
const linkedin = 'https://www.linkedin.com/in/radhika-patidar-140808296/';
const email = 'radspatidar16@gmail.com';

const skills = {
  'Cloud & Infrastructure': [
    'AWS EC2',
    'ECS Fargate',
    'S3',
    'CloudFront',
    'ECR',
    'ALB',
    'Terraform',
  ],
  'Automation & Delivery': [
    'Jenkins',
    'AWS CodeBuild',
    'CI/CD',
    'Git',
    'GitHub',
    'Docker Compose',
  ],
  Operations: ['Linux', 'Nginx', 'CloudWatch', 'IAM', 'Systems Manager'],
  Development: [
    'Java',
    'Spring Boot',
    'REST APIs',
    'PostgreSQL',
    'MySQL',
    'MongoDB',
  ],
};

const jobs = [
  {
    role: 'DevOps Intern',
    company: 'ITSoftlab Consultancy Services',
    date: '2026',
    points: [
      'Built a 12-stage Jenkins CI/CD pipeline and supported deployments across seven production applications.',
      'Worked on ECS Fargate migration, ECR images, ALB health checks and environment separation.',
      'Implemented blue-green deployment workflows and troubleshot production infrastructure.',
    ],
  },
  {
    role: 'Java Intern',
    company: 'Ypsilon IT Solutions Pvt Ltd',
    date: 'May – Jun 2025',
    points: [
      'Developed Acadisia, an online examination portal with Java, JDBC, JSP, MySQL and Tomcat.',
      'Implemented MVC, DAO operations and session management.',
    ],
  },
];

const projects = [
  {
    title: 'Multi-service CI/CD',
    type: 'DevOps',
    desc: 'Automated build and deployment workflows with a 12-stage Jenkins pipeline, environment segregation and blue-green releases.',
    tags: ['Jenkins', 'Docker', 'AWS', 'Nginx'],
    flow: ['Git tag', 'Build', 'ECR', 'Deploy'],
  },
  {
    title: 'ECS Fargate migration',
    type: 'DevOps',
    desc: 'Worked on containerized service deployments with managed compute, application load balancing and health checks.',
    tags: ['ECS', 'ALB', 'ECR', 'S3'],
    flow: ['Image', 'ECS', 'ALB'],
  },
  {
    title: 'UnQue deployment',
    type: 'DevOps',
    desc: 'Deployed an appointment backend on EC2 with Nginx, MongoDB Atlas, SSM deployment and CloudWatch monitoring.',
    tags: ['EC2', 'SSM', 'CloudWatch', 'MongoDB'],
    flow: ['CI/CD', 'EC2', 'Atlas'],
  },
  {
    title: 'Static cloud hosting',
    type: 'DevOps',
    desc: 'Practiced infrastructure as code and static website delivery with Amazon S3 and CloudFront using Terraform.',
    tags: ['Terraform', 'S3', 'CloudFront'],
    flow: ['Terraform', 'S3', 'CDN'],
  },
  {
    title: 'PDF Chat Assistant',
    type: 'Development',
    desc: 'Designed a retrieval-augmented PDF question-answering application using Spring Boot, PostgreSQL and pgvector.',
    tags: ['Java', 'Spring Boot', 'pgvector', 'RAG'],
    flow: ['PDF', 'Embeddings', 'Answer'],
  },
  {
    title: 'SyncWave',
    type: 'Development',
    desc: 'Real-time collaborative music platform using WebSockets, JWT authentication and Google OAuth.',
    tags: ['Spring Boot', 'WebSocket', 'PostgreSQL'],
    flow: ['Client', 'WebSocket', 'Server'],
  },
];

const sections = [
  'About',
  'Skills',
  'Experience',
  'Projects',
  'Achievements',
  'Contact',
];

function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'dark'
  );
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState('All');
  const [cmd, setCmd] = useState('');
  const [output, setOutput] = useState([
    '$ whoami',
    'Radhika Patidar — DevOps & Cloud Engineer',
    '$ Type help to explore.',
  ]);
  const [resume, setResume] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    fetch('./resume.pdf', { method: 'HEAD' })
      .then((r) =>
        setResume(r.ok && (r.headers.get('content-type') || '').includes('pdf'))
      )
      .catch(() => { });
  }, []);

  function run(e) {
    e.preventDefault();
    const c = cmd.trim().toLowerCase();
    const answers = {
      help: 'Commands: whoami, skills, projects, contact, clear',
      whoami: 'B.Tech CSE · 2027 · DevOps & Cloud Engineer',
      skills: 'AWS | Terraform | Jenkins | Docker | Linux',
      projects: 'CI/CD · ECS Fargate · UnQue · PDF Chat Assistant',
      contact: email,
    };
    setOutput((o) =>
      c === 'clear'
        ? []
        : [...o, '$ ' + cmd, answers[c] || 'Unknown command. Try help.']
    );
    setCmd('');
  }

  return (
    <>
      <header>
        <nav className="wrap nav">
          <a className="brand" href="#home">
            radhika<span>_</span>
          </a>
          <button
            className="menu"
            onClick={() => setMenu(!menu)}
            aria-label="Toggle navigation"
            aria-expanded={menu}
          >
            ☰
          </button>
          <div className={'links ' + (menu ? 'open' : '')}>
            {sections.map((s) => (
              <a
                key={s}
                href={'#' + s.toLowerCase()}
                onClick={() => setMenu(false)}
              >
                {s}
              </a>
            ))}
          </div>
          <button
            className="theme"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
        </nav>
      </header>

      <main className="wrap" id="home">
        <section className="hero">
          <div>
            <div className="eyebrow">
              <i /> OPEN TO DEVOPS OPPORTUNITIES
            </div>
            <h1>
              Hi, I'm
              <br />
              Radhika <span>Patidar.</span>
            </h1>
            <h2>DevOps & Cloud Engineer</h2>
            <p>
              I build automated delivery pipelines, deploy cloud-native
              applications and turn infrastructure into reliable, repeatable
              code.
            </p>
            <div className="actions">
              <a className="primary" href="#projects">
                Explore my work ↗
              </a>
              <a
                className="secondary"
                href={github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
            </div>
            <div className="meta">
              INDORE, INDIA <span> / </span> B.TECH CSE · 2027
            </div>
          </div>

          <div className="terminal">
            <div className="terminalbar">
              <b />
              <b />
              <b />
              <span>radhika@cloud:~</span>
            </div>
            <div className="terminalbody" role="log" aria-live="polite">
              {output.slice(-12).map((line, i) => (
                <div key={i} className={line.startsWith('$') ? 'prompt' : ''}>
                  {line}
                </div>
              ))}
            </div>
            <form onSubmit={run}>
              <label htmlFor="cmd">$</label>
              <input
                id="cmd"
                value={cmd}
                onChange={(e) => setCmd(e.target.value)}
                placeholder="help"
                autoComplete="off"
              />
              <button type="submit">↵</button>
            </form>
          </div>
        </section>

        <div className="stats">
          {[
            ['12', 'Pipeline stages'],
            ['7', 'Production apps supported'],
            ['Top 1%', 'NPTEL DBMS'],
            ['2027', 'Graduation'],
          ].map(([n, l]) => (
            <div key={l}>
              <strong>{n}</strong>
              <small>{l}</small>
            </div>
          ))}
        </div>

        <section id="about">
          <Heading n="01" title="About me" />
          <div className="about panel">
            <p>
              I'm a Computer Science and Engineering student at IES IPS Academy,
              Indore, with hands-on internship experience in AWS infrastructure,
              CI/CD, containerized deployments and production troubleshooting. I
              enjoy solving operational problems and making software delivery
              more dependable.
            </p>
            <p>
              My current focus is infrastructure as code, cloud-native
              engineering and open-source contributions. My Java development
              background helps me understand applications from source code to
              production.
            </p>
          </div>
        </section>

        <section id="skills">
          <Heading n="02" title="Technical toolkit" />
          <div className="grid">
            {Object.entries(skills).map(([k, v]) => (
              <article className="panel" key={k}>
                <h3>{k}</h3>
                <Tags items={v} />
              </article>
            ))}
          </div>
        </section>

        <section id="experience">
          <Heading n="03" title="Experience" />
          <div className="timeline">
            {jobs.map((j) => (
              <article className="panel job" key={j.company}>
                <small>{j.date}</small>
                <h3>{j.role}</h3>
                <div className="accent">{j.company}</div>
                <ul>
                  {j.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects">
          <Heading n="04" title="Selected projects" />
          <div className="filters" aria-label="Project filters">
            {['All', 'DevOps', 'Development'].map((f) => (
              <button
                key={f}
                aria-pressed={filter === f}
                className={filter === f ? 'active' : ''}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="grid">
            {projects
              .filter((p) => filter === 'All' || p.type === filter)
              .map((p) => (
                <article className="panel project" key={p.title}>
                  <small>{p.type}</small>
                  <div className="flow">
                    {p.flow.map((x, i) => (
                      <React.Fragment key={x}>
                        {i > 0 && <span>→</span>}
                        <b>{x}</b>
                      </React.Fragment>
                    ))}
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <Tags items={p.tags} />
                </article>
              ))}
          </div>
        </section>

        <section id="achievements">
          <Heading n="05" title="Achievements & education" />
          <div className="grid">
            <article className="panel">
              <small>EDUCATION</small>
              <h3>B.Tech · Computer Science & Engineering</h3>
              <p>IES IPS Academy, Indore · 2023–2027</p>
              <p>CGPA: 9.74</p>
            </article>
            <article className="panel">
              <small>CERTIFICATIONS</small>
              <h3>NPTEL Database Management Systems</h3>
              <p>IIT Kharagpur · Elite · 86% · Top 1%</p>
              <p>Spoken Tutorial — RDBMS PostgreSQL, IIT Bombay</p>
            </article>
            <article className="panel">
              <small>ACHIEVEMENTS</small>
              <h3>Hackathons & competitions</h3>
              <p>
                Hack Sangam — 1st Runner-Up
                <br />
                Inter College Science Exhibition — 1st position
                <br />
                India Innovates 2026 — Finalist
                <br />
                Prayatna 3.0 — Participant
              </p>
            </article>
            <article className="panel">
              <small>RECOGNITION</small>
              <h3>Cummins Nurturing Brilliance Scholarship</h3>
              <p>Academic year 2025–26</p>
              <p>IEEE ICCCIT 2025 — Volunteer</p>
            </article>
          </div>
        </section>

        <section id="contact" className="contact panel">
          <Heading n="06" title="Let's connect" />
          <p>
            I'm open to DevOps internships and entry-level cloud engineering
            opportunities.
          </p>
          <div className="actions">
            <a className="primary" href={'mailto:' + email}>
              Email me ↗
            </a>
            <a
              className="secondary"
              href={linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              className="secondary"
              href={github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            {resume && (
              <a className="secondary" href="./resume.pdf" download>
                Download resume ↓
              </a>
            )}
          </div>
        </section>
      </main>

      <footer className="wrap">
        © {new Date().getFullYear()} Radhika Patidar{' '}
      </footer>
    </>
  );
}

function Heading({ n, title }) {
  return (
    <h2 className="heading">
      <span>{n} /</span> {title}
    </h2>
  );
}

function Tags({ items }) {
  return (
    <div className="tags">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
