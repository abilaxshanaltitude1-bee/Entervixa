import React, { useState } from "react";

const testimonials = [
  {
    quote:
      "Entervixa gave our AI initiatives a clear operating structure. Teams can now find resources, move projects forward, and understand usage from one place.",
    name: "Maya Chen",
    role: "Chief Information Officer",
    initials: "MC",
    color: "coral",
  },
  {
    quote:
      "For the first time, every AI use case has an owner, a model record, and a defined workflow. Adoption feels practical rather than fragmented.",
    name: "Jordan Lee",
    role: "Director, Enterprise Technology",
    initials: "JL",
    color: "blue",
  },
  {
    quote:
      "Entervixa helps us coordinate technical and business teams while keeping the controls our governance process requires.",
    name: "Amara Okafor",
    role: "Head of AI Operations",
    initials: "AO",
    color: "yellow",
  },
  {
    quote:
      "Bringing project ownership and governance into one workspace makes it easier for every team to understand what is moving forward.",
    name: "Taylor Reed",
    role: "Enterprise AI Program Lead",
    initials: "TR",
    color: "blue",
  },
  {
    quote:
      "The shared view of initiatives and next steps gives our leadership team a clearer way to support responsible AI adoption.",
    name: "Morgan Ellis",
    role: "Director of Digital Strategy",
    initials: "ME",
    color: "coral",
  },
];

const faqs = [
  {
    question: "Who is Entervixa designed for?",
    answer:
      "Entervixa is designed for enterprise IT teams, AI developers, business leaders, and administrators managing internal generative AI initiatives.",
  },
  {
    question: "How does the platform organize AI projects?",
    answer:
      "Teams can create project records, assign model resources, define ownership, organize prompts and workflows, and retain operational activity in a centralized workspace.",
  },
  {
    question: "Does Entervixa provide model integrations?",
    answer:
      "Entervixa is currently focused on management and governance, with model integrations planned as part of the platform roadmap.",
  },
  {
    question: "Can access be managed by team or role?",
    answer:
      "Yes. The platform is planned for role-based access, team administration, project permissions, and centralized visibility across enterprise workspaces.",
  },
  {
    question: "What technology will Entervixa use?",
    answer:
      "The planned implementation architecture uses PHP and Laravel for the application, with SQL for persistent records and management data.",
  },
  {
    question: "How are subscription plans defined?",
    answer:
      "Plans can scale with user accounts, AI projects, and workspace capacity, with enterprise licensing available for multi-team administration and custom requirements.",
  },
];

const useCases = [
  {
    number: "01",
    title: "AI project management",
    text: "Organize enterprise AI initiatives, ownership, milestones, model assignments, and operational records.",
    icon: "↗",
    image: "/images/use-cases/ai-project-management.jpg",
  },
  {
    number: "02",
    title: "Prompt & workflow control",
    text: "Standardize prompts, reusable workflows, use cases, and AI-generated outputs across business teams.",
    icon: "◌",
    image: "/images/use-cases/prompt-workflow-control.jpg",
  },
  {
    number: "03",
    title: "Usage & governance",
    text: "Review access, consumption, project activity, and administrative records through centralized dashboards.",
    icon: "✳",
    image: "/images/use-cases/usage-governance.jpg",
  },
];

function ArrowIcon({ direction = "right" }) {
  return (
    <svg
      aria-hidden="true"
      className={`arrow-icon arrow-icon--${direction}`}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.5 10h13m-5-5 5 5-5 5" />
    </svg>
  );
}

function Brand({ light = false }) {
  return (
    <a className={`brand${light ? " brand--light" : ""}`} href="#home" aria-label="Entervixa home">
      <span className="brand-mark" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span>entervixa</span>
    </a>
  );
}

