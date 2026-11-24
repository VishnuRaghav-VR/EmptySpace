import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Cities from "../Data/Cities";

function Hero() {

    const [text, setText] = useState("");
    const [filteredCities, setFilteredCities] = useState([]);
    const navigate = useNavigate();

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

    const handleSearch = (event) => {
        event.preventDefault();
        const query = text.trim() ? `?city=${encodeURIComponent(text.trim())}` : "";
        navigate(`/search${query}`);
    };

    return (

        <section className="hero">

            <div className="hero-overlay"></div>

            <div className="hero-content">

                <div className="hero-top">
                    <span className="hero-badge">
                        <span className="hero-badge-dot" />
                        A better way to find your place
                    </span>

                    <h1>
                        Find a place
                        <br />
                        <span>to belong.</span>
                    </h1>

                    <p>
                        Thoughtfully selected homes, honest details, and a
                        simpler journey from first search to front door.
                    </p>

                </div>

                <div className="search-card">

                    <form className="search-box" onSubmit={handleSearch}>
                        <input
                            type="text"
                            aria-label="Search by city or locality"
                            placeholder="Try a city or neighbourhood"
                            value={text}
                            onChange={handleChange}
                        />
                        <button className="search-btn" type="submit">
                            Explore homes <span aria-hidden="true">↗</span>
                        </button>
                    </form>

                    {
                        text &&
                        filteredCities.length > 0 &&

                        <div className="suggestions">
                            {
                                filteredCities.map((city) => (
                                    <button
                                        type="button"
                                        key={city}
                                        onClick={() => selectCity(city)}
                                    >
                                        <span aria-hidden="true">↳</span> {city}
                                    </button>
                                ))
                            }
                        </div>
                    }

                    <div className="search-footnote">
                        <span>Popular:</span>
                        {["Mumbai", "Delhi", "Bengaluru"].map((city) => (
                            <button type="button" key={city} onClick={() => setText(city)}>
                                {city}
                            </button>
                        ))}
                    </div>

                </div>

                <div className="hero-stats">
                    <div className="stat-box">
                        <strong>Curated</strong>
                        <span>homes worth your time</span>
                    </div>
                    <div className="stat-box">
                        <strong>Local</strong>
                        <span>insight for every move</span>
                    </div>
                    <div className="stat-box">
                        <strong>Human</strong>
                        <span>support at every step</span>
                    </div>
                </div>

            </div>

        </section>

    );

}

export default Hero;