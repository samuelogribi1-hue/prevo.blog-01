import { useState, useEffect } from "react";
import Post from "../components/Post";
import Trending from "../components/Trending";

function Explore() {
  const [posts, setPosts] = useState([]);
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser")) || {
      username: "Prevo",
      avatar: "",
      followers: [],
      following: []
    }
  );

  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem("posts")) || [];
    setPosts(savedPosts);
  }, []);

  const likePost = (id) => {
    const updated = posts.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p);
    setPosts(updated);
    localStorage.setItem("posts", JSON.stringify(updated));
  };

  const deletePost = (id) => {
    const updated = posts.filter(p => p.id !== id);
    setPosts(updated);
    localStorage.setItem("posts", JSON.stringify(updated));
  };

  return (
    <div className="layout">
      <div className="feed">
        <h2>🔍 Explore</h2>
        {posts.map(post => (
          <Post
            key={post.id}
            post={post}
            likePost={likePost}
            deletePost={deletePost}
            currentUser={currentUser}
          />
        ))}
      </div>

      <Trending posts={posts} />
    </div>
  );
}

export default Explore;