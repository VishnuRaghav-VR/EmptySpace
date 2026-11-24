import "../css/Footer.css";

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

                    <a href="/">Home</a>
                    <a href="/buy">Buy</a>
                    <a href="/rent">Rent</a>
                    <a href="/search">Properties</a>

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