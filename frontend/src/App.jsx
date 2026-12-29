import './App.css'

const skills = [
  { name: 'AWS', description: 'Cloud Infrastructure', icon: '☁️' },
  { name: 'Linux', description: 'System Administration', icon: '🐧' },
  { name: 'Docker', description: 'Containerization', icon: '🐳' },
  { name: 'Kubernetes', description: 'Container Orchestration', icon: '☸️' },
  { name: 'Jenkins', description: 'CI/CD Automation', icon: '⚙️' },
  { name: 'Terraform', description: 'Infrastructure as Code', icon: '◆' },
  { name: 'Git & GitHub', description: 'Version Control', icon: '🔀' },
  { name: 'Nginx', description: 'Web Server & Reverse Proxy', icon: '🌐' },
  { name: 'Monitoring', description: 'System Observability', icon: '📊' },
]

function App() {
  return (
    <>
      <header className="header">
        <nav className="navbar container">
          <a href="#home" className="logo">
            RAKESH<span>.DEVOPS</span>
          </a>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="container">
            <p className="eyebrow">BUILD · AUTOMATE · DEPLOY</p>

            <h1>Rakesh Perala</h1>

            <h2>AWS &amp; DevOps Portfolio</h2>

            <p className="hero-description">
              Cloud Infrastructure, CI/CD, Containerization
              and Infrastructure Automation.
              <br />
              Practical projects and continuous learning.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn primary">
                Explore Projects
              </a>

              <a href="#contact" className="btn secondary">
                Connect With Me
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="section alternate">
          <div className="container">
            <p className="eyebrow">INTRODUCTION</p>
            <h2 className="section-title">About Me</h2>

            <p className="section-description">
              I am passionate about cloud computing,
              DevOps practices and infrastructure automation.
              My focus is on building reliable deployment
              workflows, managing Linux environments and
              implementing practical cloud solutions.
            </p>

            <p className="section-description">
              This portfolio demonstrates my hands-on
              technical projects, implementation experience,
              troubleshooting and continuous learning journey.
            </p>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="container">
            <p className="eyebrow">TECHNOLOGY STACK</p>
            <h2 className="section-title">Technical Skills</h2>

            <div className="skills-grid">
              {skills.map((skill) => (
                <article className="skill-card" key={skill.name}>
                  <span className="skill-icon" aria-hidden="true">
                    {skill.icon}
                  </span>
                  <h3>{skill.name}</h3>
                  <p>{skill.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section alternate">
          <div className="container">
            <p className="eyebrow">HANDS-ON IMPLEMENTATION</p>
            <h2 className="section-title">Featured Projects</h2>

            <article className="project-card">
              <p className="project-label">
                INTERNSHIP PROJECT — 01
              </p>

              <h3>Host a Website Using Nginx</h3>

              <p>
                A practical project focused on deploying
                a React portfolio website on AWS EC2,
                configuring Nginx, implementing a reverse
                proxy and securing website communication
                with HTTPS.
              </p>

              <div className="tags">
                {['AWS EC2', 'Ubuntu', 'React', 'Vite',
                  'Nginx', 'Node.js', 'GitHub'].map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <p className="project-status">
                Status: In Progress
              </p>

              <a
                className="btn primary"
                href="https://github.com/devops-rakesh/host-website-using-nginx"
                target="_blank"
                rel="noopener noreferrer"
              >
                View GitHub Repository
              </a>
            </article>
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="container">
            <p className="eyebrow">PROFESSIONAL NETWORK</p>
            <h2 className="section-title">Let's Connect</h2>

            <p className="section-description">
              Explore my technical projects and follow
              my DevOps learning journey.
            </p>

            <a
              href="https://github.com/devops-rakesh"
              target="_blank"
              rel="noopener noreferrer"
              className="btn primary"
            >
              GitHub Profile
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Rakesh Perala</p>
        <p>Built with React · Designed for the Cloud</p>
      </footer>
    </>
  )
}

export default App
