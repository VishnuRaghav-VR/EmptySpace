import { useEffect, useState } from "react";
import { FaFilter, FaHome, FaBuilding, FaTree, FaWarehouse } from "react-icons/fa";
import { MdBedroomParent } from "react-icons/md";
import { IoCarSport } from "react-icons/io5";
import { GiGymBag } from "react-icons/gi";
import { RiArrowDropDownLine } from "react-icons/ri";

import "../css/FilterSidebar.css";

function FilterSidebar({

    selectedPropertyType,
    setSelectedPropertyType,

    selectedBHK,
    setselectedBHK,

    selectedAmenities,
    setselectedAmenities,

    maxPrice,
    setMaxPrice,

    isFilterOpen,
    setIsFilterOpen

}) {

    const [isMobileView, setIsMobileView] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobileView(window.innerWidth <= 768);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const sidebarClassName = isMobileView && isFilterOpen ? "filter-sidebar-active" : "filter-sidebar";

    const resetFilters = () => {

        setSelectedPropertyType([]);

        setselectedBHK([]);

        setselectedAmenities([]);

        setMaxPrice(1000000000);

    };

    const handleProperty = (value, checked) => {

        setSelectedPropertyType(prev =>

            checked

                ? [...prev, value]

                : prev.filter(item => item !== value)

        );

    };

    const handleBHK = (value, checked) => {

        setselectedBHK(prev =>

            checked

                ? [...prev, value]

                : prev.filter(item => item !== value)

        );

    };

    const handleAmenities = (value, checked) => {

        setselectedAmenities(prev =>

            checked

                ? [...prev, value]

                : prev.filter(item => item !== value)

        );

    };

    return (

        <>

            {/* Desktop */}

            <aside className={sidebarClassName}>

                <div className="filter-header">

                    <div>

                        <FaFilter />

                        <h2>Filters</h2>

                    </div>

                    <button

                        className="clear-btn"

                        onClick={resetFilters}

                    >

                        Reset

                    </button>

                </div>

                {/* PROPERTY */}

                <div className="filter-box">

                    <h3>

                        <FaHome />

                        Property Type

                    </h3>

                    <label>

                        <input

                            type="checkbox"

                            checked={selectedPropertyType.includes("flat")}

                            onChange={(e) =>

                                handleProperty("flat", e.target.checked)

                            }

                        />

                        <FaBuilding />

                        Flat

                    </label>

                    <label>

                        <input

                            type="checkbox"

                            checked={selectedPropertyType.includes("villa")}

                            onChange={(e) =>

                                handleProperty("villa", e.target.checked)

                            }

                        />

                        🏡 Villa

                    </label>

                    <label>

                        <input

                            type="checkbox"

                            checked={selectedPropertyType.includes("plot")}

                            onChange={(e) =>

                                handleProperty("plot", e.target.checked)

                            }

                        />

                        <FaTree />

                        Plot

                    </label>

                    <label>

                        <input

                            type="checkbox"

                            checked={selectedPropertyType.includes("commercial")}

                            onChange={(e) =>

                                handleProperty("commercial", e.target.checked)

                            }

                        />

                        <FaWarehouse />

                        Commercial

                    </label>

                </div>

                {/* PRICE */}

                <div className="filter-box">

                    <h3>

                        💰 Budget

                    </h3>

                    <input

                        type="range"

                        min="1000000"

                        max="1000000000"

                        step="10000"

                        value={maxPrice}

                        onChange={(e) =>

                            setMaxPrice(Number(e.target.value))

                        }

                    />

                    <div className="price-value">

                        ₹ {Number(maxPrice).toLocaleString("en-IN")}

                    </div>

                </div>

                {/* BHK */}

                <div className="filter-box">

                    <h3>

                        <MdBedroomParent />

                        BHK

                    </h3>

                    {[1,2,3,4].map((item)=>(

                        <label key={item}>

                            <input

                                type="checkbox"

                                checked={selectedBHK.includes(item)}

                                onChange={(e)=>

                                    handleBHK(item,e.target.checked)

                                }

                            />

                            {item === 4 ? "4+ BHK" : `${item} BHK`}

                        </label>

                    ))}

                </div>

                {/* AMENITIES */}

                <div className="filter-box">

                    <h3>

                        <RiArrowDropDownLine />

                        Amenities

                    </h3>

                    <label>

                        <input

                            type="checkbox"

                            checked={selectedAmenities.includes("Parking")}

                            onChange={(e)=>

                                handleAmenities("Parking",e.target.checked)

                            }

                        />

                        <IoCarSport />

                        Parking

                    </label>

                    <label>

                        <input

                            type="checkbox"

                            checked={selectedAmenities.includes("Lift")}

                            onChange={(e)=>

                                handleAmenities("Lift",e.target.checked)

                            }

                        />

                        🛗 Lift

                    </label>

                    <label>

                        <input

                            type="checkbox"

                            checked={selectedAmenities.includes("Gym")}

                            onChange={(e)=>

                                handleAmenities("Gym",e.target.checked)

                            }

                        />

                        <GiGymBag />

                        Gym

                    </label>

                </div>

                <button

                    className="apply-filter-btn"

                    onClick={() => setIsFilterOpen(false)}

                >

                    Apply Filters

                </button>

            </aside>

        </>

    );

}

export default FilterSidebar;