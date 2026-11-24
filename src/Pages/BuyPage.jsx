import Propertycard from "../components/PropertyCard";
import properties from "../Data/properties";
import "../css/BuyPage.css";
import { NavLink } from "react-router-dom";

function Buy_Page() {

    const buyProperties = properties.filter(
        (item) => item.type?.toLowerCase() === "sale"
    );

    return (

        <div className="buy-page">

            <div className="to-back">

                <NavLink to="/" className="back-home">

                    ← Back to Home

                </NavLink>

            </div>

            <div className="page-shell">

                <h1 className="page-title">

                    Properties for Sale

                </h1>

                <p className="page-subtitle">

                    Discover premium apartments, villas, plots and commercial properties available for sale across India.

                </p>

                {

                    buyProperties.length > 0 ?

                        <div className="cardss">

                            {

                                buyProperties.map((item) => (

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

                        :

                        <div className="empty-properties">

                            <h2>

                                No Properties Found

                            </h2>

                            <p>

                                There are currently no properties available for sale.

                            </p>

                        </div>

                }

            </div>

        </div>

    );

}

export default Buy_Page;