import "../css/Hero.css";
import { useState } from "react";
import { Link } from "react-router-dom";

import Cities from "../Data/Cities";
import TextChanger from "./ChangeText";

function Hero() {

    const [text, setText] = useState("");
    const [filteredCities, setFilteredCities] = useState([]);

    const handleChange = (e) => {

        const value = e.target.value;

        setText(value);

        if (!value.trim()) {

            setFilteredCities([]);

            return;
        }

        setFilteredCities(

            Cities.filter((city) =>
                city.toLowerCase().includes(value.toLowerCase())
            )

        );

    };

    const selectCity = (city) => {

        setText(city);

        setFilteredCities([]);

    };

    return (

        <section className="hero">

            <div className="hero-overlay"></div>

            <div className="hero-content">

                <div className="hero-top">

                    <TextChanger />

                    <span className="hero-badge">
                        🏡 India's Smart Property Platform
                    </span>

                    <h1>
                        Find Your Perfect
                        <span> Dream Home </span>
                        Today
                    </h1>

                    <p>

                        Buy, Rent and Explore verified properties across India's
                        top cities with a modern and hassle-free experience.

                    </p>

                </div>

                <div className="search-card">

                    <div className="search-box">

                        <input

                            type="text"

                            placeholder="Search City, Locality or Property..."

                            value={text}

                            onChange={handleChange}

                        />

                        <Link to={`/search?city=${text}`}>

                            <button className="search-btn">

                                Search

                            </button>

                        </Link>

                    </div>

                    {

                        text &&
                        filteredCities.length > 0 &&

                        <div className="suggestions">

                            {

                                filteredCities.map((city) => (

                                    <p

                                        key={city}

                                        onClick={() => selectCity(city)}

                                    >

                                        📍 {city}

                                    </p>

                                ))

                            }

                        </div>

                    }

                    <div className="hero-buttons">

                        <Link to={`/search?city=${text}&type=Sale`}>

                            <button className="buy-btn">

                                Buy Property

                            </button>

                        </Link>

                        <Link to={`/search?city=${text}&type=Rent`}>

                            <button className="rent-btn">

                                Rent Property

                            </button>

                        </Link>

                    </div>

                </div>

                <div className="hero-stats">

                    <div className="stat-box">

                        <h2>20K+</h2>

                        <span>Properties</span>

                    </div>

                    <div className="stat-box">

                        <h2>500+</h2>

                        <span>Cities</span>

                    </div>

                    <div className="stat-box">

                        <h2>10K+</h2>

                        <span>Happy Clients</span>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default Hero;