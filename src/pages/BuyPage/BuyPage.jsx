import { Link } from "react-router-dom";
import {
  PiArrowLeft,
  PiArrowRight,
  PiSlidersHorizontal,
} from "react-icons/pi";
import PropertyCard from "../../components/PropertyCard/PropertyCard";
import CountUp from "../../components/CountUp/CountUp";
import properties from "../../Data/properties";
import { formatCompactINR } from "../../utils/format";
import useReveal from "../../hooks/useReveal";

function Buy_Page() {
  const buyProperties = properties.filter(
    (item) => item.type?.toLowerCase() === "sale"
  );
  const startingPrice = buyProperties.length
    ? Math.min(...buyProperties.map((item) => Number(item.price) || 0))
    : 0;

  useReveal(`buy-${buyProperties.length}`);

  return (
    <main className="buy-page">
      <section className="page-hero page-hero--buy">
        <div className="container page-hero__inner">
          <Link to="/" className="page-hero__back">
            <PiArrowLeft aria-hidden="true" /> Back to home
          </Link>
          <span className="eyebrow eyebrow--light">Buy a home</span>
          <h1>Properties for sale, picked with care</h1>
          <p>
            Explore verified flats, villas, plots and office spaces available to
            buy across India&apos;s most liveable addresses.
          </p>

          <div className="page-hero__stats">
            <div>
              <strong>
                <CountUp value={String(buyProperties.length)} />
              </strong>
              <span>Homes for sale</span>
            </div>
            <div>
              <strong>
                <CountUp value={formatCompactINR(startingPrice)} />
              </strong>
              <span>Starting price</span>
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
            <span className="eyebrow">Available to buy</span>
            <h2>Find a home worth coming back to</h2>
            <p>
              Every sale listing includes clear pricing, honest photos and the
              details that matter before you book a visit.
            </p>
          </div>
          <Link to="/search?type=Sale" className="btn btn--ghost">
            Refine with filters <PiSlidersHorizontal aria-hidden="true" />
          </Link>
        </div>

        {buyProperties.length > 0 ? (
          <div className="property-grid">
            {buyProperties.map((item, index) => (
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
            <h2>No properties for sale right now</h2>
            <p>New sale listings are added every week — check back soon.</p>
            <Link to="/search" className="btn btn--primary">
              Browse all properties <PiArrowRight aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}

export default Buy_Page;
