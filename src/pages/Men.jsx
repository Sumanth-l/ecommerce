import { useEffect, useState } from "react"
import { useContext } from "react"
import { CartContext } from "../pages/CartContext";

export default function Men(){

    const[men,setMen]=useState([])

    const { addToCart } = useContext(CartContext);

    useEffect(()=>{
       fetch("https://fakestoreapi.com/products/category/men's%20clothing").then((res)=>res.json()).then((json)=>setMen(json))
    },[])


return(
<div className="home-container">
      <div className="product-grid">
        {men.map((cl) => (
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
)
}