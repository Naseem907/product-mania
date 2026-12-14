
import { useState } from "react";
import "./App.css";

const products = [
  { id: 1, name: "Headphones", price: 3000, img: "🎧" },
  { id: 2, name: "Smart Watch", price: 7900, img: "⌚" },
  { id: 3, name: "Keyboard", price: 4500, img: "⌨️" }
];

export default function App() {

  const [cart, setCart] = useState([]);
  const [checkout, setCheckout] = useState(false);

  // 1. Add product to cart
  function addToCart(product) {

    const existing = cart.find(
      (item) => item.id === product.id
    );

    if (existing) {
      increaseQuantity(product.id);
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  }

  // 2. Increase quantity
  function increaseQuantity(id) {

    setCart(cart.map((item) =>
      item.id === id
        ? { ...item, qty: item.qty + 1 }
        : item
    ));
  }

  // 3. Decrease quantity
  function decreaseQuantity(id) {

    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, qty: item.qty - 1 }
        : item
    );

    setCart(updatedCart.filter(
      (item) => item.qty > 0
    ));
  }

  // 4. Remove product
  function removeProduct(id) {

    setCart(cart.filter(
      (item) => item.id !== id
    ));
  }

  // 5. Calculate total bill
  const totalBill = cart.reduce(
    (total, item) => total + item.price * item.qty, 0
  );

  // 6. Calculate total quantity
  const totalQuantity = cart.reduce(
    (total, item) => total + item.qty, 0
  );

  return (
    <div className="container">

      <nav>
        <h1>Product Mania</h1>

        <button onClick={() => setCheckout(true)}>
          Cart ({totalQuantity})
        </button>
      </nav>

      {!checkout ? (

        <div>
          <h2>Our Products</h2>

          <div className="products">

            {products.map((product) => (
              <div className="product" key={product.id}>

                <div className="image">
                  {product.img}
                </div>

                <h3>{product.name}</h3>

                <p>Rs. {product.price}</p>

                <button onClick={() => addToCart(product)}>
                  Add to Cart
                </button>

              </div>
            ))}

          </div>

          <button onClick={() => setCheckout(true)}>
            Checkout
          </button>
        </div>

      ) : (

        <div className="checkout">

          <h2>Checkout Page</h2>

          {cart.length === 0 && (
            <p>Your cart is empty</p>
          )}

          {cart.map((item) => (
            <div className="cart-item" key={item.id}>

              <h3>{item.img} {item.name}</h3>

              <p>Rs. {item.price}</p>

              <button onClick={() => decreaseQuantity(item.id)}>
                -
              </button>

              <span>{item.qty}</span>

              <button onClick={() => increaseQuantity(item.id)}>
                +
              </button>

              <p>Rs. {item.price * item.qty}</p>

              <button
                className="remove"
                onClick={() => removeProduct(item.id)}
              >
                Remove
              </button>

            </div>
          ))}

          <h3>Total Quantity: {totalQuantity}</h3>

          <h2>Total Bill: Rs. {totalBill}</h2>

          <button onClick={() => setCheckout(false)}>
            Return to Homepage
          </button>

        </div>
      )}

    </div>
  );
}
