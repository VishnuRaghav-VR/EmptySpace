import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  PiArrowsOutSimple,
  PiArrowLeft,
  PiArrowRight,
  PiBarbell,
  PiBathtub,
  PiBed,
  PiBuildings,
  PiCar,
  PiCheckCircle,
  PiElevator,
  PiGarage,
  PiHeart,
  PiHeartFill,
  PiHouseLine,
  PiLightning,
  PiMapPin,
  PiPhone,
  PiSealCheck,
  PiSecurityCamera,
  PiShareNetwork,
  PiShieldCheck,
  PiSnowflake,
  PiSpinnerGap,
  PiSwimmingPool,
  PiTree,
} from "react-icons/pi";
import properties from "../../Data/properties";
import { getPropertyById } from "../../services/propertyService";
import {
  formatArea,
  formatCompactINR,
  formatINR,
} from "../../utils/format";
import { isWishlisted, toggleWishlist } from "../../utils/wishlist";
import { prop1 } from "../../assets/images";
import useReveal from "../../hooks/useReveal";

const AMENITY_ICONS = {
  "private pool": PiSwimmingPool,
  pool: PiSwimmingPool,
  parking: PiCar,
  lift: PiElevator,
  elevator: PiElevator,
  gym: PiBarbell,
  "power backup": PiLightning,
  security: PiShieldCheck,
  cctv: PiSecurityCamera,
  garden: PiTree,
  clubhouse: PiBuildings,
  "central ac": PiSnowflake,
  "gated layout": PiGarage,
  "street lighting": PiLightning,
};

function getAmenityIcon(name) {
  return AMENITY_ICONS[String(name).toLowerCase()] || PiCheckCircle;
}

