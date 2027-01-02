import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="about-page">
      <section className="about-lead">
        <span className="eyebrow">A little about us</span>
        <h1>Better AI starts with a better question.</h1>
        <p>PromptVault gives useful ideas a place to be discovered, improved, and shared.</p>
      </section>
      <section className="about-story">
        <div><span className="eyebrow">Our mission</span><h2>Make good prompting feel accessible.</h2></div>
        <p>Whether you are learning a new skill, building something, or looking for a fresh way to think, the right prompt can help you get moving. PromptVault brings those practical starting points together in one community library.</p>
      </section>
      <section className="about-values">
        <article><span>01</span><h3>Useful by design</h3><p>Clear prompts you can adapt to real projects and everyday questions.</p></article>
        <article><span>02</span><h3>Shared generously</h3><p>Save helpful work and pass along ideas that helped you.</p></article>
        <article><span>03</span><h3>Always growing</h3><p>A library shaped by the people who use it and contribute to it.</p></article>
      </section>
      <Link className="btn" to="/explore">Explore the library</Link>
    </div>
  );
}

export default About;
