import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  PiArrowRight,
  PiCalendarCheck,
  PiCompass,
  PiHandshake,
  PiQuotes,
  PiSealCheck,
  PiStarFill,
  PiUserPlus,
} from "react-icons/pi";
import Hero from "../../components/Hero/Hero";
import PropertyCard from "../../components/PropertyCard/PropertyCard";
import Categories from "../../components/Categories/Categories";
import CountUp from "../../components/CountUp/CountUp";
import categories from "../../Data/categories";
import sampleProperties from "../../Data/properties";
import { getAllProperties } from "../../services/propertyService";
import { about, interior4, prop4 } from "../../assets/images";
import useReveal from "../../hooks/useReveal";

const FEATURES = [
  {
    icon: PiSealCheck,
    title: "Verified listings",
    text: "Every home is checked for clear titles, honest photos and accurate pricing before it goes live.",
  },
  {
    icon: PiCompass,
    title: "Local expertise",
    text: "Neighbourhood notes from people who actually live there — schools, commutes, cafes and calm.",
  },
  {
    icon: PiHandshake,
    title: "Transparent pricing",
    text: "What you see is what you pay. No hidden fees, no last-minute surprises at the table.",
  },
  {
    icon: PiCalendarCheck,
    title: "Guided visits",
    text: "Book visits at your pace with an advisor who knows the property inside out.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "We shortlisted three homes in a weekend and closed on our villa within a month. Every detail in the listing was accurate — that rarely happens.",
    name: "Ananya Sharma",
    role: "Homeowner, Bengaluru",
  },
  {
    quote:
      "EmptySpace made a stressful relocation feel simple. Our advisor flagged things we would never have noticed on our own.",
    name: "Rohan & Meera Kapoor",
    role: "Buyers, Gurugram",
  },
  {
    quote:
      "Clear pricing, quick visits and zero pressure. I rented my Mumbai flat from across the country without a single worry.",
    name: "Vikram Iyer",
    role: "Tenant, Mumbai",
  },
];