function App() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");

  const changeTestimonial = (step) => {
    setActiveTestimonial(
      (current) => (current + step + testimonials.length) % testimonials.length,
    );
  };

  const closeMenu = () => setMenuOpen(false);

  const submitContactForm = (event) => {
    event.preventDefault();
    setFormStatus("Thank you — your message is ready to send.");
    event.currentTarget.reset();
  };

  return (
    <>
      <header className="site-header" id="home">
        <div className="header-inner">
          <Brand />
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <nav className={`main-nav${menuOpen ? " main-nav--open" : ""}`} aria-label="Main navigation">
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#use-cases" onClick={closeMenu}>Use cases</a>
            <a href="#pricing" onClick={closeMenu}>Pricing</a>
            <a href="#stories" onClick={closeMenu}>Stories</a>
            <a className="nav-cta" href="#contact" onClick={closeMenu}>
              Let&apos;s talk <ArrowIcon />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> Enterprise generative AI, organized</div>
            <h1>Build AI.<br /><span>Control the future.</span></h1>
            <p className="hero-description">
              Manage AI projects, model resources, knowledge, access, and workflows
              from one secure enterprise workspace.
            </p>
            <div className="hero-actions">
              <a className="button button--dark" href="#contact">
                Explore the platform <ArrowIcon />
              </a>
              <a className="text-link" href="#use-cases">View capabilities</a>
            </div>
            <div className="hero-note">
              <div className="avatar-stack" aria-hidden="true">
                <span className="mini-avatar mini-avatar--one">M</span>
                <span className="mini-avatar mini-avatar--two">J</span>
                <span className="mini-avatar mini-avatar--three">A</span>
              </div>
              <span>Enterprise teams. Shared direction. Visible progress.</span>
            </div>
          </div>

          <div className="hero-art">
            <img src="/images/Hero (2).jpg" alt="Enterprise AI governance and workflow illustration" />
          </div>
        </section>

        <section className="trust-strip" aria-label="Our approach">
          <p>GOOD WORK STARTS WITH</p>
          <div><span>01</span> Curiosity</div>
          <div><span>02</span> Governance</div>
          <div><span>03</span> Collaboration</div>
          <div><span>04</span> Scale</div>
        </section>

        <section className="live-demo-section section-wrap section-pad" id="live-demo">
          <div className="live-demo-heading">
            <div>
              <div className="section-kicker"><span>02</span> See Entervixa in action</div>
              <h2>A clear view of your<br /><span>AI workspace.</span></h2>
            </div>
            <p>
              Watch the platform workflow, from project setup and resource management
              to usage visibility and governance.
            </p>
          </div>
          <div className="demo-player" role="img" aria-label="Project live demo video placeholder">
            <div className="demo-player-screen">
              <span className="demo-placeholder-label">LIVE DEMO VIDEO</span>
              <button className="demo-play-button" type="button" aria-label="Play live demo video">
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M8.5 5.5 18 12l-9.5 6.5z" />
                </svg>
              </button>
              <div className="demo-player-caption">
                <span>Entervixa platform walkthrough</span>
                <small>Duration: 00:00</small>
              </div>
            </div>
          </div>
        </section>

        <section className="about section-wrap section-pad" id="about">
          <div className="section-kicker"><span>01</span> A bit about us</div>
          <div className="about-grid">
            <div className="about-content">
              <h2>One workspace.<br /><span>Every AI initiative.</span></h2>
              <div className="about-copy">
                <p>
                  Entervixa gives enterprise teams a structured way to organize
                  generative AI adoption across projects, models, knowledge, and users.
                </p>
                <p>
                  Replace disconnected tools and informal processes with clear ownership,
                  reusable workflows, usage visibility, and accountable governance.
                </p>
                <a className="underlined-link" href="#contact">Talk to our team <ArrowIcon /></a>
              </div>
            </div>
            <img className="about-image" src="/images/about.jpg" alt="A team collaborating around a conference table" />
          </div>
          <div className="values-grid">
            <article className="value-card value-card--sage">
              <span className="value-symbol">✳</span>
              <span className="value-number">01 / Listen first</span>
              <h3>See the whole picture.</h3>
              <p>Bring projects, resources, teams, and AI activity into one operational view.</p>
            </article>
            <article className="value-card value-card--peach">
              <span className="value-symbol">↗</span>
              <span className="value-number">02 / Find the signal</span>
              <h3>Make governance practical.</h3>
              <p>Define ownership and access while keeping every initiative visible and consistent.</p>
            </article>
            <article className="value-card value-card--lavender">
              <span className="value-symbol">◌</span>
              <span className="value-number">03 / Move together</span>
              <h3>Turn AI into momentum.</h3>
              <p>Move use cases from idea to repeatable workflow with clear next steps.</p>
            </article>
          </div>
        </section>

        <section className="use-cases-section section-wrap section-pad" id="use-cases">
          <div className="section-kicker"><span>03</span> Ways we can help</div>
          <div className="use-cases-heading">
            <h2>What can we move<br /><span>forward together?</span></h2>
            <p>Choose a starting point, or bring us a challenge that doesn’t fit neatly into a box.</p>
          </div>
          <div className="use-cases-grid">
            {useCases.map((item) => (
              <article className="use-case-card" key={item.number}>
                <img className="use-case-image" src={item.image} alt={`${item.title} illustration`} loading="lazy" />
                <div className="use-case-top">
                  <span>{item.number}</span>
                  <span className="use-case-icon" aria-hidden="true">{item.icon}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <a href="#contact" className="use-case-link">Let&apos;s discuss <ArrowIcon /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="pricing-section section-pad" id="pricing">
          <div className="section-wrap">
            <div className="section-kicker section-kicker--light"><span>04</span> Simple, flexible pricing</div>
            <div className="pricing-heading">
              <h2>Choose the support<br /><span>that fits your next step.</span></h2>
              <p>Clear starting points, shaped around the outcome you need.</p>
            </div>
            <div className="pricing-grid">
              <article className="pricing-card">
                <span className="pricing-label">Standard</span>
                <h3><span>$</span>450</h3>
                <p>Essential strategy support for focused challenges and clear, practical next steps.</p>
                <ul>
                  <li>90-minute strategy session</li>
                  <li>Pre-session insight review</li>
                  <li>Priorities and action map</li>
                  <li>Written recommendations</li>
                  <li>One follow-up check-in</li>
                </ul>
                <a className="pricing-link" href="#contact">Book a session <ArrowIcon /></a>
              </article>
              <article className="pricing-card pricing-card--featured">
                <span className="pricing-label">Premium</span>
                <span className="pricing-popular">Most popular</span>
                <h3>Custom</h3>
                <p>A tailored strategic engagement for teams ready to turn direction into measurable momentum.</p>
                <ul>
                  <li>Discovery and team workshops</li>
                  <li>A focused strategy and roadmap</li>
                  <li>Hands-on implementation support</li>
                  <li>Leadership alignment session</li>
                  <li>Progress review and next steps</li>
                </ul>
                <a className="pricing-link" href="#contact">Discuss a project <ArrowIcon /></a>
              </article>
              <article className="pricing-card">
                <span className="pricing-label">Enterprise</span>
                <h3>Custom</h3>
                <p>Ongoing advisory support and deeper partnership for complex growth and change.</p>
                <ul>
                  <li>Regular leadership sessions</li>
                  <li>Strategy and decision support</li>
                  <li>Dedicated enterprise support</li>
                  <li>Cross-team operating guidance</li>
                  <li>Ongoing progress reviews</li>
                </ul>
                <a className="pricing-link" href="#contact">Explore partnership <ArrowIcon /></a>
              </article>
            </div>
          </div>
        </section>

        <section className="testimonial-section" id="stories">
          <div className="testimonial-inner section-wrap">
            <div className="testimonial-intro">
              <div className="section-kicker section-kicker--light"><span>05</span> Customer perspectives</div>
              <h2>Enterprise AI<br />managed <span>together.</span></h2>
              <p>A product vision shaped around the needs of modern technology and business teams.</p>
              <div className="carousel-controls">
                <button type="button" className="carousel-arrow" aria-label="Previous testimonial" onClick={() => changeTestimonial(-1)}>
                  <ArrowIcon direction="left" />
                </button>
                <button type="button" className="carousel-arrow" aria-label="Next testimonial" onClick={() => changeTestimonial(1)}>
                  <ArrowIcon />
                </button>
                <span className="carousel-count">0{activeTestimonial + 1} <i /> 0{testimonials.length}</span>
              </div>
            </div>
            <div className="quote-card" aria-live="polite">
              <span className="quote-mark" aria-hidden="true">“</span>
              <blockquote>{testimonials[activeTestimonial].quote}</blockquote>
              <div className="quote-person">
                <span
                  className={`quote-avatar quote-avatar--${testimonials[activeTestimonial].color}`}
                  role="img"
                  aria-label="Client photo placeholder"
                  title="Replace with a real client photo"
                >
                  <span className="quote-avatar-person" aria-hidden="true" />
                  <span className="quote-avatar-label">PHOTO</span>
                </span>
                <span><strong>{testimonials[activeTestimonial].name}</strong><small>{testimonials[activeTestimonial].role}</small></span>
              </div>
              <div className="carousel-dots" aria-label="Choose a testimonial">
                {testimonials.map((testimonial, index) => (
                  <button
                    key={testimonial.name}
                    type="button"
                    className={index === activeTestimonial ? "is-active" : ""}
                    aria-label={`Show testimonial ${index + 1}`}
                    aria-current={index === activeTestimonial ? "true" : undefined}
                    onClick={() => setActiveTestimonial(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="faq-section section-wrap section-pad" id="faq">
          <div className="section-kicker"><span>06</span> A few good questions</div>
          <div className="faq-grid">
            <div className="faq-heading">
              <h2>Planning for<br /><span>enterprise AI?</span></h2>
              <p>Here are a few useful answers about the Entervixa platform and approach.</p>
              <a className="underlined-link" href="#contact">Ask our team <ArrowIcon /></a>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <article className={`faq-item${isOpen ? " faq-item--open" : ""}`} key={faq.question}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${index}`}
                        onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      >
                        <span>{faq.question}</span>
                        <span className="faq-toggle" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                      </button>
                    </h3>
                    <div className="faq-answer" id={`faq-answer-${index}`} hidden={!isOpen}>
                      <p>{faq.answer}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner section-wrap">
            <div className="contact-copy">
              <div className="section-kicker section-kicker--light"><span>07</span> Start a conversation</div>
              <h2>Build your AI program<br /><span>with confidence.</span></h2>
              <p>Tell us about your teams, AI priorities, governance needs, or platform requirements.</p>
            </div>
            <form className="contact-form" onSubmit={submitContactForm}>
              <div className="form-row">
                <label>
                  <span>Name</span>
                  <input type="text" name="name" placeholder="Your name" required />
                </label>
                <label>
                  <span>Email</span>
                  <input type="email" name="email" placeholder="you@company.com" required />
                </label>
              </div>
              <label>
                <span>What would you like to explore?</span>
                <select name="service" required defaultValue="">
                  <option value="" disabled>Select a use case</option>
                  <option>AI project management</option>
                  <option>Prompt &amp; workflow control</option>
                  <option>Usage &amp; governance</option>
                  <option>Enterprise licensing</option>
                </select>
              </label>
              <label>
                <span>Tell us a little more</span>
                <textarea name="message" rows="4" placeholder="A few details about your challenge or idea..." required />
              </label>
              {formStatus && <p className="form-status" role="status">{formStatus}</p>}
              <button className="button button--lime contact-submit" type="submit">
                Send message <ArrowIcon />
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main section-wrap">
          <div className="footer-brand">
            <Brand light />
            <p>Manage AI projects, resources, and governance with clarity across your enterprise.</p>
            <a className="footer-home-link" href="#home">Enterprise AI management</a>
          </div>
          <div className="footer-link-group">
            <div className="footer-links">
              <span>PRODUCT</span>
              <a href="#about">Platform</a>
              <a href="#use-cases">Capabilities</a>
              <a href="#live-demo">Live demo</a>
              <a href="#pricing">Pricing &amp; plans</a>
            </div>
            <div className="footer-links">
              <span>RESOURCES</span>
              <a href="#stories">Customer stories</a>
              <a href="#faq">Help &amp; FAQ</a>
              <a href="#use-cases">Use cases</a>
            </div>
            <div className="footer-links">
              <span>COMPANY</span>
              <a href="#about">About Entervixa</a>
              <a href="#contact">Contact</a>
              <a href="#contact">Get started</a>
            </div>
            <div className="footer-links">
              <span>LEGAL</span>
              <a href="#contact">Privacy questions</a>
              <a href="#contact">Terms questions</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom section-wrap">
          <span>© {new Date().getFullYear()} Entervixa. Enterprise AI management.</span>
          <a className="back-to-top" href="#home">Back to the top <span>↑</span></a>
        </div>
      </footer>
    </>
  );
}

export default App;
