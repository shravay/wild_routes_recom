import { useEffect, useState, useContext } from "react";
import api from "../services/api.js";
import PostCard from "../components/PostCard.jsx";
import { AuthContext } from "../context/AuthContext.jsx";

export default function HomeFeedPage() {
  const [posts, setPosts] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    api.get("/feed").then(res => setPosts(res.data));
    if (user) {
      api.get(`/recommendations/${user.id}`).then(res => setRecommendations(res.data));
    }
  }, [user]);

  const destinations = [
    { name: "Yosemite National Park", image: "https://via.placeholder.com/300x200?text=Yosemite", description: "Iconic granite cliffs and waterfalls" },
    { name: "Patagonia", image: "https://via.placeholder.com/300x200?text=Patagonia", description: "Rugged mountains and glaciers" },
    { name: "Bali", image: "https://via.placeholder.com/300x200?text=Bali", description: "Tropical beaches and rice terraces" },
  ];

  return (
    <div className="page feed-page">
      <div className="explore-section">
        <h2 className="section-title">Explore Destinations</h2>
        <div className="destinations-grid">
          {destinations.map((dest, index) => (
            <div key={index} className="destination-card">
              <img src={dest.image} alt={dest.name} className="destination-image" />
              <div className="destination-info">
                <h3>{dest.name}</h3>
                <p>{dest.description}</p>
                <button className="explore-btn">Explore</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {recommendations.length > 0 && (
        <div className="recommendations-section">
          <h3 className="section-title">Recommended for You</h3>
          {recommendations.map(p => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      )}
      <div className="feed-section">
        <h3 className="section-title">Your Feed</h3>
        {posts.map(p => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
    </div>
  );
}

