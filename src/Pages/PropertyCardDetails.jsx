import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import properties from "../Data/properties";
import { getPropertyById } from "../services/propertyService";

function PropertyDetails() {
    const { id } = useParams();
    const localProperty = properties.find((item) => item.id === Number(id));
    const [remoteProperty, setRemoteProperty] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [loadError, setLoadError] = useState(false);

    useEffect(() => {
        if (localProperty) {
            return;
        }

        let isCurrent = true;
        setIsLoading(true);

        getPropertyById(id)
            .then((data) => {
                if (isCurrent) {
                    setRemoteProperty(data);
                }
            })
            .catch((error) => {
                if (isCurrent) {
                    console.error("Error fetching property:", error);
                    setLoadError(true);
                }
            })
            .finally(() => {
                if (isCurrent) {
                    setIsLoading(false);
                }
            });

        return () => {
            isCurrent = false;
        };
    }, [id, localProperty]);

    const property = localProperty || remoteProperty;

    if (isLoading && !property) {
        return <div className="property-not-found">Loading property...</div>;
    }

    if (loadError && !property) {
        return (
            <div className="property-not-found">
                <h1>Unable to load property</h1>
                <p>Please try again later.</p>
                <Link to="/search">Back to Properties</Link>
            </div>
        );
    }

    if (!property) {
        return (
            <div className="property-not-found">
                <h1>Property Not Found</h1>
                <Link to="/search">Back to Properties</Link>
            </div>
        );
    }

    const amenities = property.amenities || [
        "Lift",
        "Gym",
        "Parking",
        "Power Backup"
    ];



    const imageSrc =
        property.images?.[0] ||
        property.image ||
        "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd";
    const propertyName = property.name || property.title || "this property";
    const enquiryLink = `mailto:support@emptyspace.com?subject=${encodeURIComponent(`Property enquiry: ${propertyName}`)}`;




    return (

        <main className="details-page">



            {/* ================= HERO ================= */}


            <section className="details-hero">


                <img
                    src={imageSrc}
                    alt={propertyName}
                    loading="lazy"
                />



                {/* Wishlist Floating Button */}

                <span className="hero-wishlist" aria-hidden="true">
                    ♡
                </span>




                <div className="details-hero-content">


                    <span className="listing-badge">Property overview</span>



                    <h1>
                        {propertyName}
                    </h1>



                    <p>
                        📍 {property.location || [property.city, property.state].filter(Boolean).join(", ")}
                    </p>


                </div>


            </section>







            {/* ================= CONTENT ================= */}



            <section className="details-container">





                {/* LEFT SIDE */}


                <div className="details-left">





                    {/* Overview */}


                    <div className="detail-card">


                        <h2>
                            Overview
                        </h2>



                        <p>

                            {
                                property.overview ||

                                `This premium property offers modern architecture,
                                spacious interiors and excellent connectivity.
                                Perfect for families and investors.`

                            }

                        </p>


                    </div>







                    {/* Property Information */}


                    <div className="detail-card">


                        <h2>
                            Property Information
                        </h2>



                        <div className="info-grid">


                            <div>

                                <span>
                                    Price
                                </span>

                                <h3>
                                    ₹ {Number(property.price).toLocaleString("en-IN")}
                                </h3>

                            </div>





                            <div>

                                <span>
                                    Type
                                </span>

                                <h3>
                                    {property.type}
                                </h3>

                            </div>






                            <div>

                                <span>
                                    Area
                                </span>


                                <h3>
                                    {property.area || property.carpetArea} sq.ft
                                </h3>

                            </div>






                            <div>

                                <span>
                                    Bedrooms
                                </span>


                                <h3>
                                    {property.bedrooms ?? property.bhk ?? 0}
                                </h3>


                            </div>






                            <div>

                                <span>
                                    Bathrooms
                                </span>


                                <h3>
                                    {property.bathrooms ?? property.bathroom ?? 0}
                                </h3>


                            </div>






                            <div>

                                <span>
                                    Parking
                                </span>


                                <h3>
                                    {property.parking || "Available"}
                                </h3>


                            </div>



                        </div>



                    </div>









                    {/* Amenities */}



                    <div className="detail-card">


                        <h2>
                            Amenities
                        </h2>



                        <div className="amenities-grid">


                            {

                                amenities.map((item, index) => (


                                    <div
                                        key={index}
                                        className="amenity-box"
                                    >

                                        ✅ {item}


                                    </div>


                                ))

                            }


                        </div>



                    </div>





                </div>









                {/* RIGHT SIDE */}



                <aside className="details-right">





                    {/* Price Card */}



                    <div className="price-card">


                        <h2>

                            ₹ {Number(property.price).toLocaleString("en-IN")}

                        </h2>



                        <p>
                            📍 {property.location || [property.city, property.state].filter(Boolean).join(", ")}
                        </p>




                        <span>

                            For {property.type}

                        </span>




                        <a className="contact-btn" href={enquiryLink}>
                            Ask about this home <span aria-hidden="true">↗</span>
                        </a>



                    </div>









                    {/* Agent Card */}



                    <div className="agent-card">


                        <div className="agent-avatar" aria-hidden="true">ES</div>
                        <h3>Need a little help?</h3>
                        <p>Our team can help with questions about this listing.</p>
                        <a className="agent-contact" href={enquiryLink}>
                            Contact EmptySpace
                        </a>



                    </div>





                </aside>






            </section>








            {/* BACK BUTTON */}



            <div className="back-wrapper">


                <Link
                    to="/search"
                    className="back-properties"
                >

                    ← Back to Properties


                </Link>


            </div>





        </main>


    );

}


export default PropertyDetails;