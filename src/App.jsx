
import { useState } from "react";
import "./index.css";

const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "High-performance websites and web applications designed to build credibility, attract customers and support business growth.",
    tags: ["Business Websites", "Web Applications", "Landing Pages"],
  },
  {
    number: "02",
    title: "AI Solutions",
    description:
      "Intelligent AI assistants and customer support systems that help businesses respond faster and deliver better experiences.",
    tags: ["AI Agents", "AI Assistants", "Customer Support"],
  },
  {
    number: "03",
    title: "Business Automation",
    description:
      "Connect your business tools, eliminate repetitive tasks and create efficient workflows that save time.",
    tags: ["n8n", "Zapier", "Workflow Automation"],
  },
  {
    number: "04",
    title: "CRM & Integrations",
    description:
      "Organize leads, manage customer relationships and connect the systems that keep your business running.",
    tags: ["CRM Systems", "Lead Management", "Integrations"],
  },
  {
    number: "05",
    title: "Digital Marketing",
    description:
      "Build your online presence, reach the right audience and create strategies that turn attention into opportunities.",
    tags: ["Digital Strategy", "Social Media", "Content"],
  },
  {
    number: "06",
    title: "Lead Generation",
    description:
      "Build structured lead acquisition systems that help businesses identify, attract and engage potential customers.",
    tags: ["Lead Research", "Lead Capture", "Follow-ups"],
  },
];

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business, your challenges and the opportunities worth pursuing.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We develop a practical solution around your goals, customers and existing systems.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We develop, integrate and test the technology your business needs.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "We refine your systems as your business grows and your needs evolve.",
  },
];


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <a className="brand" href="#home" onClick={closeMenu}>
        <span className="brand-symbol">A</span>
        <span>
          AURAS<span className="brand-light">TECH</span>
        </span>
      </a>

      <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#services" onClick={closeMenu}>Services</a>
        <a href="#process" onClick={closeMenu}>Our Process</a>
        <a href="#contact" className="mobile-contact" onClick={closeMenu}>
          Let's Talk ↗
        </a>
      </nav>

      <a href="#contact" className="nav-cta desktop-contact">
        Let's Talk <span>↗</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>
    </header>
  );
}


function Hero() {
  return (
    <section className="hero section-container" id="home">
      <div className="hero-content">
        <div className="eyebrow">
          <span className="status-dot"></span>
          TECHNOLOGY · INTELLIGENCE · GROWTH
        </div>

        <h1>
          We build intelligent technology that moves{" "}
          <span>businesses forward.</span>
        </h1>

        <p className="hero-description">
          We help ambitious businesses build better digital experiences,
          automate operations and unlock new opportunities through
          technology, AI and intelligent systems.
        </p>

        <div className="hero-actions">
          <a href="#services" className="button-primary">
            Explore our services <span>↗</span>
          </a>
          <a href="#about" className="button-secondary">
            Discover Auras Tech
          </a>
        </div>

        <div className="hero-note">
          <span className="note-line"></span>
          BUILDING WHAT'S NEXT.
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-orbit orbit-one"></div>
        <div className="visual-orbit orbit-two"></div>

        <div className="visual-glow"></div>

        <div className="visual-center">
          <span className="visual-letter">A</span>
          <span className="visual-center-caption">AURAS TECH</span>
        </div>

        <div className="floating-card card-top">
          <span className="floating-icon">✳</span>
          <div>
            <strong>Artificial Intelligence</strong>
            <small>Intelligent solutions</small>
          </div>
        </div>

        <div className="floating-card card-bottom">
          <span className="floating-icon">⌘</span>
          <div>
            <strong>Smart Automation</strong>
            <small>Workflows that work</small>
          </div>
        </div>

        <div className="visual-caption">INNOVATION IN MOTION</div>
      </div>
    </section>
  );
}

function TrustStrip() {
  return (
    <div className="trust-strip">
      <span>BUILT AROUND YOUR BUSINESS</span>
      <div></div>
      <span>DESIGNED FOR GROWTH</span>
      <div></div>
      <span>POWERED BY TECHNOLOGY</span>
    </div>
  );
}

