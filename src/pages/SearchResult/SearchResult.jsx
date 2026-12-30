import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  PiArrowLeft,
  PiHouseLine,
  PiSlidersHorizontal,
  PiX,
} from "react-icons/pi";
import PropertyCard from "../../components/PropertyCard/PropertyCard";
import FilterSidebar from "../../components/FilterSidebar/FilterSidebar";
import sampleProperties from "../../Data/properties";
import { getAllProperties } from "../../services/propertyService";
import { PRICE_RANGE, formatCompactINR, formatSlugLabel } from "../../utils/format";
import useReveal from "../../hooks/useReveal";

function SearchResult() {
  const location = useLocation();
  const navigate = useNavigate();

  const params = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const cityParam = params.get("city")?.trim() || "";
  const typeParam = params.get("type")?.trim() || "";
  const propertyTypeParam = params.get("propertyType")?.trim().toLowerCase() || "";

  const [allProperties, setAllProperties] = useState(sampleProperties);
  const [selectedPropertyType, setSelectedPropertyType] = useState(() =>
    propertyTypeParam ? [propertyTypeParam] : []
  );
  const [selectedBHK, setSelectedBHK] = useState([]);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [maxPrice, setMaxPrice] = useState(PRICE_RANGE.max);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Pull live listings when the API is reachable, otherwise keep the local set.
  useEffect(() => {
    let active = true;

    getAllProperties()
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setAllProperties(data);
        }
      })
      .catch((error) => {
        console.warn(
          "Property API unavailable — filtering local listings instead.",
          error?.message || error
        );
      });

    return () => {
      active = false;
    };
  }, []);

  // Reset filters whenever the URL query changes (new city, category or purpose).
  useEffect(() => {
    setSelectedPropertyType(propertyTypeParam ? [propertyTypeParam] : []);
    setSelectedBHK([]);
    setSelectedAmenities([]);
    setMaxPrice(PRICE_RANGE.max);
    setIsFilterOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.search, propertyTypeParam]);

  // Lock page scroll and support Escape while the mobile filter drawer is open.
  useEffect(() => {
    if (!isFilterOpen) return undefined;

    const handleKey = (event) => {
      if (event.key === "Escape") setIsFilterOpen(false);
    };

    document.body.classList.add("no-scroll");
    document.addEventListener("keydown", handleKey);

    return () => {
      document.body.classList.remove("no-scroll");
      document.removeEventListener("keydown", handleKey);
    };
  }, [isFilterOpen]);

  const filteredProperties = useMemo(() => {
    const cityQuery = cityParam.toLowerCase();
    const typeQuery = typeParam.toLowerCase();

    return allProperties.filter((item) => {
      const haystack = `${item.location || ""} ${item.city || ""} ${item.name || ""} ${item.title || ""}`.toLowerCase();
      const matchesCity = !cityQuery || haystack.includes(cityQuery);

      const matchesType = !typeQuery || String(item.type || "").toLowerCase() === typeQuery;

      const itemType = String(item.propertyType || "").toLowerCase();
      const matchesPropertyType =
        selectedPropertyType.length === 0 || selectedPropertyType.includes(itemType);

      const bedroomCount = Number(item.bedrooms ?? item.bhk ?? 0) || 0;
      const matchesBHK =
        selectedBHK.length === 0 ||
        selectedBHK.some((value) => (value === 4 ? bedroomCount >= 4 : bedroomCount === value));

      const itemAmenities = Array.isArray(item.amenities) ? item.amenities : [];
      const matchesAmenities =
        selectedAmenities.length === 0 ||
        selectedAmenities.every((amenity) => itemAmenities.includes(amenity));

      const price = Number(item.price) || 0;
      const matchesPrice = price <= maxPrice;

      return (
        matchesCity &&
        matchesType &&
        matchesPropertyType &&
        matchesBHK &&
        matchesAmenities &&
        matchesPrice
      );
    });
  }, [
    allProperties,
    cityParam,
    typeParam,
    selectedPropertyType,
    selectedBHK,
    selectedAmenities,
    maxPrice,
  ]);

  const resetAll = () => {
    setSelectedPropertyType([]);
    setSelectedBHK([]);
    setSelectedAmenities([]);
    setMaxPrice(PRICE_RANGE.max);
    if (location.search) navigate("/search");
  };

  const updateQuery = (key) => {
    const next = new URLSearchParams(location.search);
    next.delete(key);
    const query = next.toString();
    navigate(`/search${query ? `?${query}` : ""}`);
  };

  const chips = [
    ...(cityParam
      ? [{ key: "city", label: `In ${cityParam}`, onRemove: () => updateQuery("city") }]
      : []),
    ...(typeParam
      ? [
          {
            key: "purpose",
            label: typeParam.toLowerCase() === "rent" ? "For rent" : "For sale",
            onRemove: () => updateQuery("type"),
          },
        ]
      : []),
    ...selectedPropertyType.map((value) => ({
      key: `type-${value}`,
      label: formatSlugLabel(value),
      onRemove: () =>
        setSelectedPropertyType((previous) => previous.filter((item) => item !== value)),
    })),
    ...selectedBHK.map((value) => ({
      key: `bhk-${value}`,
      label: value === 4 ? "4+ BHK" : `${value} BHK`,
      onRemove: () => setSelectedBHK((previous) => previous.filter((item) => item !== value)),
    })),
    ...selectedAmenities.map((value) => ({
      key: `amenity-${value}`,
      label: value,
      onRemove: () =>
        setSelectedAmenities((previous) => previous.filter((item) => item !== value)),
    })),
    ...(maxPrice < PRICE_RANGE.max
      ? [
          {
            key: "budget",
            label: `Under ${formatCompactINR(maxPrice)}`,
            onRemove: () => setMaxPrice(PRICE_RANGE.max),
          },
        ]
      : []),
  ];

  const resultCount = filteredProperties.length;
  const summary = [
    cityParam ? `In ${cityParam}` : "Across India",
    typeParam ? (typeParam.toLowerCase() === "rent" ? "For rent" : "For sale") : "",
  ]
    .filter(Boolean)
    .join(" · ");

  useReveal(
    `${location.search}|${selectedPropertyType.join(",")}|${selectedBHK.join(",")}|${selectedAmenities.join(",")}|${maxPrice}|${allProperties.length}|${resultCount}`
  );

  return (
    <main className="search-page">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <Link to="/" className="page-hero__back">
            <PiArrowLeft aria-hidden="true" /> Back to home
          </Link>
          <span className="eyebrow eyebrow--light">Properties to explore</span>
          <h1>Explore properties that fit your life</h1>
          <p>
            Browse flats, villas, plots and commercial spaces across India —
            filter by budget, BHK and amenities to shortlist faster.
          </p>
        </div>
      </section>

      <section className="container listing-shell">
        <div className="search-layout">
          <FilterSidebar
            selectedPropertyType={selectedPropertyType}
            setSelectedPropertyType={setSelectedPropertyType}
            selectedBHK={selectedBHK}
            setSelectedBHK={setSelectedBHK}
            selectedAmenities={selectedAmenities}
            setSelectedAmenities={setSelectedAmenities}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            isFilterOpen={isFilterOpen}
            setIsFilterOpen={setIsFilterOpen}
          />

          <div className="search-results">
            <div className="results-bar">
              <div className="results-bar__copy">
                <h2>
                  {resultCount} {resultCount === 1 ? "home" : "homes"} to explore
                </h2>
                <p>{summary}</p>
              </div>

              <button
                type="button"
                className="btn btn--ghost mobile-filter-btn"
                onClick={() => setIsFilterOpen(true)}
              >
                <PiSlidersHorizontal aria-hidden="true" /> Filters
                {chips.length > 0 && <span className="filter-count">{chips.length}</span>}
              </button>
            </div>

            {chips.length > 0 && (
              <div className="active-chips" aria-label="Active filters">
                {chips.map((chip) => (
                  <button
                    type="button"
                    key={chip.key}
                    className="chip"
                    onClick={chip.onRemove}
                    aria-label={`Remove filter: ${chip.label}`}
                  >
                    {chip.label}
                    <PiX aria-hidden="true" />
                  </button>
                ))}
                <button type="button" className="chip chip--clear" onClick={resetAll}>
                  Clear all
                </button>
              </div>
            )}

            {resultCount > 0 ? (
              <div className="property-grid property-grid--results">
                {filteredProperties.map((item, index) => (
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
                    delay={(index % 3) * 80}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state" data-reveal>
                <span className="empty-state__icon" aria-hidden="true">
                  <PiHouseLine />
                </span>
                <h2>No homes match these filters</h2>
                <p>Try widening your budget or clearing a filter to see more options.</p>
                <button type="button" className="btn btn--primary" onClick={resetAll}>
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <div
        className={`filter-scrim${isFilterOpen ? " is-open" : ""}`}
        aria-hidden="true"
        onClick={() => setIsFilterOpen(false)}
      />
    </main>
  );
}

export default SearchResult;
