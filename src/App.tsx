
import { useState } from "react";
import {
  ArrowRight,
  Heart,
  HandHeart,
  ShieldCheck,
  Users,
  Building2,
  Gift,
  Package,
  MapPin,
  CheckCircle2,
  Menu,
  X,
  Snowflake,
  Truck,
  Shirt,
  HeartHandshake,
  Sparkles,
  LockKeyhole,
  
} from "lucide-react";
import "./App.css";

type FormType = "donor" | "ngo" | "volunteer" | null;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeForm, setActiveForm] = useState<FormType>(null);
  const [submitted, setSubmitted] = useState(false);

  const openForm = (type: FormType) => {
    setSubmitted(false);
    setActiveForm(type);
    setMenuOpen(false);
  };

  const closeForm = () => {
    setActiveForm(null);
    setSubmitted(false);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="app">
      {/* NAVIGATION */}
      <header className="navbar">
        <a className="brand" href="#home" aria-label="Sahaara home">
          <span className="brand-icon">
            <HandHeart size={25} />
          </span>
          <span>
            <strong>SAHAARA</strong>
            <small>Every helping hand brings warmth</small>
          </span>
        </a>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#donate" onClick={() => setMenuOpen(false)}>Donate</a>
          <a href="#ngos" onClick={() => setMenuOpen(false)}>NGOs & Shelters</a>
          <a href="#impact" onClick={() => setMenuOpen(false)}>Our mission</a>
          <button className="nav-login" onClick={() => openForm("donor")}>
            Get involved <ArrowRight size={16} />
          </button>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <Snowflake size={15} />
              A WARMER WINTER STARTS WITH YOU
            </div>

            <h1>
              Share warmth.
              <br />
              <span>Spread hope.</span>
            </h1>

            <p className="hero-description">
              Every winter, someone needs a blanket, a warm jacket, or a
              helping hand. Sahaara connects donors, verified NGOs and
              volunteers so that winter relief reaches the people who need it
              most.
            </p>

            <div className="hero-actions">
              <button
                className="primary-button"
                onClick={() => openForm("donor")}
              >
                <Heart size={18} /> Donate warmth
              </button>
              <a className="secondary-button" href="#ngos">
                Join as an NGO <ArrowRight size={17} />
              </a>
            </div>

            <div className="hero-trust">
              <ShieldCheck size={18} />
              Verified NGOs and volunteers. Needs first. People always.
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image">
              <div className="image-overlay">
                <span className="image-tag">
                  <Heart size={13} /> A little warmth goes a long way
                </span>
                <h3>One blanket can make a winter feel warmer.</h3>
              </div>
            </div>

            <div className="floating-note">
              <span className="note-icon"><HandHeart size={23} /></span>
              <span>
                <strong>Give with kindness</strong>
                <small>Help warmth reach further</small>
              </span>
            </div>
          </div>
        </section>

        {/* MISSION STRIP */}
        <section className="mission-strip">
          <div className="mission-icon"><HeartHandshake size={23} /></div>
          <p>
            <strong>Our promise:</strong> People should never miss out on
            winter relief because they do not own a smartphone or have internet
            access. Approved NGOs and volunteers can register people who need
            help on their behalf.
          </p>
        </section>

        {/* DONOR SECTION */}
        <section className="section donor-section" id="donate">
          <div className="section-heading">
            <span className="section-label">MAKE A DIFFERENCE</span>
            <h2>Your kindness can bring warmth.</h2>
            <p>
              Choose what you would like to contribute. Every donation can
              become a little more comfort for someone facing the cold.
            </p>
          </div>

          <div className="donation-grid">
            <article className="donation-card">
              <div className="donation-image blanket-image">
                <span className="image-category">WINTER ESSENTIAL</span>
              </div>
              <div className="donation-card-content">
                <div className="donation-icon"><Package size={21} /></div>
                <h3>Warm blankets</h3>
                <p>Help provide warmth and comfort during cold winter nights.</p>
                <button onClick={() => openForm("donor")} className="text-link">
                  Donate blankets <ArrowRight size={16} />
                </button>
              </div>
            </article>

            <article className="donation-card">
              <div className="donation-image jacket-image">
                <span className="image-category">WINTER ESSENTIAL</span>
              </div>
              <div className="donation-card-content">
                <div className="donation-icon"><Shirt size={21} /></div>
                <h3>Warm jackets</h3>
                <p>Contribute jackets and warm clothing for people in need.</p>
                <button onClick={() => openForm("donor")} className="text-link">
                  Donate jackets <ArrowRight size={16} />
                </button>
              </div>
            </article>

            <article className="donation-card">
              <div className="donation-image kit-image">
                <span className="image-category">WINTER ESSENTIAL</span>
              </div>
              <div className="donation-card-content">
                <div className="donation-icon"><Gift size={21} /></div>
                <h3>Winter care kits</h3>
                <p>Support people with useful winter essentials and clothing.</p>
                <button onClick={() => openForm("donor")} className="text-link">
                  Contribute a kit <ArrowRight size={16} />
                </button>
              </div>
            </article>
          </div>

          <div className="donor-callout">
            <div>
              <span className="section-label">HAVE ITEMS TO SHARE?</span>
              <h3>Donate items, not just money.</h3>
              <p>
                List the blankets, jackets or winter essentials you can
                contribute. Sahaara helps connect available donations with
                verified needs.
              </p>
            </div>
            <button className="primary-button" onClick={() => openForm("donor")}>
              List a donation <ArrowRight size={17} />
            </button>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section how-section" id="how-it-works">
          <div className="section-heading">
            <span className="section-label">SIMPLE. TRANSPARENT. HUMAN.</span>
            <h2>How Sahaara works</h2>
            <p>
              A simple journey from a helping hand to someone who needs it.
            </p>
          </div>

          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">01</span>
              <div className="step-icon"><Gift size={23} /></div>
              <h3>Donors contribute</h3>
              <p>People list blankets, jackets and other winter essentials.</p>
            </article>

            <article className="step-card">
              <span className="step-number">02</span>
              <div className="step-icon"><Building2 size={23} /></div>
              <h3>Needs are registered</h3>
              <p>Verified NGOs and volunteers register people and their needs.</p>
            </article>

            <article className="step-card">
              <span className="step-number">03</span>
              <div className="step-icon"><Sparkles size={23} /></div>
              <h3>Needs are matched</h3>
              <p>Our Need-First Matching prioritizes urgent, unmet requirements.</p>
            </article>

            <article className="step-card">
              <span className="step-number">04</span>
              <div className="step-icon"><Truck size={23} /></div>
              <h3>Relief reaches people</h3>
              <p>Approved volunteers coordinate collection and delivery updates.</p>
            </article>
          </div>
        </section>

        {/* NEED-FIRST MATCHING */}
        <section className="matching-section">
          <div className="matching-content">
            <span className="section-label">OUR SIGNATURE FEATURE</span>
            <h2>Help those who need it most, first.</h2>
            <p>
              Sahaara does more than list donations. Its Need-First Matching
              approach compares available supplies with registered needs and
              gives priority to the most urgent shortages.
            </p>
            <ul className="matching-list">
              <li><CheckCircle2 size={18} /> Prioritizes unmet requirements.</li>
              <li><CheckCircle2 size={18} /> Considers urgency and available stock.</li>
              <li><CheckCircle2 size={18} /> Helps reduce duplicate claims.</li>
              <li><CheckCircle2 size={18} /> Keeps delivery progress visible.</li>
            </ul>
          </div>
          <div className="matching-visual">
            <div className="matching-card">
              <div className="matching-card-header">
                <span>Illustrative need priority</span>
                <Sparkles size={18} />
              </div>
              <div className="need-row urgent">
                <span className="need-dot" />
                <div className="need-info">
                  <strong>Community Shelter A</strong>
                  <small>High shortage · Urgent</small>
                </div>
                <span className="priority-label">Priority 1</span>
              </div>
              <div className="need-row">
                <span className="need-dot" />
                <div className="need-info">
                  <strong>Community Shelter B</strong>
                  <small>Moderate shortage</small>
                </div>
                <span className="priority-label normal">Priority 2</span>
              </div>
              <div className="need-row">
                <span className="need-dot" />
                <div className="need-info">
                  <strong>Community Shelter C</strong>
                  <small>Lower shortage</small>
                </div>
                <span className="priority-label normal">Priority 3</span>
              </div>
              <p className="matching-footnote">
                Example only — actual priority depends on verified requests,
                shortage and urgency.
              </p>
            </div>
          </div>
        </section>

        {/* NGO SECTION */}
        <section className="section ngo-section" id="ngos">
          <div className="ngo-intro">
            <div>
              <span className="section-label">FOR ORGANIZATIONS</span>
              <h2>NGOs and shelters are the bridge to those in need.</h2>
              <p>
                Sahaara welcomes genuine NGOs, shelters and community
                organizations working to support people during winter.
                Register your organization, get verified and help coordinate
                relief in your community.
              </p>
              <button className="primary-button" onClick={() => openForm("ngo")}>
                Register your NGO <ArrowRight size={17} />
              </button>
            </div>
            <div className="ngo-image" role="img" aria-label="Community volunteers supporting people" />
          </div>

          <div className="ngo-benefits">
            <article>
              <div className="benefit-icon"><ShieldCheck size={22} /></div>
              <h3>Admin verification</h3>
              <p>Organizations are reviewed before receiving operational access.</p>
            </article>
            <article>
              <div className="benefit-icon"><Users size={22} /></div>
              <h3>Register beneficiaries</h3>
              <p>Register people who may not have a phone or internet access.</p>
            </article>
            <article>
              <div className="benefit-icon"><Package size={22} /></div>
              <h3>Submit real needs</h3>
              <p>Request blankets and winter essentials based on actual needs.</p>
            </article>
            <article>
              <div className="benefit-icon"><MapPin size={22} /></div>
              <h3>Track relief progress</h3>
              <p>Follow matched donations and delivery status updates.</p>
            </article>
          </div>

          <div className="verification-note">
            <LockKeyhole size={20} />
            <p>
              <strong>Trust comes first.</strong> NGO and volunteer accounts
              must be approved by the Sahaara admin before they can register
              beneficiaries, submit relief requests or claim donations.
            </p>
          </div>
        </section>

        {/* VOLUNTEERS */}
        <section className="volunteer-section">
          <div className="volunteer-inner">
            <div className="volunteer-icon"><HandHeart size={32} /></div>
            <div className="volunteer-copy">
              <span className="section-label">YOUR TIME CAN CHANGE A LIFE</span>
              <h2>Be the helping hand someone needs.</h2>
              <p>
                Join as a community volunteer. After verification, you can
                help register people without smartphones, coordinate donation
                collection and support relief delivery.
              </p>
            </div>
            <button
              className="light-button"
              onClick={() => openForm("volunteer")}
            >
              Become a volunteer <ArrowRight size={17} />
            </button>
          </div>
        </section>

        {/* MESSAGE TO SOCIETY */}
        <section className="society-section" id="impact">
          <div className="society-content">
            <span className="society-heart"><Heart size={23} fill="currentColor" /></span>
            <span className="society-label">A MESSAGE TO OUR SOCIETY</span>
            <h2>
              Warmth is a right,
              <br />
              <span>not a privilege.</span>
            </h2>
            <p>
              Somewhere tonight, a person may be facing the cold without a
              blanket. A child may need a warm jacket. An elderly person may
              need someone to care.
            </p>
            <p>
              We believe kindness should reach everyone — including those
              without smartphones, internet access or the ability to ask for
              help themselves.
            </p>
            <h3>
              Be the reason someone feels warm tonight.
            </h3>
            <button className="society-button" onClick={() => openForm("donor")}>
              Make a difference <Heart size={17} />
            </button>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <a className="brand footer-brand" href="#home">
            <span className="brand-icon"><HandHeart size={25} /></span>
            <span>
              <strong>SAHAARA</strong>
              <small>Every helping hand brings warmth</small>
            </span>
          </a>
          <p>Connecting kindness with the people who need it most.</p>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sahaara. Built with compassion.</span>
          <span>Share warmth. Spread hope. ❤️</span>
        </div>
      </footer>

      {/* REGISTRATION MODAL */}
      {activeForm && (
        <div className="modal-backdrop" onClick={closeForm}>
          <div
            className="registration-modal"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <button
              className="modal-close"
              onClick={closeForm}
              aria-label="Close form"
            >
              <X size={21} />
            </button>

            {!submitted ? (
              <>
                <div className="modal-icon">
                  {activeForm === "donor" && <Gift size={25} />}
                  {activeForm === "ngo" && <Building2 size={25} />}
                  {activeForm === "volunteer" && <HandHeart size={25} />}
                </div>
                <span className="section-label">JOIN SAHAARA</span>
                <h2 id="modal-title">
                  {activeForm === "donor" && "Share your warmth"}
                  {activeForm === "ngo" && "Register your organization"}
                  {activeForm === "volunteer" && "Become a volunteer"}
                </h2>
                <p className="modal-description">
                  {activeForm === "donor" &&
                    "Tell us about the winter essentials you would like to donate."}
                  {activeForm === "ngo" &&
                    "Submit your organization details for admin verification."}
                  {activeForm === "volunteer" &&
                    "Share your details to apply as a community volunteer."}
                </p>

                <form onSubmit={handleSubmit}>
                  <label>
                    {activeForm === "ngo" ? "Organization name" : "Full name"}
                    <input
                      required
                      placeholder={
                        activeForm === "ngo"
                          ? "Enter organization name"
                          : "Enter your full name"
                      }
                    />
                  </label>

                  {activeForm === "ngo" && (
                    <label>
                      Organization registration / ID details
                      <input required placeholder="Enter registration details" />
                    </label>
                  )}

                  <label>
                    Email address
                    <input type="email" required placeholder="you@example.com" />
                  </label>

                  <label>
                    Phone number
                    <input type="tel" required placeholder="Enter phone number" />
                  </label>

                  <label>
                    City / Location
                    <input required placeholder="Enter your city" />
                  </label>

                  {activeForm === "donor" && (
                    <>
                      <label>
                        Donation item
                        <select required defaultValue="">
                          <option value="" disabled>Select an item</option>
                          <option>Blankets</option>
                          <option>Jackets</option>
                          <option>Winter care kits</option>
                          <option>Other winter essentials</option>
                        </select>
                      </label>
                      <label>
                        Quantity
                        <input type="number" min="1" required placeholder="Enter quantity" />
                      </label>
                    </>
                  )}

                  {activeForm === "ngo" && (
                    <label>
                      Organization address
                      <textarea required placeholder="Enter your registered address" rows={3} />
                    </label>
                  )}

                  {activeForm === "volunteer" && (
                    <label>
                      Why would you like to volunteer?
                      <textarea required placeholder="Tell us briefly..." rows={3} />
                    </label>
                  )}

                  <button className="primary-button modal-submit" type="submit">
                    Submit application <ArrowRight size={17} />
                  </button>
                  <p className="form-disclaimer">
                    Demo form only. Your information is not sent to a server yet.
                  </p>
                </form>
              </>
            ) : (
              <div className="success-state">
                <div className="success-icon"><CheckCircle2 size={42} /></div>
                <h2>Thank you for stepping forward!</h2>
                <p>
                  Your demo submission has been received on this page.
                  In the full Sahaara platform, your details will be securely
                  submitted for the next step.
                </p>
                <button className="primary-button" onClick={closeForm}>
                  Close <CheckCircle2 size={17} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
