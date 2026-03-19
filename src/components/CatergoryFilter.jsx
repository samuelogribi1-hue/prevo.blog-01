function CategoryFilter({ setCategory }) {
  const categories = ["All", "Tech", "Lifestyle", "Sports", "News"];

  return (
    <div>
      {categories.map((cat) => (
        <button key={cat} onClick={() => setCategory(cat)}>
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;