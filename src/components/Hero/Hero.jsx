import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  PiArrowRight,
  PiMagnifyingGlass,
  PiMapPin,
  PiStarFill,
} from "react-icons/pi";
import Cities from "../../Data/Cities";
import CountUp from "../CountUp/CountUp";
import { hero as heroImage, prop1 } from "../../assets/images";

const PURPOSES = [
  { value: "", label: "All" },
  { value: "Sale", label: "Buy" },
  { value: "Rent", label: "Rent" },
];

const POPULAR_CITIES = ["Mumbai", "Delhi", "Bengaluru", "Pune"];

const PLACEHOLDERS = [
  "Search in Mumbai",
  "Search in Delhi",
  "Search in Bengaluru",
  "Search in Pune",
  "Search by city or locality",
];

function Hero() {
  const [query, setQuery] = useState("");
  const [purpose, setPurpose] = useState("");
  const [open, setOpen] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const id = window.setInterval(() => {
      setPlaceholderIndex((index) => (index + 1) % PLACEHOLDERS.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, []);

  const suggestions = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return [];
    return Cities.filter((city) => city.toLowerCase().includes(value)).slice(0, 6);
  }, [query]);

  const goToSearch = (city, selectedPurpose) => {
    const params = new URLSearchParams();
    if (city && city.trim()) params.set("city", city.trim());
    if (selectedPurpose) params.set("type", selectedPurpose);
    const search = params.toString();
    navigate(`/search${search ? `?${search}` : ""}`);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    goToSearch(query, purpose);
  };

  const selectCity = (city) => {
    setQuery(city);
    setOpen(false);
    goToSearch(city, purpose);
  };

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <img src={heroImage} alt="" fetchPriority="high" />
      </div>
      <div className="hero-shade" aria-hidden="true" />

      <div className="hero-content container">
        <div className="hero-copy">
          <span className="hero-badge">
            <span className="hero-badge__dot" aria-hidden="true" />
            Curated homes across India
          </span>

          <h1 id="hero-title" className="hero-title">
            Find a place
            <br />
            <span>to belong.</span>
          </h1>

          <p className="hero-lead">
            Thoughtfully selected homes, honest details and a calmer journey
            from first search to front door — for buying and renting alike.
          </p>

          <div className="hero-search-wrap">
            <form className="hero-search" role="search" onSubmit={handleSubmit}>
              <div className="hero-segment" role="group" aria-label="I am looking to">
                {PURPOSES.map((option) => (
                  <button
                    key={option.label}
                    type="button"
                    className={purpose === option.value ? "is-active" : ""}
                    aria-pressed={purpose === option.value}
                    onClick={() => setPurpose(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <div className="hero-field">
                <PiMagnifyingGlass aria-hidden="true" />
                <input
                  type="text"
                  aria-label="Search by city or neighbourhood"
                  placeholder={PLACEHOLDERS[placeholderIndex]}
                  autoComplete="off"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setOpen(true);
                  }}
                  onFocus={() => setOpen(true)}
                  onBlur={() => setOpen(false)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") setOpen(false);
                  }}
                />

                {open && suggestions.length > 0 && (
                  <ul className="hero-suggestions" role="listbox" aria-label="City suggestions">
                    {suggestions.map((city) => (
                      <li key={city}>
                        <button
                          type="button"
                          role="option"
                          aria-selected="false"
                          onMouseDown={(event) => event.preventDefault()}
                          onClick={() => selectCity(city)}
                        >
                          <PiMapPin aria-hidden="true" />
                          {city}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <button type="submit" className="hero-submit">
                Explore <PiArrowRight aria-hidden="true" />
              </button>
            </form>

            <div className="hero-popular">
              <span>Popular:</span>
              {POPULAR_CITIES.map((city) => (
                <button key={city} type="button" onClick={() => selectCity(city)}>
                  {city}
                </button>
              ))}
            </div>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <strong>
                <CountUp value="600+" />
              </strong>
              <span>Curated listings</span>
            </div>
            <div className="hero-stat">
              <strong>
                <CountUp value="40+" />
              </strong>
              <span>Cities covered</span>
            </div>
            <div className="hero-stat">
              <strong>
                <CountUp value="4.9/5" />
              </strong>
              <span>Buyer rating</span>
            </div>
          </div>
        </div>

        <Link to="/propertyDetails/1" className="hero-card" aria-label="View featured property: The Lucent Pool Villa">
          <span className="hero-card__img">
            <img src={prop1} alt="The Lucent Pool Villa" loading="lazy" />
          </span>
          <span className="hero-card__body">
            <span className="hero-card__label">
              <PiStarFill aria-hidden="true" /> Featured this week
            </span>
            <strong>The Lucent Pool Villa</strong>
            <span className="hero-card__meta">
              <PiMapPin aria-hidden="true" /> Gurugram · ₹2.85 Cr
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
}

export default Hero;
