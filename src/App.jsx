import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Mail,
  Code2,
  Sparkles,
  Terminal,
  BrainCircuit,
  ShieldCheck,
  Lightbulb,
  Database,
  Menu,
  X,
  BriefcaseBusiness,
  CalendarDays,
  FileBadge,
  Play,
  ExternalLink,
  FileText,
  Users,
  Target,
} from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import './App.css'

// NAVIGATION
const navigation = [
  'Home',
  'About',
  'Skills',
  'Projects',
  'Experience',
  'Certifications',
  'Achievements',
  'Workshops and Events',
  'Contact',
]

// SKILL CATEGORIES
const skillGroups = [
  {
    title: 'Programming Languages',
    icon: Code2,
    skills: ['Python', 'C', 'Java'],
  },
  {
    title: 'Web Development & Frameworks',
    icon: Terminal,
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Flask'],
  },
  {
    title: 'AI & Machine Learning',
    icon: BrainCircuit,
    skills: [
      'Machine Learning',
      'Deep Learning',
      'Natural Language Processing',
      'Generative AI',
    ],
  },
  {
    title: 'Database & Core Concepts',
    icon: Database,
    skills: [
      'SQL',
      'SQLite',
      'DBMS',
      'Data Structures',
      'Object-Oriented Programming',
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: Terminal,
    skills: ['Git & GitHub', 'VS Code', 'Google Colab', 'Figma'],
  },
  {
    title: 'Professional & Soft Skills',
    icon: Users,
    skills: [
      'Problem Solving',
      'Analytical Thinking',
      'Communication',
      'Teamwork & Collaboration',
      'Adaptability',
      'Time Management',
      'Continuous Learning',
    ],
  },
]

// PROJECTS
const projects = [
  {
    title: 'CardioGuard-Heart Attack Risk Assessment using CNN-BiLSTM with Explainable AI',
    category: 'Healthcare AI',
    description:
      'An AI-powered heart attack risk assessment system using CNN-BiLSTM and Explainable AI for ECG analysis.',
    technologies: ['Python', 'TensorFlow', 'CNN-BiLSTM', 'SHAP'],
    number: '01',
    icon: BrainCircuit,
    theme: 'card-purple',
    github: '',
    video: 'https://youtu.be/2wqcT92Vaew',
    image: '/projects/cardioguard.png',
  },
  {
    title: 'TrustNet AI',
    category: 'AI & Cybersecurity',
    description:
      'An intelligent platform designed to detect suspicious profiles and scams using NLP and retrieval-augmented generation.',
    technologies: ['Python', 'Streamlit', 'NLP', 'ChromaDB', 'RAG'],
    number: '02',
    icon: Database,
    theme: 'card-blue',
    github: 'https://github.com/nikithanair05/Trustnet_AI',
    video: '',
    image: '/projects/trustnet-ai.png',
  },
  {
    title: 'AI Car Lease Analyzer',
    category: 'Generative AI',
    description:
      'An AI-based application that analyzes car lease agreements, extracts important terms and identifies potential risks.',
    technologies: ['Python', 'Flask', 'LLM', 'SQLite'],
    number: '03',
    icon: Terminal,
    theme: 'card-orange',
    github: 'https://github.com/nikithanair05/AI-Car-Lease-Loan-Contract-Analyzer',
    video: 'https://youtu.be/bIUThngRR6c',
    image: '/projects/ai-car-lease.png',
  },
  {
    title: 'LoRa Landslide Monitoring',
    category: 'IoT & Embedded Systems',
    description:
      'An intelligent landslide monitoring and early warning system using environmental sensors and LoRa communication.',
    technologies: ['ESP32', 'LoRa', 'Sensors', 'IoT'],
    number: '04',
    icon: Database,
    theme: 'card-green',
    github: 'https://github.com/nikithanair05/LoRa-Based-Intelligent-Landslide-Monitoring-and-Early-Warning-System',
    video: 'https://youtu.be/x0-8KgMGR_M',
    image: '/projects/geosentinel.png',
  },
  {
    title: 'VaxCare',
    category: 'Web Development',
    description:
      'A vaccination centre management platform featuring appointment booking, slot recommendations and administration.',
    technologies: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS'],
    number: '05',
    icon: Code2,
    theme: 'card-pink',
    github: 'https://github.com/nikithanair05/VaxCare_Vaccination-Centre-Management-System',
    video: 'https://youtu.be/bHZCKpAwZv0',
    image: '/projects/vaxcare.png',
  },
  {
    title: 'Movie Ticket Booking System',
    category: 'Full-Stack Development',
    description:
      'A web-based movie ticket booking application for managing movies, show timings, customer details and bookings.',
    technologies: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS'],
    number: '06',
    icon: Play,
    theme: 'card-indigo',
    github: 'https://github.com/nikithanair05/Movie-Ticket-Booking-Management-System',
    video: 'https://youtu.be/8iXJvSMcqjw',
    image: '/projects/movie-ticket-booking.png',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main className="portfolio">
      <div className="background-glow" />

      {/* NAVIGATION */}
      <header className="navbar">
        <nav className="nav-container">
          <a href="#home" className="logo">
            N<span>.</span>
          </a>

          <div className="nav-links">
            {navigation.map((item) => (
              <a
                key={item}
                href={
                  item === 'Workshops and Events'
                    ? '#workshops-and-events'
                    : `#${item.toLowerCase()}`
                }
              >
                {item}
              </a>
            ))}
          </div>

          <a href="mailto:nikithanair06@gmail.com" className="nav-cta">
            Let's Talk <ArrowUpRight size={17} />
          </a>

          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <div className="mobile-menu">
            {navigation.map((item) => (
              <a
                key={item}
                href={
                  item === 'Workshops and Events'
                    ? '#workshops-and-events'
                    : `#${item.toLowerCase()}`
                }
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section id="home" className="hero section-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="welcome-badge">
            <Sparkles size={16} />
            Welcome to my digital space
          </div>
        <img
          src="/nikitha.jpeg"
          alt="Nikitha Nair"
          className="hero-mobile-photo"
        />
          <p className="hero-greeting">Hello, I'm</p>

          <h1>
            Nikitha <span>Nair</span>
          </h1>

          <h2>B.Tech Computer Science and Engineering Student</h2>

          <p className="hero-description">
            Exploring the intersection of technology and innovation, with a
            focus on Software Development, Artificial Intelligence, Machine
            Learning and Cybersecurity. Passionate about transforming ideas
            into meaningful technological solutions.
          </p>

          <div className="hero-buttons">
  <a href="#projects" className="primary-button">
    Explore My Work <ArrowRight size={19} />
  </a>

  <a
    href="mailto:nikithanair06@gmail.com"
    className="secondary-button"
  >
    Contact Me <Mail size={19} />
  </a>

  <a
    href="documents/Nikitha_Nair_Resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="secondary-button"
  >
    <FileText size={19} />
    View Resume
    <ExternalLink size={14} />
  </a>
</div>

          <div className="social-links">
            <a
              href="https://github.com/nikithanair05"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub size={20} /> GitHub
            </a>

            <a
              href="https://linkedin.com/in/nikitha-nair-96a7012a8"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin size={20} /> LinkedIn
            </a>

            <a href="mailto:nikithanair06@gmail.com">
              <Mail size={20} /> Email
            </a>
          </div>
        </motion.div>

        {/* PROFESSIONAL PHOTO */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="hero-photo-frame">
            <div className="hero-photo-glow"></div>

            <img
              src="/nikitha.jpeg"
              alt="Nikitha Nair - Computer Science Engineering Student"
              className="hero-photo"
            />
          </div>
        </motion.div>

        {/* SCROLL INDICATOR */}
        <a href="#about" className="scroll-indicator">
          Scroll to explore <ArrowDown size={17} />
        </a>
      </section>

      {/* ABOUT ME */}
      <section id="about" className="content-section">
        <div className="section-container">
          <p className="section-label">GET TO KNOW ME</p>

          <h2 className="section-title">
            About <span>Me.</span>
          </h2>

          <div className="about-grid">
            <div className="about-text">
              <p>
                I'm a Computer Science Engineering student with a strong
                interest in Software Development, Artificial Intelligence
                and Cybersecurity. I enjoy exploring how technology can be
                used to build intelligent, secure and impactful solutions.
              </p>

              <p>
                Through internships and academic projects, I've gained
                practical experience in developing applications, working
                with data and exploring AI-driven technologies. I'm
                particularly interested in Cybersecurity, especially
                threat detection, security monitoring and defensive
                security practices.
              </p>

              <p>
                I'm continuously expanding my technical knowledge,
                strengthening my problem-solving skills and exploring
                opportunities to contribute to innovative and secure
                technology solutions.
              </p>
            </div>

            {/* AREAS OF INTEREST */}
            <div className="about-cards">
              <div className="info-card">
                <Code2 size={36} />
                <h3>Software Development</h3>
                <p>
                  Building practical applications and solving real-world
                  problems through code.
                </p>
              </div>

              <div className="info-card">
                <BrainCircuit size={36} />
                <h3>AI &amp; Machine Learning</h3>
                <p>
                  Exploring intelligent systems, machine learning models
                  and data-driven solutions.
                </p>
              </div>

              <div className="info-card">
                <ShieldCheck size={36} />
                <h3>Cybersecurity</h3>
                <p>
                  Particularly interested in threat detection, security
                  monitoring and Blue Team operations.
                </p>
              </div>

              <div className="info-card">
                <Lightbulb size={36} />
                <h3>Problem Solving &amp; Learning</h3>
                <p>
                  Continuously learning, experimenting and turning ideas
                  into meaningful solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="content-section skills-section">
        <div className="section-container">
          <p className="section-label">MY TECHNICAL TOOLKIT</p>

          <h2 className="section-title">
            Skills &amp; <span>Expertise.</span>
          </h2>

          <p className="section-description">
            A combination of technical knowledge, practical development
            experience and professional skills that support my continuous
            growth.
          </p>

          <div className="skill-groups-grid">
            {skillGroups.map((group, index) => {
              const Icon = group.icon

              return (
                <motion.article
                  className="skill-group-card"
                  key={group.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                >
                  <h3 className="skill-group-title">
                    <Icon size={22} />
                    {group.title}
                  </h3>

                  <div className="skill-badges">
                    {(Array.isArray(group.skills) ? group.skills : []).map(
                      (skill) => (
                        <span className="skill-badge" key={skill}>
                          {skill}
                        </span>
                      )
                    )}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>
          {/* PROJECTS */}
      <section id="projects" className="content-section projects-section">
        <div className="section-container">
          <div className="projects-heading">
            <p className="section-label">WHAT I'VE BEEN BUILDING</p>

            <h2 className="section-title">
              Featured <span>Projects.</span>
            </h2>

            <p className="section-description">
              A collection of projects exploring software development,
              Artificial Intelligence, Machine Learning and emerging
              technologies.
            </p>
          </div>

          <div className="projects-layout">

  <div className="projects-carousel">
    {projects.map((project, index) => {
      const Icon = project.icon

      return (
        <motion.article
          key={project.number}
          className="project-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.5,
            delay: (index % 3) * 0.08,
          }}
        >
          <div className={`project-visual ${project.theme}`}>
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="project-thumbnail"
            />

            <span className="project-number">
              PROJECT_{project.number}
            </span>

            <span className="project-category">
              {project.category}
            </span>
          </div>

          <div className="project-content">
            <div className="project-title-row">
              <h3>{project.title}</h3>
              <span className="project-index">
                {project.number}
              </span>
            </div>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-tech">
              {(Array.isArray(project.technologies)
                ? project.technologies
                : []
              ).map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="project-actions">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub size={17} />
                  GitHub
                  <ExternalLink size={14} />
                </a>
              ) : (
                <span className="coming-soon">
                  GitHub link coming soon
                </span>
              )}

              {project.video && (
                <a
                  href={project.video}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Play size={16} />
                  Watch Demo
                </a>
              )}
            </div>
          </div>
        </motion.article>
      )
    })}
  </div>

  {/* SIDE SWIPE INSTRUCTION */}
  <div className="projects-side-hint">
    <span>←</span>
    <p>Swipe or scroll to explore more projects</p>
    <span>→</span>
  </div>

</div> {/* projects-layout */}

      </div> {/* projects section container */}
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="content-section">
        <div className="section-container">
          <p className="section-label">MY PROFESSIONAL JOURNEY</p>

          <h2 className="section-title">
            Experience <span>& Learning.</span>
          </h2>

          <p className="section-description">
            Internships and hands-on industry experience that have
            strengthened my technical knowledge and practical skills.
          </p>

          <div className="internships-list">

            {/* INFOSYS SPRINGBOARD */}
            <article className="internship-card">
              <div className="internship-number">01</div>

              <div className="internship-certificate">
                <div className="certificate-preview">
                  <img
                    src="/certificates/infosys-preview.jpg"
                    alt="Infosys Internship Certificate Preview"
                  />
                </div>

                <div className="certificate-caption">
                  <span>
                    <FileBadge size={19} />
                    Internship Certificate
                  </span>

                  <a
                    href="/certificates/infosys-internship.pdf"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open Infosys certificate"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              <div className="internship-details">
                <div className="internship-heading">
                  <div className="internship-icon">
                    <BriefcaseBusiness size={23} />
                  </div>

                  <div>
                    <h3>Machine Learning Intern</h3>
                    <h4>Infosys Springboard</h4>

                    <p className="internship-duration">
                      <CalendarDays size={16} />
                      February 2026 – April 2026
                    </p>
                  </div>

                  <span className="internship-type">Internship</span>
                </div>

                <div className="internship-description">
                  <h5>Key Responsibilities</h5>

                  <ul>
                    <li>
                      Developed an AI-powered application to analyse
                      car lease agreements and extract important
                      contractual information.
                    </li>

                    <li>
                      Integrated Large Language Models (LLMs) for
                      contract analysis and structured information
                      extraction.
                    </li>

                    <li>
                      Implemented features for contract comparison,
                      risk identification and AI-assisted negotiation.
                    </li>

                    <li>
                      Worked with Python, Flask and APIs to develop
                      application functionality.
                    </li>
                  </ul>
                </div>

                <div className="internship-bottom">
                  <div className="internship-technologies">
                    <h5>Technologies Used</h5>

                    <div className="technology-tags">
                      <span>Python</span>
                      <span>Flask</span>
                      <span>LLMs</span>
                      <span>API Integration</span>
                    </div>
                  </div>

                  <a
                    href="/certificates/infosys-internship.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="view-certificate-btn"
                  >
                    <ExternalLink size={18} />
                    View Internship Certificate
                    <ArrowRight size={19} />
                  </a>
                </div>
              </div>
            </article>

            {/* NEST DIGITAL */}
            <article className="internship-card">
              <div className="internship-number">02</div>

              <div className="internship-certificate">
                <div className="certificate-preview">
                  <img
                    src="/certificates/nest-preview.jpg"
                    alt="NeST Digital Internship Certificate Preview"
                  />
                </div>

                <div className="certificate-caption">
                  <span>
                    <FileBadge size={19} />
                    Internship Certificate
                  </span>

                  <a
                    href="/certificates/nest-internship.pdf"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open NeST certificate"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              <div className="internship-details">
                <div className="internship-heading">
                  <div className="internship-icon">
                    <BriefcaseBusiness size={23} />
                  </div>

                  <div>
                    <h3>Data Science & Machine Learning Intern</h3>
                    <h4>NeST Digital</h4>

                    <p className="internship-duration">
                      <CalendarDays size={16} />
                      February 2026 – March 2026
                    </p>
                  </div>

                  <span className="internship-type">Internship</span>
                </div>

                <div className="internship-description">
                  <h5>Key Responsibilities</h5>

                  <ul>
                    <li>
                      Performed data preprocessing and exploratory
                      data analysis to understand dataset characteristics.
                    </li>

                    <li>
                      Applied machine learning algorithms to explore
                      data-driven solutions.
                    </li>

                    <li>
                      Developed and evaluated predictive models
                      using Python.
                    </li>

                    <li>
                      Gained practical exposure to data analysis,
                      model development and machine learning workflows.
                    </li>
                  </ul>
                </div>

                <div className="internship-bottom">
                  <div className="internship-technologies">
                    <h5>Technologies Used</h5>

                    <div className="technology-tags">
                      <span>Python</span>
                      <span>Machine Learning</span>
                      <span>Data Analysis</span>
                    </div>
                  </div>

                  <a
                    href="/certificates/nest-internship.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="view-certificate-btn"
                  >
                    <ExternalLink size={18} />
                    View Internship Certificate
                    <ArrowRight size={19} />
                  </a>
                </div>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* CERTIFICATIONS SECTION */}
      <section id="certifications" className="content-section">
        <div className="section-container">
          <p className="section-label">MY CERTIFICATIONS</p>

          <h2 className="section-title">
            Certifications<span>.</span>
          </h2>

          <p className="section-description">
            Professional certifications showcasing my continuous learning
            and technical development.
          </p>

          <div className="certifications-grid">

            {/* IBM */}
            <div className="certification-card">
              <div className="certification-image">
                <img
                  src="/certificates/ibm-python-preview.jpg"
                  alt="IBM Python Certificate"
                />
              </div>

              <div className="certification-info">
                <h3>Python for Data Science, AI & Development</h3>
                <p>IBM / Coursera</p>

                <a
                  href="/certificates/ibm-python.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="certification-link"
                >
                  View Certificate <ExternalLink size={15} />
                </a>
              </div>
            </div>

            {/* ORACLE JAVA */}
            <div className="certification-card">
              <div className="certification-image">
                <img
                  src="/certificates/oracle-java-preview.jpg"
                  alt="Oracle Java Certificate"
                />
              </div>

              <div className="certification-info">
                <h3>Java Certification</h3>
                <p>Oracle</p>

                <a
                  href="/certificates/oracle-java.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="certification-link"
                >
                  View Certificate <ExternalLink size={15} />
                </a>
              </div>
            </div>

            {/* ORACLE FOUNDATIONS */}
            <div className="certification-card">
              <div className="certification-image">
                <img
                  src="/certificates/oracle-foundations-preview.jpg"
                  alt="Oracle Certified Foundations Associate"
                />
              </div>

              <div className="certification-info">
                <h3>Oracle Certified Foundations Associate</h3>
                <p>Oracle</p>

                <a
                  href="/certificates/oracle-foundations.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="certification-link"
                >
                  View Certificate <ExternalLink size={15} />
                </a>
              </div>
            </div>

            {/* NPTEL */}
            <div className="certification-card">
              <div className="certification-image">
                <img
                  src="/certificates/nptel-preview.jpg"
                  alt="NPTEL DBMS Certificate"
                />
              </div>

              <div className="certification-info">
                <h3>DBMS Elite</h3>
                <p>NPTEL – IIT Kharagpur</p>

                <a
                  href="/certificates/nptel.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="certification-link"
                >
                  View Certificate <ExternalLink size={15} />
                </a>
              </div>
            </div>

            {/* AWS */}
            <div className="certification-card">
              <div className="certification-image">
                <img
                  src="/certificates/aws-preview.jpg"
                  alt="AWS Academy Cloud Foundations Certificate"
                />
              </div>

              <div className="certification-info">
                <h3>AWS Academy Graduate – Cloud Foundations</h3>
                <p>AWS Academy</p>

                <a
                  href="/certificates/aws.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="certification-link"
                >
                  View Certificate <ExternalLink size={15} />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS SECTION */}
      <section id="achievements" className="content-section">
        <div className="section-container">
          <p className="section-label">RECOGNITION & MILESTONES</p>

          <h2 className="section-title">
            Achievements<span>.</span>
          </h2>

          <p className="section-description">
            Highlights of my accomplishments, innovation, and participation
            in technical and creative events.
          </p>

          <div className="achievements-grid">

            {/* CYFUSION ACHIEVEMENT */}
            <article className="achievement-card">
              <div className="achievement-image">
                <img
                  src="/achievements/cyfusion-photo.png"
                  alt="Receiving the third prize at Cyfusion"
                  className="cyfusion-photo"
                />

                <span className="achievement-image-label">
                  🏆 Third Prize Winner
                </span>
              </div>

              <div className="achievement-content">
                <div className="achievement-top">
                  <span className="achievement-year">2025</span>
                  <span className="achievement-number">01</span>
                </div>

                <h3>3rd Prize – Cyfusion</h3>

                <h4>SAHYA | Marian College Kuttikkanam</h4>

                <p>
                  Secured third prize in Cyfusion, a Design Thinking and
                  Pitching competition. This achievement recognised our
                  creativity, innovative problem-solving, and presentation
                  skills.
                </p>

                <div className="achievement-footer">
                  <span className="achievement-category">
                    Design Thinking & Innovation
                  </span>

                  <a
                    href="/achievements/cyfusion-certificate.jpeg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="achievement-link"
                  >
                    View Certificate
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </article>

            {/* INNOVATION IDEAS UNLEASHED */}
            <article className="achievement-card">
              <div className="achievement-image">
                <img
                  src="/achievements/i2u-certificate.jpeg"
                  alt="Innovation Ideas Unleashed Phase 2 certificate"
                  className="i2u-certificate"
                />

                <span className="achievement-image-label">
                  💡 Phase 2 Qualification
                </span>
              </div>

              <div className="achievement-content">
                <div className="achievement-top">
                  <span className="achievement-year">2025</span>
                  <span className="achievement-number">02</span>
                </div>

                <h3>Qualified for Phase 2</h3>

                <h4>Innovation Ideas Unleashed (I2U)</h4>

                <p>
                  Qualified for Phase 2 of the Innovation Ideas Unleashed
                  initiative, recognising the potential of an innovative
                  project idea and its development.
                </p>

                <div className="achievement-footer">
                  <span className="achievement-category">
                    Innovation & Ideation
                  </span>

                  <a
                    href="/achievements/i2u-certificate.jpeg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="achievement-link"
                  >
                    View Certificate
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* WORKSHOPS & EVENTS SECTION */}
      <section id="workshops-and-events" className="content-section">
        <div className="section-container">
          <p className="section-label">LEARNING & PARTICIPATION</p>

          <h2 className="section-title">
            Workshops & <span>Events.</span>
          </h2>

          <p className="section-description">
            Technical workshops, hackathons and events that have
            contributed to my learning, collaboration and professional growth.
          </p>

          <div className="events-layout">

  <div className="events-carousel">

    {/* SMART INDIA HACKATHON 2025 */}
    <article className="event-card">
      <div className="event-image">
        <img
          src="/events/sih.png"
          alt="Smart India Hackathon 2025 Certificate of Appreciation"
        />
      </div>

      <div className="event-content">
        <span className="event-year">2025</span>
        <h3>Smart India Hackathon 2025</h3>

        <p>
          Received a Certificate of Appreciation for outstanding
          participation in the institute-level Smart India Hackathon
          2025, organized by MakerHub IEDC AJCE along with the
          Institution's Innovation Council.
        </p>

        <a href="/events/sih.png" target="_blank" rel="noreferrer" className="event-link">
          View Certificate <ExternalLink size={15} />
        </a>
      </div>
    </article>

    {/* YIP 8.0 */}
    <article className="event-card">
      <div className="event-image">
        <img src="/events/yip8.png" alt="YIP 8.0 Certificate" />
      </div>

      <div className="event-content">
        <span className="event-year">2025</span>
        <h3>Young Innovators Programme – YIP 8.0</h3>

        <p>
          Recognized under the Young Innovators Programme,
          organized by Kerala Development and Innovation
          Strategic Council (K-DISC), Government of Kerala.
        </p>

        <a href="/events/yip8.png" target="_blank" rel="noreferrer" className="event-link">
          View Certificate <ExternalLink size={15} />
        </a>
      </div>
    </article>

    {/* YIP 9.0 */}
    <article className="event-card">
      <div className="event-image">
        <img src="/events/yip9.png" alt="YIP 9.0 Certificate" />
      </div>

      <div className="event-content">
        <span className="event-year">2026</span>
        <h3>Young Innovators Programme – YIP 9.0</h3>

        <p>
          Recognized under the Young Innovators Programme,
          organized by Kerala Development and Innovation
          Strategic Council (K-DISC), Government of Kerala.
        </p>

        <a href="/events/yip9.png" target="_blank" rel="noreferrer" className="event-link">
          View Certificate <ExternalLink size={15} />
        </a>
      </div>
    </article>

    {/* WEB DEVELOPMENT WORKSHOP */}
    <article className="event-card">
      <div className="event-image">
        <img src="/events/web-development.png" alt="Web Development Workshop Certificate" />
      </div>

      <div className="event-content">
        <span className="event-year">2024</span>
        <h3>Web Development Workshop</h3>
        <h4>ACM-W AJCE & Blankspace</h4>

        <p>
          Participated in a five-day Web Development Workshop
          conducted from 19–25 February 2024.
        </p>

        <a href="/events/web-development.png" target="_blank" rel="noreferrer" className="event-link">
          View Certificate <ExternalLink size={16} />
        </a>
      </div>
    </article>

    {/* HACKSPIRATION */}
    <article className="event-card">
      <div className="event-image">
        <img src="/events/hackathon.png" alt="Hackspiration Hackathon Certificate" />
      </div>

      <div className="event-content">
        <span className="event-year">2024</span>
        <h3>Hackspiration Hackathon</h3>
        <h4>FOSS Club & Department of Computer Science</h4>

        <p>
          Participated in Hackspiration Hackathon held on
          10 October 2024, gaining exposure to collaborative
          problem-solving and hackathon activities.
        </p>

        <a href="/events/hackathon.png" target="_blank" rel="noreferrer" className="event-link">
          View Certificate <ExternalLink size={16} />
        </a>
      </div>
    </article>

    {/* IEEE YESS */}
    <article className="event-card">
      <div className="event-image">
        <img src="/events/ieee.png" alt="IEEE YESS 24 Certificate" />
      </div>

      <div className="event-content">
        <span className="event-year">2024</span>
        <h3>IEEE YESS '24</h3>
        <h4>Yearly Engineering Students Summit</h4>

        <p>
          Participated in the Yearly Engineering Students Summit
          organized by IEEE Kerala Section and IEEE India Council.
        </p>

        <a href="/events/ieee.png" target="_blank" rel="noreferrer" className="event-link">
          View Certificate <ExternalLink size={16} />
        </a>
      </div>
    </article>

    {/* PROMPT ENGINEERING */}
    <article className="event-card">
      <div className="event-image">
        <img src="/events/prompt-eng.png" alt="Prompt Engineering Workshop Certificate" />
      </div>

      <div className="event-content">
        <span className="event-year">2025</span>
        <h3>Prompt Engineering Workshop</h3>
        <h4>
          Department of Information Technology & Artificial Intelligence
        </h4>

        <p>
          Participated in a workshop focused on prompt engineering
          and its applications in artificial intelligence.
        </p>

        <a href="/events/prompt-eng.png" target="_blank" rel="noreferrer" className="event-link">
          View Certificate <ExternalLink size={16} />
        </a>
      </div>
    </article>

    {/* INFORMATYKA */}
    <article className="event-card">
      <div className="event-image">
        <img src="/events/ieee-120wpm.png" alt="Informatyka 5.0 Certificate" />
      </div>

      <div className="event-content">
        <span className="event-year">2025</span>
        <h3>Informatyka 5.0 – 120 WPM</h3>
        <h4>IEEE Computer Society Kerala Chapter</h4>

        <p>
          Participated in "Control the Clock", conducted in
          collaboration with IEEE Young Professionals Kerala Section.
        </p>

        <a href="/events/ieee-120wpm.png" target="_blank" rel="noreferrer" className="event-link">
          View Certificate <ExternalLink size={16} />
        </a>
      </div>
    </article>

  </div>

  {/* SIDE INSTRUCTION */}
  <div className="events-side-hint">
    <span>←</span>
    <p>Swipe to explore more events</p>
    <span>→</span>
  </div>

</div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="content-section contact-section">
        <div className="section-container contact-content">
          <p className="section-label">HAVE AN OPPORTUNITY?</p>

          <h2>
            Let's Build Something <span>Meaningful.</span>
          </h2>

          <p>
            I'm always interested in connecting with people, exploring
            opportunities and learning about exciting projects.
          </p>

          <a
            href="mailto:nikithanair06@gmail.com"
            className="primary-button"
          >
            Get in Touch <ArrowRight size={19} />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="section-container footer-content">
          <p>
            © {new Date().getFullYear()} Nikitha Nair. All rights reserved.
          </p>

          <p>Designed &amp; built with React.</p>
        </div>
      </footer>
    </main>
  )
}

export default App
