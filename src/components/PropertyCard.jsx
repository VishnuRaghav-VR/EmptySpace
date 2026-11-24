import { Link } from "react-router-dom";

function PropertyCard(props) {
    const propertyName = props.propertyName || props.name || props.title || "Property";
    const propertyType = props.type || props.propertyType || "Property";
    const propertyLocation = props.location || props.city || "Location not specified";
    const imageSrc = props.srcs || props.image || "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=900&q=80";
    const price = props.price ?? 0;
    const bedrooms = props.bedrooms ?? props.bedroom ?? props.bhk ?? 0;
    const bathrooms = props.bathrooms ?? props.bathroom ?? 0;
    const area = props.area ?? "--";
    const propertyUrl = `/propertyDetails/${props.id}`;

    return (
        <article className="property-card">
            <Link className="property-image" to={propertyUrl} aria-label={`View ${propertyName}`}>
            <img src={imageSrc} alt={propertyName} loading="lazy" />
            <span className="property-type">{propertyType}</span>
            <span className="wishlist-btn" aria-hidden="true">♡</span>
            </Link>
            <div className="property-body">
            <div className="property-title-row">
                <h3>{propertyName}</h3>
            </div>
            <p className="property-location">
                <span aria-hidden="true">⌖</span> {propertyLocation}
            </p>
                <div className="property-price-row">
                <h2 className="property-price">₹ {Number(price).toLocaleString("en-IN")}</h2>
                </div>
                <div className="property-info">
                <div><span>Bedrooms</span><p>{bedrooms || "—"}</p></div>
                <div><span>Bathrooms</span><p>{bathrooms || "—"}</p></div>
                <div><span>Area</span><p>{area}</p></div>
                </div>
            <Link className="details-btn" to={propertyUrl}>
                View property <span aria-hidden="true">↗</span>
            </Link>
            </div>
        </article>
    );
}

export default PropertyCard;