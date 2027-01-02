import React from "react";
import { Link } from "react-router-dom";

const features = [
  { icon: "⌕", title: "Discover with purpose", text: "Search a community library and browse practical prompts by category and tag." },
  { icon: "♡", title: "Keep your favorites", text: "Save useful prompts to your account so you can return to them when you need them." },
  { icon: "↗", title: "Share what works", text: "Create and publish prompts that give other people a helpful place to start." },
];

function About() {
  return (
    <div className="about-page public-page-shell">
      <section className="about-lead about-hero">
        <span className="eyebrow">About Prompt Vault</span>
        <h1>Good ideas get better when they are easy to find again.</h1>
        <p>Prompt Vault is a community library for discovering, organizing, and sharing useful prompts for AI tools. It helps turn a one-time good result into a starting point you can return to and make your own.</p>
        <div className="hero-buttons"><Link className="btn" to="/explore">Explore the library</Link><Link className="secondary-btn about-secondary" to="/register">Create an account</Link></div>
      </section>

      <section className="about-purpose-grid">
        <article className="about-purpose-card"><span className="purpose-icon" aria-hidden="true">◎</span><span className="eyebrow">Our mission</span><h2>Make useful prompting more accessible.</h2><p>Bring clear, adaptable prompt ideas together so people can learn from one another and spend more time creating.</p></article>
        <article className="about-purpose-card purpose-vision"><span className="purpose-icon" aria-hidden="true">✦</span><span className="eyebrow">Our vision</span><h2>A growing library shaped by its community.</h2><p>Build a welcoming place where practical knowledge is easy to share, thoughtfully organized, and ready to build on.</p></article>
      </section>

      <section className="about-section-block">
        <div className="section-heading-row"><div><span className="eyebrow">What the platform helps with</span><h2>Useful from the first search</h2><p>Prompt Vault brings discovery and personal organization into one simple workflow.</p></div></div>
        <div className="about-feature-grid">
          {features.map((feature, index) => <article className="about-feature-card" key={feature.title}><span className="about-feature-icon" aria-hidden="true">{feature.icon}</span><span className="feature-number">0{index + 1}</span><h3>{feature.title}</h3><p>{feature.text}</p></article>)}
        </div>
      </section>

      <section className="about-section-block about-objectives">
        <div><span className="eyebrow">Project objectives</span><h2>Keep ideas clear, organized, and reusable.</h2></div>
        <ul>
          <li><span>01</span><p>Make public prompts searchable and simple to explore.</p></li>
          <li><span>02</span><p>Organize prompts into categories and tags that make sense.</p></li>
          <li><span>03</span><p>Give members tools to create, edit, save, and share prompts.</p></li>
          <li><span>04</span><p>Keep community content manageable with role based administration.</p></li>
        </ul>
      </section>

      <section className="about-how">
        <div><span className="eyebrow">How to use Prompt Vault</span><h2>From a question to a prompt you can use again.</h2></div>
        <div className="about-how-steps"><article><span>1</span><h3>Explore</h3><p>Search prompts or start with a category that fits your task.</p></article><article><span>2</span><h3>Try and adapt</h3><p>Open a prompt, copy its text, and tailor it to your own context.</p></article><article><span>3</span><h3>Save or share</h3><p>Sign in to keep favorites or contribute a prompt to the library.</p></article></div>
      </section>

      <section className="about-cta"><div><span className="eyebrow">Start exploring</span><h2>Your next useful prompt might already be here.</h2></div><Link className="btn" to="/explore">Browse prompts <span aria-hidden="true">→</span></Link></section>
    </div>
  );
}

export default About;
