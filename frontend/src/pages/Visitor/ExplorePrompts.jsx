import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PromptCard from "../../components/PromptCard";
import api from "../../services/api";

const PAGE_SIZE = 12;

function ExplorePrompts() {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get("search") || "";
  const categoryId = searchParams.get("categoryId") || "";
  const tagId = searchParams.get("tag") || "";
  const [retryCount, setRetryCount] = useState(0);
  const filterKey = `${keyword}\u0000${categoryId}\u0000${tagId}`;
  const queryKey = `${filterKey}\u0000${retryCount}`;
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [prompts, setPrompts] = useState([]);
  const [loadedQueryKey, setLoadedQueryKey] = useState("");
  const [optionsLoading, setOptionsLoading] = useState(true);
  const [queryError, setQueryError] = useState({ key: "", message: "" });
  const [optionsError, setOptionsError] = useState("");
  const [visibleState, setVisibleState] = useState({ key: "", count: PAGE_SIZE });
  const loading = loadedQueryKey !== queryKey;
  const error = queryError.key === queryKey ? queryError.message : "";
  const visibleCount = visibleState.key === queryKey ? visibleState.count : PAGE_SIZE;

  useEffect(() => {
    let active = true;
    Promise.all([api.get("/categories?activeOnly=true"), api.get("/tags?activeOnly=true")])
      .then(([categoryResponse, tagResponse]) => {
        if (!active) return;
        setCategories(categoryResponse.data.data || []);
        setTags(tagResponse.data.data || []);
      })
      .catch((err) => { if (active) setOptionsError(err.response?.data?.message || "Some filters could not be loaded."); })
      .finally(() => { if (active) setOptionsLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    const query = new URLSearchParams();
    if (keyword.trim()) query.set("keyword", keyword.trim());
    if (categoryId) query.set("categoryId", categoryId);
    if (tagId) query.set("tag", tagId);

    const request = query.toString()
      ? api.get(`/search?${query.toString()}`)
      : api.get("/prompts/public");

    request.then((response) => {
      if (active) {
        setPrompts(response.data.data || []);
        setQueryError({ key: queryKey, message: "" });
        setLoadedQueryKey(queryKey);
      }
    }).catch((err) => {
      if (active) {
        setQueryError({ key: queryKey, message: err.response?.data?.message || "Unable to load prompts. Please try again." });
        setLoadedQueryKey(queryKey);
      }
    });
    return () => { active = false; };
  }, [keyword, categoryId, tagId, queryKey]);

  const updateFilter = (name, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(name, value);
    else next.delete(name);
    setSearchParams(next);
  };

  const handleSearch = (event) => {
    event.preventDefault();
    updateFilter("search", new FormData(event.currentTarget).get("search")?.toString().trim() || "");
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  const hasFilters = Boolean(keyword || categoryId || tagId);
  const visiblePrompts = prompts.slice(0, visibleCount);

  return (
    <div className="explore-page public-page-shell">
      <header className="page-heading public-page-heading">
        <span className="eyebrow">Community library</span>
        <h1>Explore prompts for your next idea.</h1>
        <p>Search public prompts, browse by category, or narrow the library by tag.</p>
      </header>

      <section className="explore-toolbar" aria-label="Search and filter prompts">
        <form className="explore-search-form" onSubmit={handleSearch}>
          <label htmlFor="explore-search">Search prompts</label>
          <div className="explore-search-control"><input key={keyword} id="explore-search" name="search" type="search" defaultValue={keyword} placeholder="Try writing, planning, coding..." /><button className="btn" type="submit">Search library</button></div>
        </form>
        <div className="explore-filter-fields">
          <label>Category
            <select value={categoryId} disabled={optionsLoading} onChange={(event) => updateFilter("categoryId", event.target.value)}>
              <option value="">All categories</option>
              {categories.map((category) => <option key={category._id} value={category._id}>{category.categoryName}</option>)}
            </select>
          </label>
          <label>Tag
            <select value={tagId} disabled={optionsLoading} onChange={(event) => updateFilter("tag", event.target.value)}>
              <option value="">All tags</option>
              {tags.map((tag) => <option key={tag._id} value={tag._id}>{tag.tagName}</option>)}
            </select>
          </label>
          {hasFilters && <button className="clear-filters-btn" type="button" onClick={clearFilters}>Clear filters</button>}
        </div>
        {optionsError && <p className="inline-note" role="status">{optionsError}</p>}
      </section>

      <div className="explore-results-heading"><h2>{hasFilters ? "Matching prompts" : "Recent public prompts"}</h2>{!loading && <span>{prompts.length} {prompts.length === 1 ? "prompt" : "prompts"}</span>}</div>
      {error && <p className="form-error" role="alert">{error}</p>}
      {loading ? <div className="section-state" role="status"><span className="loading-spinner" aria-hidden="true" />Loading prompts from the library...</div> : error ? (
        <div className="public-empty-state"><span aria-hidden="true">!</span><h2>Prompts could not be loaded</h2><p>Check your connection and try again.</p><button className="btn" type="button" onClick={() => setRetryCount((count) => count + 1)}>Try again</button></div>
      ) : prompts.length === 0 ? (
        <div className="public-empty-state"><span aria-hidden="true">⌕</span><h2>{hasFilters ? "No prompts match these filters" : "The library is ready for its first prompt"}</h2><p>{hasFilters ? "Try another keyword, category, or tag to broaden your search." : "Check back soon or create an account to share a prompt with the community."}</p>{hasFilters && <button className="btn" type="button" onClick={clearFilters}>Show all prompts</button>}</div>
      ) : (
        <>
          <div className="prompt-grid explore-prompt-grid">{visiblePrompts.map((prompt) => <PromptCard key={prompt._id} prompt={prompt} />)}</div>
          {visibleCount < prompts.length && <div className="load-more-wrap"><button className="secondary-action-btn" type="button" onClick={() => setVisibleState({ key: queryKey, count: visibleCount + PAGE_SIZE })}>Load more prompts</button></div>}
        </>
      )}
    </div>
  );
}

export default ExplorePrompts;
