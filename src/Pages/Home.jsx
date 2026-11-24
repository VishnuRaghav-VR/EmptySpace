import Hero from "../components/Hero";
import Propertycard from "../components/PropertyCard";
import Categories from "../components/Categories";
import categoriess from "../Data/categories";
import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { getAllProperties } from "../services/propertyService";
import sampleProperties from "../Data/properties";

function Home() {

    const [properties, setProperties] = useState([]);

    useEffect(() => {
        loadProperties();
    }, []);

    const loadProperties = async () => {

        try {

            const data = await getAllProperties();

            if (!Array.isArray(data)) {
                throw new TypeError("Expected the properties API to return a list.");
            }

            setProperties(data);

        } catch (error) {

            console.error("Error fetching properties:", error);
            setProperties(sampleProperties);

        }

    };

    return (

        <main className="home-page">

            <Hero />

            {/* ================= Featured Properties ================= */}

            <section className="featured-section">

                <div className="section-heading">

                    <span>FEATURED PROPERTIES</span>

                    <h2>Discover Your Perfect Property</h2>

                    <p>

                        Browse premium apartments, villas, plots and commercial
                        properties carefully selected for you.

                    </p>

                </div>

                <div className="cardss">

                    {properties.length ? properties.map((item) => (

                        <Propertycard
                            key={item._id || item.id}
                            id={item._id || item.id}
                            propertyName={item.title || item.name}
                            price={item.price}
                            type={item.type}
                            location={item.city || item.location}
                            srcs={item.images?.[0] || item.image}
                            bedrooms={item.bedrooms ?? item.bhk}
                            bathrooms={item.bathrooms ?? item.bathroom}
                            area={item.area}
                        />

                    )) : (
                        <div className="empty-properties">
                            <h2>No featured properties yet</h2>
                            <p>Check back soon as new homes are added.</p>
                        </div>
                    )}

                </div>

                <div className="more-btn">

                    <NavLink className="more-properties" to="/search">
                        Explore all listings <span aria-hidden="true">↗</span>
                    </NavLink>

                </div>

            </section>

            {/* ================= Categories ================= */}

            <section className="category-section">

                <div className="section-heading">

                    <span>PROPERTY TYPES</span>

                    <h2>Browse By Category</h2>

                    <p>

                        Choose the property type that perfectly matches your
                        lifestyle and investment goals.

                    </p>

                </div>

                <div className="categories-grid">

                    {

                        categoriess.map((item) => (

                            <Categories
                                key={item.id}
                                icon={item.icon}
                                category={item.category}
                                details={item.details}
                            />

                        ))

                    }

                </div>

            </section>

        </main>

    );

}

export default Home;