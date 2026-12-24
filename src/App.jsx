
import { useState } from "react";
import "./App.css";

const WHATSAPP = "https://wa.me/14424817939?text=Hello%20HelpCircle!%20I%27d%20like%20to%20get%20started.";

const faqs = [
  {
    q: "What is HelpCircle?",
    a: "HelpCircle is a WhatsApp-first community where people can request assistance and offer help to others."
  },
  {
    q: "How do I request help?",
    a: "Start a conversation with HelpCircle on WhatsApp and choose Request Help from the menu."
  },
  {
    q: "Can I offer help?",
    a: "Yes. Choose Offer Help from the WhatsApp menu and follow the prompts to tell us how you can assist."
  },
  {
    q: "What is Personal Circle?",
    a: "Personal Circle lets you share a request within your own circle. It is free."
  },
  {
    q: "What is Community Reach?",
    a: "Community Reach is designed to extend a request to a wider community across a selected Nigerian state. The planned charge is ₦2,000 per request. Availability and payment confirmation will be communicated through the bot."
  },
  {
    q: "Does HelpCircle reveal my phone number?",
    a: "Your private contact details should not be displayed upfront in a help request or offer. Follow the bot's instructions and use its safety features."
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site">
      <div className="announcement">
        A community built on helping one another.
        <a href={WHATSAPP} target="_blank" rel="noreferrer">
          Get started →
        </a>
      </div>

      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-icon">H</span>
          <span>Help<span>Circle</span></span>
        </a>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#how" onClick={closeMenu}>How it works</a>
          <a href="#reach" onClick={closeMenu}>Our community</a>
          <a href="#faq" onClick={closeMenu}>FAQs</a>
          <a className="nav-cta" href={WHATSAPP} target="_blank" rel="noreferrer">
            Open WhatsApp ↗
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="live-dot"></span>
              PEOPLE HELPING PEOPLE
            </div>

            <h1>
              A little help.
              <br />
              <span>A bigger</span>
              <br />
              difference.
            </h1>

            <p className="hero-description">
              Everyone needs a hand sometimes. HelpCircle connects people
              who need help with people who are willing to offer it.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary" href={WHATSAPP}
                target="_blank" rel="noreferrer">
                Get started on WhatsApp <span>↗</span>
              </a>
              <a className="btn btn-outline" href="#how">
                Discover how it works ↓
              </a>
            </div>

            <div className="hero-note">
              <span className="green-check">✓</span>
              Ask. Offer. Get Help.
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-photo">
              <img
                src="https://images.unsplash.com/photo-1757227461634-b80f8e62ff0d?auto=format&fit=crop&w=1400&q=85"
                alt="An older man sharing a warm intergenerational moment with a child"
              />
            </div>
            <div className="floating-card floating-top">
              <span className="float-icon sky-bg">♥</span>
              <span><strong>Give a hand</strong><small>Make someone's day</small></span>
            </div>
            <div className="floating-card floating-bottom">
              <span className="float-icon green-bg">↗</span>
              <span><strong>Get support</strong><small>You're not alone</small></span>
            </div>
            <div className="hero-decoration"></div>
          </div>
        </section>

        <section className="trust-strip">
          <div><strong>01</strong><span>Ask for help</span></div>
          <div><strong>02</strong><span>Offer support</span></div>
          <div><strong>03</strong><span>Build community</span></div>
        </section>

        <section className="intro section" id="about">
          <div className="section-heading">
            <span className="eyebrow">WHY HELPCIRCLE?</span>
            <h2>Helping should be <span>simple.</span></h2>
            <p>
              Sometimes what someone needs is exactly what another person
              can offer. HelpCircle makes it easier to bring those people together.
            </p>
          </div>

          <div className="intro-grid">
            <article className="intro-card">
              <div className="card-number">01 / REQUEST</div>
              <div className="card-icon sky-bg">✳</div>
              <h3>When you need a hand</h3>
              <p>
                Share what you need and let your chosen help circle
                know how someone can support you.
              </p>
              <a href={WHATSAPP} target="_blank" rel="noreferrer">
                Request help ↗
              </a>
            </article>

            <article className="intro-card featured-card">
              <div className="card-number">02 / OFFER</div>
              <div className="card-icon green-bg">♡</div>
              <h3>When you can help</h3>
              <p>
                Your skills, resources, time or knowledge could
                make a meaningful difference to someone.
              </p>
              <a href={WHATSAPP} target="_blank" rel="noreferrer">
                Offer help ↗
              </a>
            </article>
          </div>
        </section>

        <section className="photo-section">
          <div className="photo-section-image">
            <img
              src="https://images.unsplash.com/photo-1632215863153-0dae7657d0a9?auto=format&fit=crop&w=1400&q=85"
              alt="Young people gathered for a community education and support activity"
              loading="lazy"
            />
          </div>
          <div className="photo-section-text">
            <span className="eyebrow light-eyebrow">THE POWER OF COMMUNITY</span>
            <h2>Small acts.<br />Real impact.</h2>
            <p>
              A helping hand does not have to be complicated.
              Sometimes it starts with simply asking. Sometimes
              it starts with saying, "I can help."
            </p>
            <a className="text-link" href={WHATSAPP}
              target="_blank" rel="noreferrer">
              Be part of the circle ↗
            </a>
          </div>
        </section>

        <section className="how section" id="how">
          <div className="section-heading">
            <span className="eyebrow">GETTING STARTED</span>
            <h2>Three steps.<br /><span>One stronger community.</span></h2>
            <p>Everything starts with a WhatsApp conversation.</p>
          </div>

          <div className="steps-grid">
            <article className="step">
              <span className="step-number">01</span>
              <div className="step-icon">💬</div>
              <h3>Start a conversation</h3>
              <p>Open HelpCircle on WhatsApp and explore the menu.</p>
            </article>
            <article className="step">
              <span className="step-number">02</span>
              <div className="step-icon">🤝</div>
              <h3>Ask or offer</h3>
              <p>Tell us what you need or how you would like to help.</p>
            </article>
            <article className="step">
              <span className="step-number">03</span>
              <div className="step-icon">🌱</div>
              <h3>Make a difference</h3>
              <p>Follow the available steps to connect through HelpCircle.</p>
            </article>
          </div>

          <div className="center-action">
            <a className="btn btn-primary" href={WHATSAPP}
              target="_blank" rel="noreferrer">
              Start with WhatsApp ↗
            </a>
          </div>
        </section>

        <section className="reach-section" id="reach">
          <div className="reach-heading">
            <span className="eyebrow light-eyebrow">FIND YOUR CIRCLE</span>
            <h2>Help can start<br />close to home.</h2>
            <p>
              Choose the sharing option that suits your request.
            </p>
          </div>

          <div className="reach-cards">
            <article className="reach-card">
              <span className="reach-label">PERSONAL CIRCLE</span>
              <div className="reach-price">Free</div>
              <h3>Start with your circle.</h3>
              <p>
                Share your request with your personal circle.
              </p>
              <a href={WHATSAPP} target="_blank" rel="noreferrer">
                Explore on WhatsApp ↗
              </a>
            </article>

            <article className="reach-card reach-highlight">
              <span className="reach-label">COMMUNITY REACH</span>
              <div className="reach-price">₦2,000 <small>/ request</small></div>
              <h3>Reach a wider community.</h3>
              <p>
                Designed for sharing a request across your selected
                Nigerian state. Payment and distribution availability
                must be confirmed through HelpCircle.
              </p>
              <a href={WHATSAPP} target="_blank" rel="noreferrer">
                Learn more on WhatsApp ↗
              </a>
            </article>
          </div>
        </section>

        <section className="safety section">
          <div className="safety-icon">✓</div>
          <div>
            <span className="eyebrow">A COMMUNITY WITH CARE</span>
            <h2>Helping works best with respect.</h2>
            <p>
              Treat others respectfully. Protect private information.
              HelpCircle includes reporting and blocking features to
              support safer interactions.
            </p>
          </div>
        </section>

        <section className="faq section" id="faq">
          <div className="faq-heading">
            <span className="eyebrow">GOT QUESTIONS?</span>
            <h2>Good questions.<br /><span>Clear answers.</span></h2>
            <p>Here are a few things you might want to know.</p>
            <a className="text-link" href={WHATSAPP}
              target="_blank" rel="noreferrer">
              Ask us on WhatsApp ↗
            </a>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <article className={`faq-item ${activeFaq === index ? "active" : ""}`}
                key={faq.q}>
                <button
                  className="faq-question"
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  aria-expanded={activeFaq === index}
                >
                  {faq.q}
                  <span>{activeFaq === index ? "−" : "+"}</span>
                </button>
                {activeFaq === index && (
                  <p className="faq-answer">{faq.a}</p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="final-cta">
          <span className="eyebrow light-eyebrow">YOUR CIRCLE STARTS HERE</span>
          <h2>Someone out there<br />could use a hand.</h2>
          <p>And someone else might be ready to offer one.</p>
          <a className="btn btn-white" href={WHATSAPP}
            target="_blank" rel="noreferrer">
            Open HelpCircle on WhatsApp ↗
          </a>
          <div className="cta-decoration">H</div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-icon">H</span>
          <span>Help<span>Circle</span></span>
        </a>
        <p>Ask. Offer. Get Help.</p>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#how">How it works</a>
          <a href="#faq">FAQs</a>
          <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp ↗</a>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} HelpCircle. Built around helping people.
        </div>
      </footer>

      <a className="whatsapp-float" href={WHATSAPP}
        target="_blank" rel="noreferrer" aria-label="Chat with HelpCircle on WhatsApp">
        <span>✆</span>
      </a>
    </div>
  );
}

export default App;

