import "../css/PropertyCard.css";
import { useNavigate } from "react-router-dom";

function PropertyCard(props) {

    const navigate = useNavigate();

    const propertyName = props.propertyName || props.name || props.title || "Property";
    const propertyType = props.type || props.propertyType || "Property";
    const propertyLocation = props.location || props.city || "Location not specified";
    const imageSrc = props.srcs || props.image || "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=900&q=80";
    const price = props.price ?? 0;
    const bedrooms = props.bedrooms ?? props.bedroom ?? 0;
    const bathrooms = props.bathrooms ?? props.bathroom ?? 0;
    const area = props.area ?? "--";

    const handleViewDetails = () => {
        navigate(`/propertyDetails/${props.id}`);
    };

    const handleKeyDown = (event) => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            handleViewDetails();

        }

    };

    return (

        <article
            className="property-card"
            onClick={handleViewDetails}
            onKeyDown={handleKeyDown}
            role="button"
            tabIndex={0}
        >

            {/* ================= IMAGE ================= */}

            <div className="property-image">

                <img
                    src={imageSrc}
                    alt={propertyName}
                    loading="lazy"
                />

                <div className="property-overlay"></div>

                <span className="featured-tag">
                    Featured
                </span>

                <span className="property-type">
                    {propertyType}
                </span>

                <button
                    className="wishlist-btn"
                    onClick={(e) => e.stopPropagation()}
                >
                    🤍
                </button>

            </div>

            {/* ================= BODY ================= */}

            <div className="property-body">

                <h3>
                    {propertyName}
                </h3>

                <p className="property-location">

                    📍 {propertyLocation}

                </p>

                <div className="property-price-row">

                    <h2 className="property-price">

                        ₹ {Number(price).toLocaleString("en-IN")}

                    </h2>

                    <span className="verified">

                        ✔ Verified

                    </span>

                </div>

                {/* Property Info */}

                <div className="property-info">

                    <div>

                        <span>🛏</span>

                        <p>{bedrooms}</p>

                    </div>

                    <div>

                        <span>🚿</span>

                        <p>{bathrooms}</p>

                    </div>

                    <div>

                        <span>📐</span>

                        <p>{area}</p>

                    </div>

                </div>

                <button

                    className="details-btn"

                    onClick={(e) => {

                        e.stopPropagation();

                        handleViewDetails();

                    }}

                >

                    View Details →

                </button>

            </div>

        </article>

    );

}

export default PropertyCard;