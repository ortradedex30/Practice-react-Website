import { Link } from "react-router-dom"

function ServiceCard({ title, description }) {
    return (
        <Link to="/services" className="service-card-link">
            <div className="service-card">
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </Link>
    )
}

export default ServiceCard
