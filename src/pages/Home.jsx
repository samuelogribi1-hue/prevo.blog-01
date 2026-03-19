import { useState, useEffect } from "react";
import Post from "../components/Post";
import Trending from "../components/Trending";

function Home() {
  const [posts, setPosts] = useState([]);
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser")) || {
      username: "Prevo",
      avatar: "",
      followers: [],
      following: []
    }
  );
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem("posts")) || [];
    setPosts(savedPosts);
  }, []);

  const addPost = () => {
    if (!title || !content) return;
    const newPost = {
      id: Date.now(),
      title,
      content,
      category: "All",
      likes: 0,
      comments: [],
      author: currentUser.username,
      avatar: currentUser.avatar,
      image
    };
    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem("posts", JSON.stringify(updatedPosts));
    setTitle("");
    setContent("");
    setImage("");
  };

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

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="layout">
      <div className="feed">
        <h2>🏠 Home</h2>

        <div className="post-form">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          <textarea
            placeholder="What's on your mind?"
            value={content}
            onChange={e => setContent(e.target.value)}
          />
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {image && <img src={image} alt="preview" className="post-preview" />}
          <button onClick={addPost}>Post</button>
        </div>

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

export default Home;