function Services() {
  return (
    <section className="services-section section-container" id="services">
      <div className="section-heading">
        <div>
          <div className="eyebrow">WHAT WE DO</div>
          <h2>Technology built for <span>real-world impact.</span></h2>
        </div>
        <p>
          From your first website to intelligent business systems,
          we create digital solutions that solve meaningful problems.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <div className="service-top">
              <span className="service-number">{service.number}</span>
              <span className="service-arrow">↗</span>
            </div>

            <h3>{service.title}</h3>
            <p>{service.description}</p>

            <div className="service-tags">
              {service.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section section-container" id="about">
      <div className="about-visual">
        <div className="about-glow"></div>
        <div className="about-monogram">A.</div>
        <div className="about-visual-bottom">
          <span>THINK BIGGER.</span>
          <span>BUILD SMARTER.</span>
        </div>
      </div>

      <div className="about-content">
        <div className="eyebrow">ABOUT AURAS TECH</div>
        <h2>
          We believe technology should make business <span>better.</span>
        </h2>
        <p>
          Auras Tech is a technology and digital growth company focused
          on helping businesses navigate an increasingly digital world.
        </p>
        <p>
          We bring together software development, artificial intelligence,
          automation and digital strategy to create practical solutions
          that help businesses operate smarter and compete more effectively.
        </p>

        <a href="#contact" className="text-link">
          Build with us <span>↗</span>
        </a>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="process-section section-container" id="process">
      <div className="section-heading process-heading">
        <div>
          <div className="eyebrow">HOW WE WORK</div>
          <h2>From an idea to <span>impact.</span></h2>
        </div>
        <p>
          A clear, collaborative approach to turning business challenges
          into working digital solutions.
        </p>
      </div>

      <div className="process-grid">
        {steps.map((step) => (
          <div className="process-card" key={step.number}>
            <span>{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section section-container" id="contact">
      <div className="contact-box">
        <div className="eyebrow">LET'S CREATE SOMETHING BETTER</div>
        <h2>
          Your next big idea deserves <span>the right technology.</span>
        </h2>
        <p>
          Have a project, a business challenge or an idea worth building?
          Let's start a conversation.
        </p>
        <a
          href="mailto:YOUR_EMAIL@example.com?subject=Auras%20Tech%20Project%20Enquiry"
          className="button-primary"
        >
          Start a conversation <span>↗</span>
        </a>
        <small>Replace the placeholder email with your business email.</small>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer section-container">
      <a className="brand" href="#home">
        <span className="brand-symbol">A</span>
        <span>AURAS<span className="brand-light">TECH</span></span>
      </a>

      <p>Technology. Intelligence. Growth.</p>

      <span className="copyright">
        © {new Date().getFullYear()} Auras Tech. All rights reserved.
      </span>
    </footer>
  );
}

function Portfolio() {
 const projects = [
  {
    number: "01",
    category: "WEBSITE DESIGN REFERENCE",
    title: "Cleaning Company Websites",
    description:
      "Explore real cleaning business website designs. These references help us demonstrate the layouts, service presentation and enquiry experiences we can create for clients.",
    features: ["Website design", "Mobile layouts", "Lead generation"],
    color: "violet",
    link: "https://webflow.com/made-in-webflow/cleaning%20company",
    linkLabel: "Explore live examples",
  },
  {
    number: "02",
    category: "AI & CUSTOMER SUPPORT REFERENCE",
    title: "AI Assistant Workflows",
    description:
      "Explore real community automation workflows that demonstrate how AI can support customer conversations and business operations.",
    features: ["AI assistants", "Customer support", "Integrations"],
    color: "blue",
    link: "https://n8n.io/workflows/",
    linkLabel: "Explore workflows",
  },
  {
    number: "03",
    category: "BUSINESS AUTOMATION REFERENCE",
    title: "Automated Lead Management",
    description:
      "See how automated workflows can capture leads, qualify enquiries, organize customer information and route prospects to the right place.",
    features: ["Lead capture", "CRM workflows", "Follow-ups"],
    color: "purple",
    link: "https://n8n.io/automate-lead-management/",
    linkLabel: "Explore automation",
  },
];

  return (
    <section className="portfolio section" id="portfolio">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">OUR WORK & REFERENCES</span>
          <h2>
            Discover what's possible with <span>technology.</span>
          </h2>
          <p>
            Explore selected live examples and workflow references that
            inspire the solutions we create for modern businesses.
          </p>
        </div>

        <div className="portfolio-grid">
          {projects.map((project) => (
            <article
              className={`portfolio-card ${project.color}`}
              key={project.number}
            >
              <div className="project-visual">
                <span className="project-number">{project.number}</span>

                <div className="project-window">
                  <div className="window-top">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <div className="window-content">
                    <div className="visual-line large"></div>
                    <div className="visual-line"></div>
                    <div className="visual-block"></div>
                    <div className="visual-lines">
                      <div></div>
                      <div></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="project-info">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-features">
                  {project.features.map((feature) => (
                    <span key={feature}>{feature}</span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  {project.linkLabel} <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <Portfolio />
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;

