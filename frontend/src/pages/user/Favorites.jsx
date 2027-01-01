
import React, { useEffect, useState } from "react";
import PromptCard from "../../components/PromptCard";
import api from "../../services/api";

function Favorites() {

  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const getFavorites = async () => {
      try {
        const data = await api("/favorites");
        setFavorites(data.favorites || []);
      } catch (error) {
        console.log(error.message);
      }
    };

    getFavorites();
  }, []);

  return (
    <div>

      <h1>My Favorite Prompts</h1>

      {favorites.length === 0 ? (
        <p>No Favorite Prompts Found.</p>
      ) : (
        favorites.map((favorite) => (
          <PromptCard
            key={favorite._id}
            prompt={favorite.prompt || favorite}
          />
        ))
      )}

    </div>
  );
}

export default Favorites;
