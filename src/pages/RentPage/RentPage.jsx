import { Link } from "react-router-dom";
import {
  PiArrowLeft,
  PiArrowRight,
  PiSlidersHorizontal,
} from "react-icons/pi";
import PropertyCard from "../../components/PropertyCard/PropertyCard";
import CountUp from "../../components/CountUp/CountUp";
import properties from "../../Data/properties";
import { formatINR } from "../../utils/format";
import useReveal from "../../hooks/useReveal";

function Rent_Page() {
  const rentProperties = properties.filter(
    (item) => item.type?.toLowerCase() === "rent"
  );
  const startingRent = rentProperties.length
    ? Math.min(...rentProperties.map((item) => Number(item.price) || 0))
    : 0;

  useReveal(`rent-${rentProperties.length}`);

  return (
    <main className="rent-page">
      <section className="page-hero page-hero--rent">
        <div className="container page-hero__inner">
          <Link to="/" className="page-hero__back">
            <PiArrowLeft aria-hidden="true" /> Back to home
          </Link>
          <span className="eyebrow eyebrow--light">Homes for rent</span>
          <h1>Rentals that feel like home from day one</h1>
          <p>
            Explore furnished apartments, independent villas and family homes
            available for rent across top cities — with honest monthly pricing.
          </p>

          <div className="page-hero__stats">
            <div>
              <strong>
                <CountUp value={String(rentProperties.length)} />
              </strong>
              <span>Rentals available</span>
            </div>
            <div>
              <strong>
                <CountUp value={formatINR(startingRent)} />
              </strong>
              <span>Starting monthly rent</span>
            </div>
            <div>
              <strong>
                <CountUp value="100%" />
              </strong>
              <span>Verified listings</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container listing-shell">
        <div className="section-head" data-reveal>
          <div className="section-head__copy">
            <span className="eyebrow">Available to rent</span>
            <h2>Move-in ready homes across the city</h2>
            <p>
              Filter by budget, BHK and amenities to find a rental that fits
              your routine, commute and budget.
            </p>
          </div>
          <Link to="/search?type=Rent" className="btn btn--ghost">
            Refine with filters <PiSlidersHorizontal aria-hidden="true" />
          </Link>
        </div>

        {rentProperties.length > 0 ? (
          <div className="property-grid">
            {rentProperties.map((item, index) => (
              <PropertyCard
                key={item.id}
                id={item.id}
                propertyName={item.name}
                price={item.price}
                purpose={item.type}
                propertyType={item.propertyType}
                furnished={item.furnished}
                location={item.location}
                srcs={item.image}
                bedrooms={item.bedrooms}
                bathrooms={item.bathrooms}
                area={item.area}
                delay={(index % 3) * 90}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state" data-reveal>
            <h2>No rental homes right now</h2>
            <p>New rentals are added every week — check back soon.</p>
            <Link to="/search" className="btn btn--primary">
              Browse all properties <PiArrowRight aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}

export default Rent_Page;
