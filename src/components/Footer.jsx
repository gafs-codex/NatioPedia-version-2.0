import { Link } from "react-router-dom"
import { BsGlobe } from "react-icons/bs"

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-top">
                <div className="footer-brand">
                    <BsGlobe size={30} />
                    <h2>NatioPedia</h2>
                    <p>Every nation has a story worth telling. Explore the history, culture and people of countries around the world.</p>
                </div>

                <div className="footer-links end">
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/dashboard">Dashboard</Link>
                </div>

                <div className="footer-links">
                    <h3>Data Sources</h3>
                    <a href="https://restcountries.com" target="_blank">REST Countries API</a>
                    <a href="https://wikipedia.org" target="_blank">Wikipedia API</a>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} NatioPedia. Built with React.</p>
            </div>
        </footer>
    )
}

export default Footer