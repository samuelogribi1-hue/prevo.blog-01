import { useState, useEffect } from "react";
import Post from "../components/Post";

function Profile({ viewedUsername }) {
  // Load current user from localStorage safely
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("currentUser"));
    return saved || { username: "Prevo", avatar: "", followers: [], following: [] };
  });

  const [viewedUser, setViewedUser] = useState(() => ({
    username: "",
    avatar: "",
    followers: [],
    following: [],
  }));
  const [posts, setPosts] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [username, setUsername] = useState(currentUser.username);
  const [avatar, setAvatar] = useState(currentUser.avatar);
  const [isFollowing, setIsFollowing] = useState(false);

  // Load viewed user and posts
  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.username === viewedUsername) || currentUser;

    const safeUser = {
      username: user.username || "",
      avatar: user.avatar || "",
      followers: user.followers || [],
      following: user.following || [],
    };

    setViewedUser(safeUser);

    const savedPosts = JSON.parse(localStorage.getItem("posts")) || [];
    setPosts(savedPosts.filter(p => p.author === safeUser.username));

    if (currentUser.username !== safeUser.username) {
      setIsFollowing(safeUser.followers.includes(currentUser.username));
    }
  }, [viewedUsername, currentUser]);

  const handleFollow = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map(u => {
      if (u.username === currentUser.username) {
        const following = isFollowing
          ? (u.following || []).filter(f => f !== viewedUser.username)
          : [...(u.following || []), viewedUser.username];
        return { ...u, following };
      }
      if (u.username === viewedUser.username) {
        const followers = isFollowing
          ? (u.followers || []).filter(f => f !== currentUser.username)
          : [...(u.followers || []), currentUser.username];
        return { ...u, followers };
      }
      return u;
    });
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    setIsFollowing(!isFollowing);
    setViewedUser(prev => ({
      ...prev,
      followers: isFollowing
        ? (prev.followers || []).filter(f => f !== currentUser.username)
        : [...(prev.followers || []), currentUser.username]
    }));
  };

  const handleUpdate = () => {
    if (!username) return alert("Username cannot be empty");

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map(u =>
      u.username === currentUser.username
        ? { ...u, username, avatar }
        : u
    );
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    const updatedUser = { ...currentUser, username, avatar };
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));
    setCurrentUser(updatedUser);
    setViewedUser(updatedUser);

    const allPosts = JSON.parse(localStorage.getItem("posts")) || [];
    const updatedPosts = allPosts.map(p =>
      p.author === currentUser.username
        ? { ...p, author: username, avatar }
        : p
    );
    localStorage.setItem("posts", JSON.stringify(updatedPosts));
    setPosts(updatedPosts.filter(p => p.author === username));

    setIsEditing(false);
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <img
          src={avatar || ""}
          alt="avatar"
          className="avatar-large"
          onClick={() => isEditing && document.getElementById("avatarInput").click()}
          style={{ cursor: isEditing ? "pointer" : "default" }}
        />

        {isEditing ? (
          <>
            <input
              id="avatarInput"
              type="file"
              style={{ display: "none" }}
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = () => setAvatar(reader.result);
                  reader.readAsDataURL(file);
                }
              }}
            />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="username-input"
            />
          </>
        ) : (
          <h2>{viewedUser.username}</h2>
        )}

        <p>
          {(viewedUser.followers || []).length} Followers | {(viewedUser.following || []).length} Following
        </p>

        {currentUser.username === viewedUser.username ? (
          <>
            <button onClick={() => (isEditing ? handleUpdate() : setIsEditing(true))}>
              {isEditing ? "Save" : "Edit Profile"}
            </button>
            {isEditing && <button onClick={() => setIsEditing(false)} style={{ marginLeft: "10px" }}>Cancel</button>}
          </>
        ) : (
          <button onClick={handleFollow}>
            {isFollowing ? "Unfollow" : "Follow"}
          </button>
        )}
      </div>

      <div className="profile-posts">
        {posts.length === 0 && <p>No posts yet.</p>}
        {posts.map(post => (
          <Post key={post.id} post={post} currentUser={currentUser} />
        ))}
      </div>
    </div>
  );
}

export default Profile;