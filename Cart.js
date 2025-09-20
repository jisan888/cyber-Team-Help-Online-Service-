
import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cartItems, removeFromCart } = useContext(CartContext);

  const total = cartItems.reduce(
    (sum, item) => sum + parseFloat(item.price.replace("$", "")),
    0
  );

  const handleCheckout = () => {
    alert(`Checkout Successful! Total: $${total}`);
  };

  return (
    <div className="container">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>No items yet.</p>
      ) : (
        <div>
          {cartItems.map(item => (
            <div key={item.id} style={{ marginBottom: "10px" }}>
              {item.name} - {item.price} 
              <button onClick={() => removeFromCart(item.id)} style={{ marginLeft: "10px" }}>Remove</button>
            </div>
          ))}
          <h3>Total: ${total}</h3>
          <button onClick={handleCheckout}>Checkout</button>
        </div>
      )}
    </div>
  );
};

export default Cart;
