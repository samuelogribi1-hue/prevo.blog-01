function Trending({ posts }) {

  const trending = [...posts]
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 5);

  return (
    <div className="trending">
      <h3>🔥 Trending</h3>

      {trending.length === 0 && <p>No trending posts yet.</p>}

      {trending.map((post) => (
        <div key={post.id} className="trending-post">
          {post.image && <img src={post.image} alt="preview" className="trending-img" />}
          <div>
            <p className="trending-title">{post.title}</p>
            <span>❤️ {post.likes}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Trending;