import React from "react";
import { Link } from "react-router-dom";
import SearchBar from "../../components/SearchBar";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">A thoughtful library for better AI work</span>
          <h1>Find the words that make <span>AI click.</span></h1>
          <p>Explore useful prompts, save the ones you love, and share your best ideas with a community that keeps getting better.</p>
          <div className="hero-buttons">
            <Link className="btn" to="/explore">Explore prompts</Link>
            <Link className="secondary-btn" to="/register">Create your account</Link>
          </div>
          <SearchBar />
        </div>
      </section>
      <section className="container section home-intro">
        <span className="eyebrow">Built for curious minds</span>
        <h2>Good prompts deserve a home.</h2>
        <p>Browse by topic, keep a personal collection, and turn a great result into a repeatable workflow.</p>
        <div className="home-feature-grid">
          <article><span>01</span><h3>Discover</h3><p>Find community prompts for writing, learning, coding, design, and more.</p></article>
          <article><span>02</span><h3>Make it yours</h3><p>Save the prompts you use and adapt them to the way you work.</p></article>
          <article><span>03</span><h3>Share better ideas</h3><p>Publish your own prompts and help someone else get a better result.</p></article>
        </div>
      </section>
    </>
  );
}

export default Home;
