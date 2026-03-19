import { Link } from "react-router-dom";
import { useState } from "react";
import api from "../services/api.js";
import CommentSection from "./CommentSection.jsx";
import MapView from "./MapView.jsx";

export default function PostCard({ post }) {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes || 0);

  const handleLike = async () => {
    await api.post(`/posts/${post.id}/like`);
    setLiked(!liked);
    setLikesCount(liked ? likesCount - 1 : likesCount + 1);
  };

  return (
    <div className="post-card">
      <div className="post-header">
        {post.user && (
          <div className="post-user">
            <div className="avatar">
              {post.user.username.charAt(0).toUpperCase()}
            </div>
            <Link to={`/profile/${post.user.id}`} className="username">
              {post.user.username}
            </Link>
          </div>
        )}
      </div>
      {post.imageUrl && (
        <img src={post.imageUrl} alt={post.title} className="post-image" />
      )}
      <div className="post-body">
        <h3 className="post-title">{post.title}</h3>
        <p className="post-story">{post.story}</p>
        {post.route && (post.route.startLat != null || post.route.location) && (
          <div className="post-map">
            <MapView route={post.route} />
          </div>
        )}
        <div className="post-meta">
          <span>{post.location}</span>
        </div>
        <div className="post-actions">
          <button onClick={handleLike} className={`like-btn ${liked ? 'liked' : ''}`}>
            ❤️ {likesCount}
          </button>
          <Link to={`/posts/${post.id}`} className="comment-btn">
            💬 {(post.comments || []).length}
          </Link>
          <button className="share-btn">
            🔗 Share
          </button>
        </div>
        <CommentSection postId={post.id} comments={post.comments || []} />
      </div>
    </div>
  );
}


