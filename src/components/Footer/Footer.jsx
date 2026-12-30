import { useState } from "react";
import { Link } from "react-router-dom";
import {
  PiArrowRight,
  PiCheckCircle,
  PiEnvelopeSimple,
  PiFacebookLogo,
  PiInstagramLogo,
  PiLinkedinLogo,
  PiMapPin,
  PiPhone,
  PiXLogo,
} from "react-icons/pi";

const EXPLORE_LINKS = [
  { to: "/", label: "Home" },
  { to: "/buy", label: "Buy a home" },
  { to: "/rent", label: "Rent a home" },
  { to: "/search", label: "All properties" },
];

const CITY_LINKS = ["Mumbai", "Delhi", "Bengaluru", "Pune", "Hyderabad", "Gurugram"];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com", icon: PiInstagramLogo },
  { label: "Facebook", href: "https://www.facebook.com", icon: PiFacebookLogo },
  { label: "X", href: "https://x.com", icon: PiXLogo },
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: PiLinkedinLogo },
];

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const year = new Date().getFullYear();

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="footer">
      <div className="footer-glow" aria-hidden="true" />
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand" data-reveal>
            <Link to="/" className="brand" aria-label="EmptySpace — home">
              <span className="brand-mark" aria-hidden="true">
                E
              </span>
              <span className="brand-wordmark">
                Empty<span>Space</span>
              </span>
            </Link>
            <p>
              Find your place with confidence. EmptySpace brings thoughtfully
              selected homes, clear pricing and honest guidance to one calm
              destination.
            </p>
            <div className="footer-socials">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`EmptySpace on ${social.label}`}
                  >
                    <Icon aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <nav
            className="footer-col"
            aria-label="Explore"
            data-reveal
            style={{ "--reveal-delay": "80ms" }}
          >
            <h3>Explore</h3>
            {EXPLORE_LINKS.map((link) => (
              <Link key={link.to} to={link.to} className="footer-link">
                {link.label}
              </Link>
            ))}
          </nav>

          <nav
            className="footer-col"
            aria-label="Popular cities"
            data-reveal
            style={{ "--reveal-delay": "160ms" }}
          >
            <h3>Top cities</h3>
            {CITY_LINKS.map((city) => (
              <Link
                key={city}
                to={`/search?city=${encodeURIComponent(city)}`}
                className="footer-link"
              >
                {city}
              </Link>
            ))}
          </nav>

          <div
            className="footer-col footer-contact"
            data-reveal
            style={{ "--reveal-delay": "240ms" }}
          >
            <h3>Stay in the loop</h3>
            <form className="footer-news" onSubmit={handleSubscribe}>
              <label className="sr-only" htmlFor="footer-email">
                Email address
              </label>
              <div className="footer-news__field">
                <input
                  id="footer-email"
                  type="email"
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
                <button type="submit" aria-label="Subscribe for new listings">
                  <PiArrowRight aria-hidden="true" />
                </button>
              </div>
              {subscribed ? (
                <p className="footer-news__note is-success" role="status">
                  <PiCheckCircle aria-hidden="true" /> You&apos;re on the list — new
                  listings are on their way.
                </p>
              ) : (
                <p className="footer-news__note">
                  Fresh listings and market notes, once a month. No spam.
                </p>
              )}
            </form>

            <ul className="footer-contact__list">
              <li>
                <PiEnvelopeSimple aria-hidden="true" />
                <a href="mailto:support@emptyspace.com">support@emptyspace.com</a>
              </li>
              <li>
                <PiPhone aria-hidden="true" />
                <a href="tel:+919876543210">+91 98765 43210</a>
              </li>
              <li>
                <PiMapPin aria-hidden="true" />
                <span>New Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} <span>EmptySpace</span>. All rights reserved.
          </p>
          <p>Thoughtfully built for calmer home journeys.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
