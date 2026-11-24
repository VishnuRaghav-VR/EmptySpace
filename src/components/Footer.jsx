import { Link } from "react-router-dom";

function Footer() {

    return (

        <footer className="footer">

            <div className="footer-container">

                <div className="footer-left">

                    <h2>EmptySpace</h2>

                    <p>
                        Find your dream property with confidence.
                        Buy, Sell & Rent premium properties across India.
                    </p>

                </div>

                <div className="footer-links">

                    <h3>Quick Links</h3>

                    <Link to="/">Home</Link>
                    <Link to="/buy">Buy</Link>
                    <Link to="/rent">Rent</Link>
                    <Link to="/search">Properties</Link>

                </div>

                <div className="footer-contact">

                    <h3>Contact</h3>

                    <p>📧 support@emptyspace.com</p>

                    <p>📞 +91 98765 43210</p>

                    <p>📍 New Delhi, India</p>

                </div>

            </div>

            <div className="footer-bottom">

                © 2026 <span>EmptySpace</span>. All Rights Reserved.

            </div>

        </footer>

    );

}

export default Footer;