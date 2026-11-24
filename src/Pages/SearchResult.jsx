import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Propertycard from "../components/PropertyCard";
import FilterSidebar from "../components/FilterSidebar";
import properties from "../Data/properties";

function SearchResult() {
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const propertyTypeParam = params.get("propertyType")?.trim().toLowerCase() || "";
    const [selectedPropertyType, setSelectedPropertyType] = useState(
        propertyTypeParam ? [propertyTypeParam] : []
    );
    const [selectedBHK, setselectedBHK] = useState([]);
    const [selectedAmenities, setselectedAmenities] = useState([]);
    const [maxPrice, setMaxPrice] = useState(1000000000);
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const cityParam = params.get("city")?.trim() || "";
    const typeParam = params.get("type")?.trim() || "";

    const filteredProperties = properties.filter((item) => {
        const matchesCity = !cityParam ||
            item.location?.toLowerCase().includes(cityParam.toLowerCase()) ||
            item.name?.toLowerCase().includes(cityParam.toLowerCase());

        const matchesType = !typeParam ||
            item.type?.toLowerCase() === typeParam.toLowerCase();

        const normalizedType = item.propertyType?.toLowerCase();
        const matchesPropertyType =
            (!propertyTypeParam || normalizedType === propertyTypeParam) &&
            (selectedPropertyType.length === 0 ||
                selectedPropertyType.some((value) => normalizedType === value.toLowerCase()));

        const bedroomCount = Number(item.bedrooms || item.bhk || 0);
        const matchesBHK =
            selectedBHK.length === 0 ||
            selectedBHK.some((value) => value === 4 ? bedroomCount >= 4 : bedroomCount === value);

        const matchesAmenities =
            selectedAmenities.length === 0 ||
            selectedAmenities.every((amenity) => item.amenities?.includes(amenity));

        const matchesPrice = Number(item.price) <= maxPrice;

        return matchesCity && matchesType && matchesPropertyType && matchesBHK && matchesAmenities && matchesPrice;
    });

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, [location.search]);

    useEffect(() => {
        setSelectedPropertyType(propertyTypeParam ? [propertyTypeParam] : []);
    }, [propertyTypeParam]);

    return (
        <main className="search-page">
            <section className="search-hero">
                <div className="search-hero-content">
                    <span className="search-badge">Properties to explore</span>
                    <h1>Explore Properties That Fit Your Style</h1>
                    <p>
                        Browse premium homes, villas, plots, and commercial spaces with a refined, responsive experience.
                    </p>
                </div>
            </section>

            <div className="to-back">
                <Link to="/" className="back-home">
                    ← Back to Home
                </Link>

                <button
                    className="mobile-filter-btn"
                    type="button"
                    onClick={() => setIsFilterOpen(true)}
                >
                    Filters
                </button>
            </div>

            <div className="search-container">
                <FilterSidebar
                    selectedPropertyType={selectedPropertyType}
                    setSelectedPropertyType={setSelectedPropertyType}
                    selectedBHK={selectedBHK}
                    setselectedBHK={setselectedBHK}
                    selectedAmenities={selectedAmenities}
                    setselectedAmenities={setselectedAmenities}
                    maxPrice={maxPrice}
                    setMaxPrice={setMaxPrice}
                    isFilterOpen={isFilterOpen}
                    setIsFilterOpen={setIsFilterOpen}
                />

                <div className="box">
                    <div className="result-bar">
                        <div>
                            <h2>{filteredProperties.length} Properties</h2>
                            <p>{cityParam ? `Showing homes near ${cityParam}` : "Showing all available properties"}</p>
                        </div>
                    </div>

                    {filteredProperties.length > 0 ? (
                        <div className="searchcard">
                            {filteredProperties.map((item) => (
                                <Propertycard
                                    key={item.id}
                                    id={item.id}
                                    propertyName={item.name}
                                    price={item.price}
                                    type={item.type}
                                    location={item.location}
                                    srcs={item.image}
                                    bedrooms={item.bedrooms}
                                    bathrooms={item.bathrooms}
                                    area={item.area}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="no-results">
                            <h2>No properties match your filters</h2>
                            <p>Try changing the city, type, or budget to explore more options.</p>
                        </div>
                    )}
                </div>
            </div>

            <div
                className={`mobile-filter-overlay ${isFilterOpen ? "active" : ""}`}
                aria-hidden="true"
                onClick={() => setIsFilterOpen(false)}
            />
        </main>
    );
}

export default SearchResult;