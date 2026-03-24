import { Link } from "react-router-dom"

function Hero() {
    return (
        <section className="hero">
            <div className="hero-overlay">
                <h1>Reliable Freight Transportation</h1>

                <p>
                    Delivering oversized and specialized loads safely across the
                    country.
                </p>

                <Link to="/contact">
                    <button>Get a Quote</button>
                </Link>
            </div>
        </section>
    )
}

export default Hero