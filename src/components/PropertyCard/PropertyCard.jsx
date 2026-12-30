import { useState } from "react";
import { Link } from "react-router-dom";
import {
  PiArrowsOutSimple,
  PiArrowRight,
  PiBathtub,
  PiBed,
  PiHeart,
  PiHeartFill,
  PiMapPin,
} from "react-icons/pi";
import { formatArea, formatPriceParts } from "../../utils/format";
import { isWishlisted, toggleWishlist } from "../../utils/wishlist";
import { prop1 } from "../../assets/images";

function PropertyCard(props) {
  const {
    id,
    delay = 0,
    furnished,
    propertyType: propertyTypeProp,
    purpose: purposeProp,
  } = props;

  const propertyName = props.propertyName || props.name || props.title || "Property";
  const purpose = purposeProp || props.type || "Sale";
  const propertyType = propertyTypeProp || props.propertyType || "";
  const location = props.location || props.city || "Location on request";
  const imageSrc = props.srcs || props.image || prop1;
  const price = props.price ?? 0;
  const bedrooms = Number(props.bedrooms ?? props.bedroom ?? props.bhk ?? 0) || 0;
  const bathrooms = Number(props.bathrooms ?? props.bathroom ?? 0) || 0;
  const rawArea = props.area;
  const areaLabel =
    rawArea === undefined || rawArea === null || rawArea === ""
      ? "Area on request"
      : /^\d+(\.\d+)?$/.test(String(rawArea))
        ? formatArea(rawArea)
        : String(rawArea);

  const { amount, suffix } = formatPriceParts(price, purpose);
  const isRent = String(purpose).toLowerCase() === "rent";
  const propertyUrl = `/propertyDetails/${id}`;

  const [saved, setSaved] = useState(() => (id !== undefined ? isWishlisted(id) : false));

  const handleWishlist = () => {
    if (id === undefined) return;
    setSaved(toggleWishlist(id));
  };

  const handleImageError = (event) => {
    const image = event.currentTarget;
    if (image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = "true";
    image.src = prop1;
  };

  return (
    <article className="property-card" data-reveal style={{ "--reveal-delay": `${delay}ms` }}>
      <div className="property-media">
        <Link
          to={propertyUrl}
          className="property-media__link"
          aria-label={`View ${propertyName}`}
          tabIndex={-1}
        >
          <img
            src={imageSrc}
            alt={propertyName}
            loading="lazy"
            decoding="async"
            onError={handleImageError}
          />
        </Link>

        <div className="property-tags">
          <span className="tag tag--teal">{isRent ? "For Rent" : "For Sale"}</span>
          {propertyType && <span className="tag tag--glass">{propertyType}</span>}
        </div>

        <button
          type="button"
          className={`wishlist-btn${saved ? " is-saved" : ""}`}
          aria-label={
            saved
              ? `Remove ${propertyName} from your shortlist`
              : `Save ${propertyName} to your shortlist`
          }
          aria-pressed={saved}
          onClick={handleWishlist}
        >
          {saved ? <PiHeartFill aria-hidden="true" /> : <PiHeart aria-hidden="true" />}
        </button>
      </div>

      <div className="property-body">
        <div className="property-head">
          <h3 className="property-title">
            <Link to={propertyUrl}>{propertyName}</Link>
          </h3>
          <p className="property-location">
            <PiMapPin aria-hidden="true" />
            <span>{location}</span>
          </p>
        </div>

        <div className="property-price-row">
          <p className="property-price">
            {amount}
            {suffix && <span>{suffix}</span>}
          </p>
          {furnished && <span className="property-furnished">{furnished}</span>}
        </div>

        <ul className="property-meta" aria-label="Property highlights">
          {bedrooms > 0 && (
            <li>
              <PiBed aria-hidden="true" /> {bedrooms} Beds
            </li>
          )}
          {bathrooms > 0 && (
            <li>
              <PiBathtub aria-hidden="true" /> {bathrooms} Baths
            </li>
          )}
          <li>
            <PiArrowsOutSimple aria-hidden="true" /> {areaLabel}
          </li>
        </ul>

        <div className="property-foot">
          <Link className="property-link" to={propertyUrl}>
            View details <PiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default PropertyCard;
