import { useState } from "react";

function SearchBar({ setSearchTerm }) {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    setValue(e.target.value);
    setSearchTerm(e.target.value);
  };

  return (
    <input
      type="text"
      placeholder="Search posts..."
      value={value}
      onChange={handleChange}
    />
  );
}

export default SearchBar;