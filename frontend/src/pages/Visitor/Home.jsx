import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SearchBar from "../../components/SearchBar";
import PromptCard from "../../components/PromptCard";
import api, { getAssetUrl } from "../../services/api";

const categoryIcons = ["✦", "⌘", "◉", "✎", "◇", "↗"];

function Home() {
  const [categories, setCategories] = useState([]);
  const [featuredPrompts, setFeaturedPrompts] = useState([]);
  const [categoryPromptCounts, setCategoryPromptCounts] = useState({});
  const [promptCount, setPromptCount] = useState(null);
  const [categoryCount, setCategoryCount] = useState(null);
  const [promptsUnavailable, setPromptsUnavailable] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.allSettled([
      api.get("/categories?activeOnly=true"),
      api.get("/prompts/public"),
    ]).then(([categoryResult, promptResult]) => {
      if (!active) return;
      const issues = [];
      if (categoryResult.status === "fulfilled") {
        const activeCategories = categoryResult.value.data.data || [];
        setCategories(activeCategories);
        setCategoryCount(activeCategories.length);
      } else {
        issues.push("Categories are temporarily unavailable.");
      }
      if (promptResult.status === "fulfilled") {
        const prompts = promptResult.value.data.data || [];
        setPromptCount(prompts.length);
        setFeaturedPrompts(prompts.filter((prompt) => prompt.isFeatured).slice(0, 3));
        const counts = {};
        prompts.forEach((prompt) => {
          const categoryId = prompt.categoryId?._id || prompt.categoryId;
          if (categoryId) counts[categoryId] = (counts[categoryId] || 0) + 1;
        });
        setCategoryPromptCounts(counts);
      } else {
        setPromptsUnavailable(true);
        issues.push("Featured prompts are temporarily unavailable.");
      }
      setError(issues.join(" "));
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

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
      <section className="public-section home-discover">
        <div className="section-heading-row">
          <div><span className="eyebrow">Start with a topic</span><h2>Popular categories</h2><p>Browse the library’s most active topics.</p></div>
          <Link className="text-link" to="/categories">All categories <span aria-hidden="true">→</span></Link>
        </div>
        {loading && <p className="section-state">Loading categories...</p>}
        {!loading && categories.length === 0 && <p className="section-state">{error || "Categories are being added. Explore the prompt library in the meantime."}</p>}
        <div className="home-category-grid">
          {[...categories].sort((a, b) => (categoryPromptCounts[b._id] || 0) - (categoryPromptCounts[a._id] || 0)).slice(0, 4).map((category, index) => (
            <Link className="home-category-card" to={`/explore?categoryId=${encodeURIComponent(category._id)}`} key={category._id}>
              <span className="home-category-visual">
                <span className="category-icon" aria-hidden="true" hidden={Boolean(category.image)}>{categoryIcons[index % categoryIcons.length]}</span>
                {category.image && <img src={getAssetUrl(category.image)} alt="" onError={(event) => { event.currentTarget.hidden = true; event.currentTarget.previousElementSibling.hidden = false; }} />}
              </span>
              <span><strong>{category.categoryName}</strong><small>{categoryPromptCounts[category._id] ?? "—"} public prompts · {category.description || "Explore ideas in this topic."}</small></span>
              <span className="category-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="public-section featured-section">
        <div className="section-heading-row">
          <div><span className="eyebrow">Picked from the library</span><h2>Featured prompts</h2><p>Community prompts selected to help you get started.</p></div>
          <Link className="text-link" to="/explore">Explore all prompts <span aria-hidden="true">→</span></Link>
        </div>
        {error && <p className="section-state" role="status">{error}</p>}
        {loading ? <p className="section-state">Loading featured prompts...</p> : featuredPrompts.length ? (
          <div className="prompt-grid">{featuredPrompts.map((prompt) => <PromptCard key={prompt._id} prompt={prompt} />)}</div>
        ) : <div className="public-empty-state"><span aria-hidden="true">✦</span><h3>{promptsUnavailable ? "Featured prompts could not load" : "Good ideas are taking shape"}</h3><p>{promptsUnavailable ? "The prompt library could not be reached just now. Try exploring the library directly." : "There are no featured prompts yet. Explore the full community library to find something useful."}</p><Link className="btn" to="/explore">Browse prompts</Link></div>}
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
      <section className="public-stats" aria-label="Prompt Vault library statistics">
        <div><strong>{promptCount === null ? "—" : promptCount.toLocaleString()}</strong><span>public prompts</span></div>
        <div><strong>{categoryCount === null ? "—" : categoryCount.toLocaleString()}</strong><span>active categories</span></div>
        <p>Real counts from the Prompt Vault library.</p>
      </section>
    </>
  );
}

export default Home;
