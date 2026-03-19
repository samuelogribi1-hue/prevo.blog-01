import { useState, useEffect } from "react";

function Post({ post, likePost, deletePost, updatePost, currentUser }) {
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    if (!currentUser || currentUser.username === post.author) return;
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const author = users.find(u => u.username === post.author) || {};
    setIsFollowing((author.followers || []).includes(currentUser.username));
  }, [post.author, currentUser]);

  const handleFollow = () => {
    if (!currentUser) return;

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map(u => {
      if (u.username === currentUser.username) {
        const following = isFollowing
          ? (u.following || []).filter(f => f !== post.author)
          : [...(u.following || []), post.author];
        return { ...u, following };
      }
      if (u.username === post.author) {
        const followers = isFollowing
          ? (u.followers || []).filter(f => f !== currentUser.username)
          : [...(u.followers || []), currentUser.username];
        return { ...u, followers };
      }
      return u;
    });
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    setIsFollowing(!isFollowing);
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <img src={post.avatar} alt="avatar" className="avatar-small" />
        <h3>{post.author}</h3>
        {currentUser.username !== post.author && (
          <button onClick={handleFollow}>
            {isFollowing ? "Unfollow" : "Follow"}
          </button>
        )}
      </div>
      <h4>{post.title}</h4>
      <p>{post.content}</p>
      {post.image && <img src={post.image} alt="post" className="post-image" />}
      <div className="post-actions">
        <button onClick={() => likePost(post.id)}>❤️ {post.likes}</button>
        {currentUser.username === post.author && (
          <button onClick={() => deletePost(post.id)}>Delete</button>
        )}
      </div>
    </div>
  );
}

export default Post;