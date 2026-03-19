import { useState } from "react";

function PostForm({ currentUser, addPost }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) return;

    const newPost = {
      id: Date.now(),
      title,
      content,
      category: "All",
      likes: 0,
      comments: [],
      author: currentUser.username,
      avatar: currentUser.avatar
    };

    addPost(newPost);
    setTitle("");
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" />
      <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="What's on your mind?" />
      <button type="submit">Post</button>
    </form>
  );
}

export default PostForm;