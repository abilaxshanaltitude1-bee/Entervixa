import React, { useEffect, useRef, useState } from "react";
import { useForm, ValidationError } from "@formspree/react";

const testimonials = [
  {
    quote:
      "Having projects and responsibilities organised in one place makes our daily work easier to manage and more efficient.",
    name: "Arjun Kumar",
    role: "Business Operations Manager | Nexora Technologies",
    initials: "AK",
    color: "coral",
  },
  {
    quote:
      "The platform helps us organise workflows, manage information, and coordinate team activities more effectively.",
    name: "Daniel Perera",
    role: "Technology Team Lead | CloudCore Solutions",
    initials: "DP",
    color: "blue",
  },
  {
    quote:
      "Centralised records and activity tracking give us better visibility and make project management easier.",
    name: "Michael Fernando",
    role: "Enterprise Administrator | Vertex Digital",
    initials: "MF",
    color: "yellow",
  },
  {
    quote:
      "Having a shared workspace helps our team stay organised, improve coordination, and keep projects moving forward.",
    name: "Sarah Johnson",
    role: "Project Manager | Innovexa Systems",
    initials: "SJ",
    color: "blue",
  },
  {
    quote:
      "The organised approach to managing resources and project information helps us maintain consistent business operations.",
    name: "Ryan Thomas",
    role: "IT Operations Manager | Bluewave Technologies",
    initials: "RT",
    color: "coral",
  },
];

const faqs = [
  {
    question: "What is Entervixa One?",
    answer:
      "Entervixa One is an enterprise platform for managing projects, resources, knowledge, and workflows in one place.",
  },
  {
    question: "Who can use Entervixa One?",
    answer:
      "It is designed for enterprise teams, developers, IT professionals, and business administrators.",
  },
  {
    question: "What features does the platform offer?",
    answer:
      "It offers project management, prompt organisation, model configuration records, knowledge management, and usage reporting.",
  },
  {
    question: "Can teams manage multiple projects?",
    answer:
      "Yes. Teams can create, organise, assign, and track multiple project records.",
  },
  {
    question: "Does Entervixa One support team management?",
    answer:
      "Yes. It supports user accounts, role-based access, and team responsibilities.",
  },
  {
    question: "Can we organise business documents?",
    answer:
      "Yes. Users can upload and organise documents, reference materials, and knowledge resources.",
  },
  {
    question: "Does the platform provide usage reports?",
    answer:
      "Yes. Dashboards provide available project activity, usage records, and administrative information.",
  },
  {
    question: "Does Entervixa One offer flexible pricing?",
    answer:
      "Yes. Pricing can be structured around workspace capacity, user accounts, and business requirements.",
  },
  {
    question: "Can access permissions be managed?",
    answer:
      "Yes. Administrators can manage user roles and access permissions.",
  },
  {
    question: "How can we contact Entervixa?",
    answer:
      "You can contact the Entervixa team through the website enquiry section for further information.",
  },
];

