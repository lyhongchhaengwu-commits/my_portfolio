
import React, { useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const email = "lyhongchhaeng.wu@gmail.com";
  const github =
    "https://github.com/lyhongchhaengwu-commits/lyhongchhaengwu-commits";

  const skills = [
    { name: "HTML5", icon: "🌐" },
    { name: "CSS3", icon: "🎨" },
    { name: "JavaScript", icon: "⚡" },
    { name: "React", icon: "⚛️" },
    { name: "PHP", icon: "🐘" },
    { name: "Python", icon: "🐍" },
    { name: "Django", icon: "🟢" },
    { name: "MySQL", icon: "🗄️" },
    { name: "Laravel", icon: " 🔥" },
    { name: "Git & GitHub", icon: "🔗" }
  ];

  const projects = [
    {
      number: "01",
      category: "WEB DEVELOPMENT",
      title: "Library Management System",
      description:
        "A web application for managing books, members, borrowing and returning records.",
      technologies: ["PHP", "MySQL", "Bootstrap"]
    },
    {
      number: "02",
      category: "DATABASE MANAGEMENT",
      title: "Inventory Management System",
      description:
        "A system for managing products, categories, stock-in, stock-out and reports.",
      technologies: ["Python", "Django", "MySQL"]
    },
    {
      number: "03",
      category: "FRONTEND DEVELOPMENT",
      title: "Student Management System",
      description:
        "A web application designed to organize student information and records.",
      technologies: ["React", "JavaScript", "CSS"]
    }
  ];

  const services = [
    {
      icon: "⌘",
      title: "Web Development",
      description:
        "Building responsive and functional websites using modern web technologies."
    },
    {
      icon: "✧",
      title: "Frontend Development",
      description:
        "Creating attractive user interfaces with React, HTML, CSS and JavaScript."
    },
    {
      icon: "◈",
      title: "Backend Development",
      description:
        "Developing backend systems and database applications using PHP and Python."
    }
  ];

  const education = [
    {
      year: "Current",
      title: "Computer Science / IT",
      description:
        "Learning programming, web development, database design and networking."
    }
  ];

  const closeMenu = () => setMenuOpen(false);

  const handleContact = (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const name = data.get("name");
    const sender = data.get("email");
    const message = data.get("message");

    const subject = encodeURIComponent(
      `Portfolio contact from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${sender}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className={darkMode ? "portfolio dark" : "portfolio light"}>

      {/* NAVBAR */}
      <header className="navbar">

        <a href="#home" className="brand" onClick={closeMenu}>
          <img src="/MYPIC.png" alt="Ly Hongchhaeng" className="brand-avatar" />

          <div className="brand-info">
            <h3>Ly Hongchhaeng</h3>
            <span>Junior Web Developer</span>
          </div>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links show" : "nav-links"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#service" onClick={closeMenu}>Service</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#education" onClick={closeMenu}>Education</a>
        </nav>

        <div className="nav-actions">
          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Change theme"
          >
            {darkMode ? "☾" : "☀"}
          </button>

          <a href="#contact" className="start-btn">
            <span className="arrow">→</span>
            Start a project
          </a>
        </div>

      </header>

      <main>

        {/* HOME / HERO */}
        <section className="hero" id="home">

          <div className="hero-content">

            <div className="availability">
              <span className="status-dot"></span>
              Available for Projects
            </div>

            <p className="hero-small">HELLO, I'M LY HONGCHHAENG</p>

            <h1>
              Meet the Junior
              <br />
              <span>Web Developer</span>
            </h1>

            <p className="hero-description">
              I focus on creating modern websites, responsive
              layouts and user-friendly web applications.
              I enjoy learning new technologies and turning
              creative ideas into reality.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="explore-btn">
                <span>→</span>
                Explore my work
              </a>

              <a href="#contact" className="outline-btn">
                Contact me
              </a>
            </div>

            <div className="trusted">
              <div>✦ React</div>
              <div>✳ JavaScript</div>
              <div>➤ PHP</div>
              <div>◈ Python</div>
            </div>

          </div>

          <div className="hero-visual">

            <div className="hexagon hex-one"></div>
            <div className="hexagon hex-two"></div>
            <div className="hexagon hex-three"></div>
            <div className="hexagon hex-four"></div>

            <div className="image-glow"></div>

            <img
              src="/MYPIC.png"
              alt="Ly Hongchhaeng profile"
              className="profile-image"
            />

            <div className="floating-card">
              <span className="status-dot"></span>
              <div>
                <strong>Junior Developer</strong>
                <small>Always learning & improving</small>
              </div>
            </div>

          </div>

        </section>

        {/* ABOUT */}
        <section className="section about" id="about">

          <div className="section-heading">
            <span className="section-label">GET TO KNOW ME</span>
            <h2>About <b>Me</b></h2>
          </div>

          <div className="about-content">

            <div className="about-mark">
              <span>L</span>
              <small>LY HONGCHHAENG</small>
            </div>

            <div className="about-text">
              <h3>Passionate about building digital experiences.</h3>

              <p>
                Hello! My name is Ly Hongchhaeng. I am a Junior
                Web Developer interested in frontend and backend
                development.
              </p>

              <p>
                I enjoy creating websites, designing interfaces,
                working with databases and solving programming
                problems. I am continuously improving my skills
                and learning new technologies.
              </p>

              <p>
                My goal is to become a professional Full Stack
                Developer and build useful applications.
              </p>

              <a href="#contact" className="text-link">
                Let's work together ↗
              </a>
            </div>

          </div>

        </section>

        {/* SKILLS */}
        <section className="section skills-section" id="skills">

          <div className="section-heading">
            <span className="section-label">MY TECHNICAL KNOWLEDGE</span>
            <h2>My <b>Skills</b></h2>
            <p>
              Technologies and tools I use for learning
              and building web applications.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.name}>
                <span className="skill-icon">{skill.icon}</span>
                <h3>{skill.name}</h3>
              </div>
            ))}
          </div>

        </section>

        {/* SERVICES */}
        <section className="section services-section" id="service">

          <div className="section-heading">
            <span className="section-label">WHAT I CAN DO</span>
            <h2>My <b>Services</b></h2>
            <p>
              My areas of interest and development work.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <div className="service-card" key={service.title}>

                <div className="service-icon">{service.icon}</div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a href="#contact">Discuss a project ↗</a>

              </div>
            ))}
          </div>

        </section>

        {/* PROJECTS */}
        <section className="section projects-section" id="projects">

          <div className="section-heading">
            <span className="section-label">MY RECENT WORK</span>
            <h2>Featured <b>Projects</b></h2>
            <p>
              Some examples of applications and projects
              I have worked on.
            </p>
          </div>

          <div className="project-grid">

            {projects.map((project) => (
              <article className="project-card" key={project.number}>

                <div className="project-top">
                  <span className="project-number">
                    {project.number}
                  </span>
                  <span className="project-category">
                    {project.category}
                  </span>
                </div>

                <div className="project-preview">
                  <span>PROJECT {project.number}</span>
                  <div className="preview-symbol">✧</div>
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="technology-list">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <a
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View GitHub Profile ↗
                </a>

              </article>
            ))}

          </div>

        </section>

        {/* EDUCATION */}
        <section className="section education-section" id="education">

          <div className="section-heading">
            <span className="section-label">MY LEARNING JOURNEY</span>
            <h2>My <b>Education</b></h2>
          </div>

          <div className="timeline">

            {education.map((item) => (
              <div className="timeline-item" key={item.title}>

                <div className="timeline-dot"></div>

                <div className="timeline-content">
                  <span>{item.year}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

              </div>
            ))}

          </div>

        </section>

        {/* CONTACT */}
        <section className="section contact-section" id="contact">

          <div className="section-heading">
            <span className="section-label">GET IN TOUCH</span>
            <h2>Let's Work <b>Together</b></h2>
            <p>
              Have a project, question or opportunity?
              Send me a message. I'd love to hear from you.
            </p>
          </div>

          <div className="contact-container">

            <div className="contact-info">

              <h3>Contact Information</h3>

              <p>
                Feel free to contact me through email
                or visit my GitHub profile.
              </p>

              <div className="contact-item">
                <span>✉</span>
                <div>
                  <small>Email Address</small>
                  <a href={`mailto:${email}`}>{email}</a>
                </div>
              </div>

              <div className="contact-item">
                <span>⌘</span>
                <div>
                  <small>GitHub</small>
                  <a href={github} target="_blank" rel="noreferrer">
                    View My GitHub
                  </a>
                </div>
              </div>

            </div>

            <form className="contact-form" onSubmit={handleContact}>

              <h3>Send Me a Message</h3>

              <label>Your Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                required
              />

              <label>Your Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
              />

              <label>Your Message</label>
              <textarea
                name="message"
                rows="5"
                placeholder="Write your message..."
                required
              ></textarea>

              <button type="submit" className="submit-btn">
                Send Message
              </button>

              <small>
                This form opens your email application to send the message.
              </small>

            </form>

          </div>

        </section>

        {/* FINAL CTA */}
        <section className="final-cta">

          <span className="section-label">LET'S CREATE SOMETHING</span>

          <h2>Have a project in mind?</h2>

          <p>
            Let's turn your ideas into something amazing.
          </p>

          <a href={`mailto:${email}`} className="explore-btn">
            Start a conversation
          </a>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">

        <div>
          <h3>Ly Hongchhaeng<span>.</span></h3>
          <p>Junior Web Developer</p>
        </div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <a href={github} target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>

        <p className="copyright">
          © 2026 Ly Hongchhaeng. All Rights Reserved.
        </p>

      </footer>

    </div>
  );
}

export default App;
