import Propertycard from "../components/PropertyCard";
import properties from "../Data/properties";
import "../css/RentPage.css";
import { NavLink } from "react-router-dom";

function Rent_Page() {

    const rentProperties = properties.filter(

        (item) => item.type?.toLowerCase() === "rent"

    );

    return (

        <>

            <section className="rent-hero">

                <div className="rent-overlay">

                    <span className="rent-badge">

                        Verified Rental Homes

                    </span>

                    <h1>

                        Find Your Perfect Rental Property

                    </h1>

                    <p>

                        Explore apartments, villas and independent
                        homes available for rent across top cities.

                    </p>

                </div>

            </section>

            <div className="rent-wrapper">

                <div className="rent-top">

                    <NavLink
                        to="/"
                        className="back-home"
                    >

                        ← Back to Home

                    </NavLink>

                    <div className="rent-count">

                        {rentProperties.length} Properties

                    </div>

                </div>

                <div className="cardss">

                    {

                        rentProperties.map((item) => (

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

                        ))

                    }

                </div>

            </div>

        </>

    );

}

export default Rent_Page;