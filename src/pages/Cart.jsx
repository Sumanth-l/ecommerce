import { useContext } from "react";
import { CartContext } from "./CartContext"
import image from '../assets/image.png'


export default function Cart() {
  const { cart } = useContext(CartContext);

  return (
    <div className="home-container">
    

      {cart.length === 0 ? (
        <img src={image} alt="title"/>
      ) : (
        <div className="product-grid">
          {cart.map((item, index) => (
            <div key={index} className="brand-card">
              <div className="image-container">
                <img src={item.image || item.thumbnail} alt={item.title} />
              </div>

              <div className="brand-desc">
                <h2>{item.title}</h2>
                <h3>₹ {item.price}</h3>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
