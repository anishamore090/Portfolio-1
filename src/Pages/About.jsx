import React from "react";
import "./About.css";
import profileImage from "../assets/anisha.png"; 

function About() {
    return (
        <div className="about-container">
            <div className="about-left">
                <img
                    src={profileImage}
                    alt="Anisha More"
                    className="about-photo"
                />
            </div>

            <div className="about-right">
                <h3 className="section-title">ABOUT ME</h3>
                <h1 className="main-heading">Who Am I ?</h1>
                <p className="about-text">
                    You're not just looking at another developer — I'm a builder.
                    I'm an IT student passionate about creating modern web experiences that bring ideas to life.
                    I’ve built e‑commerce and portfolio websites using React and love turning creative concepts into functional designs.
                    What drives me is simple: building systems that create impact — for individuals, businesses, and the digital ecosystem.
                    I also have soft skills like public speaking, communication, leadership, and networking.
                </p>
            </div>
        </div>
    );
}

export default About;

