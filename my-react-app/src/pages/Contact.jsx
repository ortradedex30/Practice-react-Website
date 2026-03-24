function Contact() {
    return (
        <section className="contact-page">
            <h1>Contact</h1>
            <p>Email: dispatch@hazzardoustrucking.com</p>

            <form className="contact-form">
                <input type="text" placeholder="Name" required />
                <input type="email" placeholder="Email" required />
                <textarea placeholder="Describe your freight needs" rows="5"></textarea>
                <button type="submit">Submit</button>
            </form>

        </section>

    )
}

export default Contact