function PropertyDetails() {
  const { id } = useParams();
  const localProperty = properties.find((item) => String(item.id) === String(id));

  const [remoteProperty, setRemoteProperty] = useState(null);
  const [status, setStatus] = useState(localProperty ? "ready" : "loading");
  const [saved, setSaved] = useState(() => isWishlisted(id));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSaved(isWishlisted(id));
    setCopied(false);
  }, [id]);

  useEffect(() => {
    let active = true;

    if (localProperty) {
      setStatus("ready");
      setRemoteProperty(null);
      return undefined;
    }

    setStatus("loading");

    getPropertyById(id)
      .then((data) => {
        if (!active) return;
        if (data && (data.name || data.title || data.price !== undefined)) {
          setRemoteProperty(data);
          setStatus("ready");
        } else {
          setStatus("error");
        }
      })
      .catch((error) => {
        console.warn("Unable to load property from the API.", error?.message || error);
        if (active) setStatus("error");
      });

    return () => {
      active = false;
    };
  }, [id, localProperty]);

  const property = localProperty || remoteProperty;
  const resolvedId = property?._id || property?.id || id;

  useReveal(`details-${id}-${status}`);

  if (status === "loading" && !property) {
    return (
      <main className="details-page">
        <div className="container state-block" role="status" aria-live="polite">
          <span className="state-block__icon state-block__icon--spin" aria-hidden="true">
            <PiSpinnerGap />
          </span>
          <h1>Loading property details</h1>
          <p>Just a moment while we fetch this listing for you.</p>
        </div>
      </main>
    );
  }

  if (!property) {
    return (
      <main className="details-page">
        <div className="container state-block">
          <span className="state-block__icon" aria-hidden="true">
            <PiHouseLine />
          </span>
          <h1>{status === "error" ? "Unable to load this property" : "Property not found"}</h1>
          <p>
            {status === "error"
              ? "Something went wrong while fetching this listing. Please try again in a moment."
              : "This listing may have been moved or is no longer available."}
          </p>
          <Link to="/search" className="btn btn--primary">
            <PiArrowLeft aria-hidden="true" /> Back to properties
          </Link>
        </div>
      </main>
    );
  }

  const propertyName = property.name || property.title || "Property";
  const purpose = property.type || "Sale";
  const isRent = String(purpose).toLowerCase() === "rent";
  const propertyType = property.propertyType || "";
  const price = Number(property.price) || 0;
  const bedrooms = Number(property.bedrooms ?? property.bhk ?? 0) || 0;
  const bathrooms = Number(property.bathrooms ?? property.bathroom ?? 0) || 0;
  const area = Number(property.area ?? property.carpetArea) || 0;
  const locationText =
    property.location ||
    [property.city, property.state].filter(Boolean).join(", ") ||
    "Location on request";
  const furnished = property.furnished || "—";
  const facing = property.facing || "—";
  const age = property.age || "—";
  const parking = property.parking || "Available";
  const reference = property.reference || `ES-${resolvedId}`;
  const overview =
    property.overview ||
    "This thoughtfully designed property pairs spacious, light-filled interiors with practical everyday comfort. Well connected to schools, workplaces and daily essentials, it is ready for its next chapter.";
  const amenities = Array.isArray(property.amenities) && property.amenities.length > 0
    ? property.amenities
    : ["Lift", "Gym", "Parking", "Power Backup"];

  const gallerySource =
    Array.isArray(property.gallery) && property.gallery.length > 0
      ? property.gallery
      : Array.isArray(property.images) && property.images.length > 0
        ? property.images
        : [property.image];
  const gallery = gallerySource
    .filter(Boolean)
    .filter((src, index, list) => list.indexOf(src) === index);

  const coverImage = gallery[0] || prop1;
  const hasMosaic = gallery.length >= 3;

  const facts = [
    { icon: PiBed, value: bedrooms > 0 ? bedrooms : "—", label: "Bedrooms" },
    { icon: PiBathtub, value: bathrooms > 0 ? bathrooms : "—", label: "Bathrooms" },
    { icon: PiArrowsOutSimple, value: area > 0 ? formatArea(area) : "—", label: "Built-up area" },
    { icon: PiCar, value: parking, label: "Parking" },
  ];

  const specs = [
    ["Reference", reference],
    ["Property type", propertyType || "—"],
    ["Listed for", isRent ? "Rent" : "Sale"],
    ["Furnishing", furnished],
    ["Facing", facing],
    ["Age", age],
    ["Parking", parking],
    ["Price per sq.ft", area > 0 && price > 0 ? formatINR(Math.round(price / area)) : "—"],
  ];

  const enquiryLink = `mailto:support@emptyspace.com?subject=${encodeURIComponent(
    `Property enquiry: ${propertyName} (${reference})`
  )}`;

  const handleImageError = (event) => {
    const image = event.currentTarget;
    if (image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = "true";
    image.src = prop1;
  };

  const handleSave = () => {
    setSaved(toggleWishlist(resolvedId));
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${propertyName} | EmptySpace`, url: shareUrl });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* sharing cancelled or clipboard unavailable */
    }
  };

  return (
    <main className="details-page">
      <div className="details-topbar">
        <div className="container details-topbar__inner">
          <Link to="/search" className="back-link">
            <PiArrowLeft aria-hidden="true" /> All properties
          </Link>
          <div className="details-topbar__actions">
            <button type="button" className="pill-btn" onClick={handleShare}>
              <PiShareNetwork aria-hidden="true" /> {copied ? "Link copied" : "Share"}
            </button>
            <button
              type="button"
              className={`pill-btn${saved ? " is-saved" : ""}`}
              aria-pressed={saved}
              onClick={handleSave}
            >
              {saved ? <PiHeartFill aria-hidden="true" /> : <PiHeart aria-hidden="true" />}
              {saved ? "Saved" : "Shortlist"}
            </button>
          </div>
        </div>
      </div>

      {/* ============ Gallery ============ */}
      <section className="container details-gallery" aria-label="Property photos">
        {hasMosaic ? (
          <div className="gallery-grid">
            <figure className="gallery-item gallery-item--main" data-reveal="zoom">
              <img
                src={coverImage}
                alt={`${propertyName} — main view`}
                onError={handleImageError}
              />
              <div className="gallery-tags">
                <span className="tag tag--teal">{isRent ? "For Rent" : "For Sale"}</span>
                {propertyType && <span className="tag tag--glass">{propertyType}</span>}
                {property.featured && <span className="tag tag--accent">Featured</span>}
              </div>
            </figure>
            {gallery.slice(1, 3).map((src, index) => (
              <figure
                className="gallery-item"
                key={src}
                data-reveal="zoom"
                style={{ "--reveal-delay": `${120 + index * 110}ms` }}
              >
                <img
                  src={src}
                  alt={`${propertyName} — view ${index + 2}`}
                  loading="lazy"
                  onError={handleImageError}
                />
              </figure>
            ))}
          </div>
        ) : (
          <div className="gallery-single" data-reveal="zoom">
            <img
              src={coverImage}
              alt={`${propertyName} — main view`}
              onError={handleImageError}
            />
            <div className="gallery-tags">
              <span className="tag tag--teal">{isRent ? "For Rent" : "For Sale"}</span>
              {propertyType && <span className="tag tag--glass">{propertyType}</span>}
              {property.featured && <span className="tag tag--accent">Featured</span>}
            </div>
          </div>
        )}
      </section>

      {/* ============ Content ============ */}
      <section className="container details-layout">
        <div className="details-main">
          <header className="details-header" data-reveal>
            <h1>{propertyName}</h1>
            <p className="details-location">
              <PiMapPin aria-hidden="true" />
              <span>{locationText}</span>
            </p>
            <p className="details-mobile-price">
              {formatCompactINR(price)}
              {isRent && <span> /month</span>}
            </p>
          </header>

          <ul className="facts-grid" data-reveal style={{ "--reveal-delay": "80ms" }}>
            {facts.map((fact) => {
              const Icon = fact.icon;
              return (
                <li className="fact" key={fact.label}>
                  <span className="fact__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <div>
                    <strong>{fact.value}</strong>
                    <span>{fact.label}</span>
                  </div>
                </li>
              );
            })}
          </ul>

          <section className="detail-panel" data-reveal style={{ "--reveal-delay": "60ms" }}>
            <h2>Overview</h2>
            <p>{overview}</p>
          </section>

          <section className="detail-panel" data-reveal style={{ "--reveal-delay": "110ms" }}>
            <h2>Property details</h2>
            <dl className="spec-list">
              {specs.map(([label, value]) => (
                <div className="spec-row" key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="detail-panel" data-reveal style={{ "--reveal-delay": "160ms" }}>
            <h2>Amenities</h2>
            <ul className="amenities-list">
              {amenities.map((item, index) => {
                const Icon = getAmenityIcon(item);
                return (
                  <li className="amenity" key={`${item}-${index}`}>
                    <Icon aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <aside className="details-aside">
          <div className="price-card" data-reveal style={{ "--reveal-delay": "120ms" }}>
            <span className="price-card__eyebrow">
              {isRent ? "Monthly rent" : "Asking price"}
            </span>
            <p className="price-card__value">
              {formatCompactINR(price)}
              {isRent && <span>/month</span>}
            </p>
            <p className="price-card__exact">
              {formatINR(price)}
              {isRent ? " per month" : ""}
            </p>
            <p className="price-card__location">
              <PiMapPin aria-hidden="true" />
              <span>{locationText}</span>
            </p>

            <div className="price-card__actions">
              <a className="btn btn--primary btn--block" href={enquiryLink}>
                Enquire now <PiArrowRight aria-hidden="true" />
              </a>
              <a className="btn btn--ghost btn--block" href="tel:+919876543210">
                <PiPhone aria-hidden="true" /> Talk to an advisor
              </a>
            </div>

            <div className="agent-row">
              <span className="agent-avatar" aria-hidden="true">
                ES
              </span>
              <div>
                <strong>EmptySpace Advisory</strong>
                <span>Usually replies within 2 hours</span>
              </div>
            </div>

            <p className="price-card__note">
              <PiSealCheck aria-hidden="true" /> Verified listing · Honest details
            </p>
          </div>
        </aside>
      </section>

      <div className="container details-back">
        <Link to="/search" className="link-arrow">
          <PiArrowLeft aria-hidden="true" /> Back to all properties
        </Link>
      </div>
    </main>
  );
}

export default PropertyDetails;
