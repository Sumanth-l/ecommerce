import { useEffect, useState, useContext } from "react";
import "./Home.css";
import { SearchContext } from "./SearchContext";
import { CartContext } from "../pages/CartContext";

export default function Home() {
  const [cloth, setCloth] = useState([]);
  const [category, setCategory] = useState("all");

  const { search } = useContext(SearchContext);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((json) => setCloth(json));
  }, []);

  
  const categoryFiltered =
    category === "all"
      ? cloth
      : cloth.filter((item) => item.category === category);

 
  const filteredCloth = categoryFiltered.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home-container">
    
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="all">All</option>
        <option value="men's clothing">Men</option>
        <option value="women's clothing">Women</option>
        <option value="electronics">Electronics</option>
        <option value="jewelery">Jewellery</option>
      </select>

      <div className="product-grid">
        {filteredCloth.map((cl) => (
          <div key={cl.id} className="brand-card">
            <div className="image-container">
              <img src={cl.image} alt={cl.title} />
            </div>

            <div className="brand-desc">
              <h2>{cl.title}</h2>
              <p>{cl.description}</p>
              <h3>₹ {cl.price}</h3>

              <button onClick={() => addToCart(cl)} className="cart-btn">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
