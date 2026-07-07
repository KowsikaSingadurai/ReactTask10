import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("low");

  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

const filteredProducts = products
  .filter((p) => category === "All" || p.category === category)
  .sort((a, b) =>
    sortOrder === "low"
      ? a.price - b.price
      : b.price - a.price
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Product List</h2>

      <select onChange={(e) => setCategory(e.target.value)}>
        <option>All</option>
        <option>Electronics</option>
        <option>Clothing</option>
      </select>

      <select onChange={(e) => setSortOrder(e.target.value)}>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>

      <ul>
        {filteredProducts.map((product) => (
          <li key={product.id}>
            {product.name} - {product.category} - ₹{product.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;