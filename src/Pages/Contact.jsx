import React from "react";
import "../App.css";
import "./Contact.css";

function Contact() {
    return (
        <section className="contact-container">
            <h1 className="contact-heading">Contact Me</h1>
            <p className="contact-subtext">
                Feel free to reach out for collaborations or opportunities!
            </p>

            <form className="contact-form">
                <input type="text" placeholder="Your Name" className="contact-input" />
                <input type="email" placeholder="Your Email" className="contact-input" />
                <textarea placeholder="Your Message" className="contact-textarea"></textarea>
                <button type="submit" className="contact-button">Send Message</button>
            </form>

            <div className="contact-details">
                <p>📧 anishamore090@gmail.com</p>
                <p>🔗 LinkedIn: linkedin.com/in/anisha</p>
                <p>💻 GitHub: github.com/anisha</p>
            </div>
        </section>
    );
}

export default Contact;
