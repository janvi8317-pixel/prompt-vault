
import React, { useEffect, useState } from "react";
import PromptCard from "../../components/PromptCard";
import api from "../../services/api";

function Favorites() {

  const [favorites, setFavorites] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getFavorites = async () => {
      try {
        const response = await api("/favorites");
        setFavorites(response.data.data || []);
      } catch (error) {
        setError(error.response?.data?.message || "Unable to load favorites.");
      } finally {
        setLoading(false);
      }
    };

    getFavorites();
  }, []);

  const removeFavorite = async (id) => {
    try {
      await api(`/favorites/${id}`, { method: "DELETE" });
      setFavorites((items) => items.filter((favorite) => favorite._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Unable to remove favorite");
    }
  };

  return (
    <div>

      <h1>My Favorite Prompts</h1>
      {error && <p role="alert">{error}</p>}

      {loading ? <p>Loading favorites...</p> : favorites.length === 0 ? (
        <p>No Favorite Prompts Found.</p>
      ) : (
        favorites.map((favorite) => (
          <div key={favorite._id}>
            <PromptCard prompt={favorite.promptId || {}} />
            <button type="button" onClick={() => removeFavorite(favorite._id)}>Remove favorite</button>
          </div>
        ))
      )}

    </div>
  );
}

export default Favorites;
