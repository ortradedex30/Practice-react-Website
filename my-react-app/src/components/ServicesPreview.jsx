import ServiceCard from "./ServiceCard"

function ServicesPreview() {
    return (
        <section className="services-preview">
            <h2>Our Services</h2>

            <div className="services-grid">
                <ServiceCard
                    title="Heavy Haul"
                    description="Safe transportation for large and heavy equipment."
                />
                <ServiceCard
                    title="Oversized Loads"
                    description="Reliable handling of over-dimensional freight."
                />
                <ServiceCard
                    title="Long Distance Freight"
                    description="Efficient coast-to-coast trucking solutions."
                />
            </div>
        </section>
    )
}

export default ServicesPreview