const useCases = [
  {
    number: "01",
    title: "Enterprise Project Management",
    text: "Organise projects, assign responsibilities, manage resources, and track progress from one central workspace.",
    icon: "↗",
    image: "/images/use-cases/ai-project-management.jpg",
  },
  {
    number: "02",
    title: "Prompt & Workflow Management",
    text: "Organise reusable prompts, manage workflow stages, and maintain AI-generated output records across teams.",
    icon: "◌",
    image: "/images/use-cases/prompt-workflow-control.jpg",
  },
  {
    number: "03",
    title: "Usage & Governance Management",
    text: "Monitor project activity, manage user access, and review usage records through centralised dashboards.",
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

function ContactForm() {
  const [state, handleSubmit] = useForm("xljnpwvb");
  const [captchaError, setCaptchaError] = useState("");
  const formRef = useRef(null);
  const recaptchaRef = useRef(null);
  const widgetIdRef = useRef(null);

  useEffect(() => {
    const renderCaptcha = () => {
      if (
        recaptchaRef.current &&
        widgetIdRef.current === null &&
        window.grecaptcha?.render
      ) {
        widgetIdRef.current = window.grecaptcha.render(recaptchaRef.current, {
          sitekey: "6Lf1WU0uAAAAAHIFmP3S281zmnIj4EFiQAVUJ_aT",
        });
        return true;
      }
      return false;
    };

    if (renderCaptcha()) return undefined;
    const timer = window.setInterval(() => {
      if (renderCaptcha()) window.clearInterval(timer);
    }, 300);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (state.succeeded) {
      formRef.current?.reset();
      if (widgetIdRef.current !== null) {
        try {
          window.grecaptcha?.reset?.(widgetIdRef.current);
        } catch {
          // ignore if widget is not mounted
        }
      }
      setCaptchaError("");
    }
  }, [state.succeeded]);

  const onSubmit = async (event) => {
    event.preventDefault();

    if (widgetIdRef.current !== null && window.grecaptcha?.getResponse) {
      let recaptchaToken = "";
      try {
        recaptchaToken = window.grecaptcha.getResponse(widgetIdRef.current);
      } catch {
        recaptchaToken = "";
      }

      if (!recaptchaToken) {
        setCaptchaError("Please complete the reCAPTCHA verification.");
        return;
      }
    }

    setCaptchaError("");
    await handleSubmit(event);
  };

  return (
    <form ref={formRef} className="contact-form" onSubmit={onSubmit}>
      <div className="form-row">
        <label>
          <span>Name</span>
          <input type="text" name="name" placeholder="Your name" required />
        </label>
        <label>
          <span>Email</span>
          <input type="email" name="email" placeholder="you@company.com" required />
          <ValidationError className="field-error" prefix="Email" field="email" errors={state.errors} />
        </label>
      </div>
      <label>
        <span>What would you like to explore?</span>
        <select name="service" required defaultValue="">
          <option value="" disabled>Select a use case</option>
          <option>Enterprise Project Management</option>
          <option>Prompt &amp; Workflow Management</option>
          <option>Usage &amp; Governance Management</option>
          <option>Custom Plan</option>
        </select>
      </label>
      <label>
        <span>Tell us a little more</span>
        <textarea name="message" rows="4" placeholder="A few details about your challenge or idea..." required />
        <ValidationError className="field-error" prefix="Message" field="message" errors={state.errors} />
      </label>
      <div className="recaptcha-wrap">
        <div ref={recaptchaRef} />
      </div>
      {captchaError && (
        <p className="form-status form-status--error" role="status">
          {captchaError}
        </p>
      )}
      <ValidationError className="form-status form-status--error" errors={state.errors} />
      {state.succeeded && (
        <p className="form-status form-status--success" role="status">
          Thank you! Your message has been sent.
        </p>
      )}
      <button className="button button--lime contact-submit" type="submit" disabled={state.submitting}>
        {state.submitting ? "Sending..." : "Send message"} <ArrowIcon />
      </button>
    </form>
  );
}

function NewsletterSection() {
  const [state, handleSubmit] = useForm("moewpajr");
  const formRef = useRef(null);

  useEffect(() => {
    if (state.succeeded) {
      formRef.current?.reset();
    }
  }, [state.succeeded]);

  return (
    <section className="newsletter-section" id="newsletter" aria-label="Newsletter signup">
      <div className="newsletter-inner section-wrap">
        <div className="newsletter-copy">
          <div className="section-kicker section-kicker--light"><span>08</span> Newsletter</div>
          <h2>Stay updated with <span>Entervixa.</span></h2>
          <p>Receive product updates, platform releases, and enterprise insights straight to your inbox.</p>
        </div>
        <form ref={formRef} className="newsletter-form" onSubmit={handleSubmit}>
          <div className="newsletter-input-row">
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              placeholder="Enter your work email"
              required
            />
            <button className="button button--lime newsletter-submit" type="submit" disabled={state.submitting}>
              {state.submitting ? "Subscribing..." : "Subscribe"} <ArrowIcon />
            </button>
          </div>
          <ValidationError className="newsletter-status newsletter-status--error" prefix="Email" field="email" errors={state.errors} />
          <ValidationError className="newsletter-status newsletter-status--error" errors={state.errors} />
          {state.succeeded && (
            <p className="newsletter-status newsletter-status--success" role="status">
              Thank you for subscribing!
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function App() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const changeTestimonial = (step) => {
    setActiveTestimonial(
      (current) => (current + step + testimonials.length) % testimonials.length,
    );
  };

  const closeMenu = () => setMenuOpen(false);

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
            <button className="nav-cta" type="button" onClick={closeMenu}>
              Enter Cognix <ArrowIcon />
            </button>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> Enterprise generative AI, organized</div>
            <h1>Powering the Next<br /><span>Era of Business.</span></h1>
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
              <h2>Explore the<br /><span>Platform.</span></h2>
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
              <h2>Our Journey<br /><span>Towards Progress.</span></h2>
              <div className="about-copy">
                <p>
                  Entervixa helps businesses simplify operations, improve productivity,
                  and work smarter through Entervixa One. Founded by{" "}
                  <strong>Suthakaran Ilakkiya</strong> in <strong>2024</strong>, the
                  company focuses on delivering practical business solutions.
                </p>
                <a className="underlined-link" href="#contact">Talk to our team <ArrowIcon /></a>
              </div>
            </div>
            <img className="about-image" src="/images/about.jpg" alt="A team collaborating around a conference table" />
          </div>
        </section>

        <section className="use-cases-section section-wrap section-pad" id="use-cases">
          <div className="section-kicker"><span>03</span> HOW WE HELP</div>
          <div className="use-cases-heading">
            <h2>Everything Your Business<br /><span>Needs to Move Forward.</span></h2>
            <p>
              Explore practical solutions that help enterprise teams organise projects,
              manage resources, and coordinate workflows more effectively.
            </p>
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
            <div className="section-kicker section-kicker--light"><span>04</span> PRICING PLANS</div>
            <div className="pricing-heading">
              <h2>Plans That Grow<br /><span>With Your Business.</span></h2>
              <p>
                Simple and flexible pricing to help your team manage projects,
                organise resources, and streamline workflows.
              </p>
            </div>
            <div className="pricing-grid">
              <article className="pricing-card">
                <span className="pricing-label">Starter</span>
                <h3><span>$</span>29<small>/month</small></h3>
                <ul>
                  <li>1 Workspace</li>
                  <li>3 Users</li>
                  <li>Basic Project Management</li>
                  <li>Prompt Organisation</li>
                  <li>Workflow Management</li>
                  <li>Basic Reports</li>
                  <li>Email Support</li>
                </ul>
                <a
                  className="pricing-link"
                  href="https://buy.stripe.com/test_00w4gAbNK3Sd5N1fEp4F200"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get started <ArrowIcon />
                </a>
              </article>
              <article className="pricing-card pricing-card--featured">
                <span className="pricing-label">Professional</span>
                <span className="pricing-popular">Most popular</span>
                <h3><span>$</span>79<small>/month</small></h3>
                <ul>
                  <li>5 Workspaces</li>
                  <li>15 Users</li>
                  <li>Advanced Project Management</li>
                  <li>Model Configuration Records</li>
                  <li>Knowledge Management</li>
                  <li>Usage Reports</li>
                  <li>Priority Support</li>
                </ul>
                <a
                  className="pricing-link"
                  href="https://buy.stripe.com/test_dRm8wQ6tq1K56R5bo94F201"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get started <ArrowIcon />
                </a>
              </article>
              <article className="pricing-card">
                <span className="pricing-label">Custom Plan</span>
                <h3>Contact Us</h3>
                <ul>
                  <li>Flexible User Limits</li>
                  <li>Custom Workspaces</li>
                  <li>Tailored Features</li>
                  <li>Advanced Reporting</li>
                  <li>Multi-Team Management</li>
                  <li>Custom Access Controls</li>
                  <li>Dedicated Assistance</li>
                </ul>
                <a className="pricing-link" href="#contact">Contact us <ArrowIcon /></a>
              </article>
            </div>
          </div>
        </section>

        <section className="testimonial-section" id="stories">
          <div className="testimonial-inner section-wrap">
            <div className="testimonial-intro">
              <div className="section-kicker section-kicker--light"><span>05</span> CLIENT TESTIMONIALS</div>
              <h2>Experiences That<br /><span>Build Trust.</span></h2>
              <p>See how better project management and organised workflows support business teams.</p>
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

        <NewsletterSection />

        <section className="faq-section section-wrap section-pad" id="faq">
          <div className="section-kicker"><span>06</span> FREQUENTLY ASKED QUESTIONS</div>
          <div className="faq-grid">
            <div className="faq-heading">
              <h2>Everything You<br /><span>Need to Know.</span></h2>
              <p>Everything starts with clarity. Find the information you need to move forward.</p>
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
              <h2>Start Your Journey<br /><span>With Us.</span></h2>
              <p>Start a conversation with our team and discover solutions for your business needs.</p>
              <div className="contact-details">
                <div className="contact-detail">
                  <span className="contact-label">US — ENTERVIXA LLC</span>
                  <span>1401 McKinney Street, Suite 900, Houston, TX 77010, United States.</span>
                  <a href="tel:+17135550129">+1 713-555-0129</a>
                </div>
                <div className="contact-detail">
                  <span className="contact-label">SRI LANKA — ENTERVIXA (PVT) LTD</span>
                  <span>No. 73, 2nd Floor, Bazar Street, Akkaraipattu, Sri Lanka.</span>
                  <a href="tel:+94672275831">+94 67 227 5831</a>
                </div>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main section-wrap">
          <div className="footer-brand">
            <Brand light />
            <p>Entervixa One helps businesses organise their work, improve teamwork, and manage daily activities more easily in one place.</p>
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