function getInitials(name) {
  return String(name)
    .replace(/&/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function Home() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadProperties = async () => {
      try {
        const data = await getAllProperties();
        if (!active) return;
        const hasApiData = Array.isArray(data) && data.length > 0;
        const list = hasApiData
          ? data.slice(0, 6)
          : sampleProperties.filter((item) => item.featured).slice(0, 6);
        setProperties(list);
      } catch (error) {
        console.warn(
          "Property API unavailable — showing local listings instead.",
          error?.message || error
        );
        if (active) {
          setProperties(sampleProperties.filter((item) => item.featured).slice(0, 6));
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProperties();
    return () => {
      active = false;
    };
  }, []);

  useReveal(`home-${loading}-${properties.map((item) => item._id || item.id).join(",")}`);

  return (
    <main className="home-page">
      <Hero />

      {/* ============ Featured Properties ============ */}
      <section className="section featured-section" aria-labelledby="featured-heading">
        <div className="container">
          <div className="section-head" data-reveal>
            <div className="section-head__copy">
              <span className="eyebrow">Featured properties</span>
              <h2 id="featured-heading">
                Homes chosen with care, ready for your next chapter
              </h2>
              <p>
                From poolside villas to city lofts, every listing is checked for
                honest details, clear pricing and move-in readiness.
              </p>
            </div>
            <Link to="/search" className="link-arrow">
              Explore all listings <PiArrowRight aria-hidden="true" />
            </Link>
          </div>

          {loading ? (
            <div className="property-grid" aria-hidden="true">
              {Array.from({ length: 6 }).map((_, index) => (
                <div className="skeleton-card" key={index}>
                  <div className="skeleton-card__media" />
                  <div className="skeleton-card__body">
                    <span className="skeleton-line skeleton-line--lg" />
                    <span className="skeleton-line skeleton-line--sm" />
                    <span className="skeleton-line" />
                    <span className="skeleton-line skeleton-line--sm" />
                  </div>
                </div>
              ))}
            </div>
          ) : properties.length > 0 ? (
            <div className="property-grid">
              {properties.map((item, index) => (
                <PropertyCard
                  key={item._id || item.id}
                  id={item._id || item.id}
                  propertyName={item.title || item.name}
                  price={item.price}
                  purpose={item.type}
                  propertyType={item.propertyType}
                  furnished={item.furnished}
                  location={item.city || item.location}
                  srcs={item.images?.[0] || item.image}
                  bedrooms={item.bedrooms ?? item.bhk}
                  bathrooms={item.bathrooms ?? item.bathroom}
                  area={item.area}
                  delay={(index % 3) * 90}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No featured properties yet</h2>
              <p>Check back soon as new homes are added.</p>
              <Link to="/search" className="btn btn--primary">
                Browse all properties <PiArrowRight aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ============ Categories ============ */}
      <section
        className="section section--soft category-section"
        aria-labelledby="category-heading"
      >
        <div className="container">
          <div className="section-head" data-reveal>
            <div className="section-head__copy">
              <span className="eyebrow">Property types</span>
              <h2 id="category-heading">Browse by category</h2>
              <p>
                Choose the kind of space that fits your lifestyle and investment
                goals — from city apartments to land with a view.
              </p>
            </div>
            <Link to="/search" className="link-arrow">
              View all homes <PiArrowRight aria-hidden="true" />
            </Link>
          </div>

          <div className="categories-grid">
            {categories.map((item, index) => (
              <Categories
                key={item.id}
                icon={item.icon}
                category={item.category}
                details={item.details}
                image={item.image}
                count={item.count}
                slug={item.slug}
                delay={index * 90}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============ Why EmptySpace ============ */}
      <section className="section why-section" aria-labelledby="why-heading">
        <div className="container why-layout">
          <div className="why-media" data-reveal="left">
            <div className="why-media__main">
              <img
                src={about}
                alt="Sunlit living room with designer furniture in an EmptySpace home"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="why-media__sub">
              <img
                src={interior4}
                alt="Open-plan living and dining space with warm wood finishes"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="why-badge">
              <strong>
                <CountUp value="12+" />
              </strong>
              <span>Years guiding home journeys</span>
            </div>
          </div>

          <div className="why-copy" data-reveal="right" style={{ "--reveal-delay": "100ms" }}>
            <span className="eyebrow">Why EmptySpace</span>
            <h2 id="why-heading">A calmer, clearer way to find your place</h2>
            <p className="why-lead">
              Property should feel exciting — not exhausting. We pair curated
              listings with straight answers and people who know the
              neighbourhood, so every decision feels like yours.
            </p>

            <ul className="why-features">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <li key={feature.title}>
                    <span className="why-feature__icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <div>
                      <h3>{feature.title}</h3>
                      <p>{feature.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <Link to="/search" className="btn btn--primary">
              Start your search <PiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ Testimonials ============ */}
      <section
        className="section section--soft testimonials-section"
        aria-labelledby="testimonials-heading"
      >
        <div className="container">
          <div className="section-head section-head--center" data-reveal>
            <div className="section-head__copy">
              <span className="eyebrow eyebrow--center">Client stories</span>
              <h2 id="testimonials-heading">Loved by movers and first-time buyers</h2>
              <p>
                Real words from people who found their address with EmptySpace.
              </p>
            </div>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((item, index) => (
              <figure
                className="testimonial-card"
                key={item.name}
                data-reveal
                style={{ "--reveal-delay": `${index * 100}ms` }}
              >
                <PiQuotes className="testimonial-card__quote" aria-hidden="true" />
                <div className="testimonial-card__stars" aria-label="Rated 5 out of 5">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <PiStarFill key={starIndex} aria-hidden="true" />
                  ))}
                </div>
                <blockquote>{item.quote}</blockquote>
                <figcaption>
                  <span className="testimonial-avatar" aria-hidden="true">
                    {getInitials(item.name)}
                  </span>
                  <span>
                    <strong>{item.name}</strong>
                    <small>{item.role}</small>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA Band ============ */}
      <section className="cta-section" aria-labelledby="cta-heading">
        <div className="container">
          <div className="cta-band" data-reveal="zoom">
            <img
              className="cta-band__img"
              src={prop4}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
            <span className="cta-band__shade" aria-hidden="true" />
            <div className="cta-band__content">
              <span className="eyebrow eyebrow--light">Ready when you are</span>
              <h2 id="cta-heading">Your next address is closer than you think.</h2>
              <p>
                Browse handpicked homes or create a free account to shortlist
                favourites and hear about new listings first.
              </p>
              <div className="cta-band__actions">
                <Link to="/search" className="btn btn--accent">
                  Browse properties <PiArrowRight aria-hidden="true" />
                </Link>
                <Link to="/signup" className="btn btn--outline-light">
                  Create free account <PiUserPlus aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
