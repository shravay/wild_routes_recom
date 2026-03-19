import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api.js";
import PostCard from "../components/PostCard.jsx";

export default function ProfilePage() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api.get(`/users/${id}`).then(res => setProfile(res.data));
  }, [id]);

  if (!profile) return <div className="page loading">Loading...</div>;

  const { user, posts, followersCount, followingCount } = profile;

  return (
    <div className="page profile-page">
      <div className="profile-hero">
        <div className="profile-banner"></div>
        <div className="profile-info">
          <img
            src={user.profilePhotoUrl || "https://via.placeholder.com/120"}
            alt={user.username}
            className="profile-avatar"
          />
          <div className="profile-details">
            <h1 className="profile-name">{user.username}</h1>
            <p className="profile-bio">{user.bio}</p>
            <p className="profile-interests">{user.travelInterests}</p>
            <div className="profile-stats">
              <div className="stat">
                <span className="stat-number">{posts.length}</span>
                <span className="stat-label">Posts</span>
              </div>
              <div className="stat">
                <span className="stat-number">{followersCount}</span>
                <span className="stat-label">Followers</span>
              </div>
              <div className="stat">
                <span className="stat-number">{followingCount}</span>
                <span className="stat-label">Following</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="profile-posts">
        {posts.map(p => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
    </div>
  );
}

