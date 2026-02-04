import { useEffect, useState } from "react";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);

  // Load cart from localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(storedCart);
  }, []);

  // Delete item
  const handleRemove = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  if (cartItems.length === 0) {
    return <h2 className="text-center mt-10 text-gray-500">Your cart is empty.</h2>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-pink-600">🛒 Your Cart</h1>

      <ul className="space-y-4">
        {cartItems.map(item => (
          <li key={item.id} className="flex items-center justify-between p-4 border rounded-lg shadow">
            <div className="flex items-center gap-4">
              <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded" />
              <div>
                <h2 className="text-xl font-semibold">{item.title}</h2>
                <p className="text-gray-600">₹{item.price}</p>
              </div>
            </div>
            <button
              onClick={() => handleRemove(item.id)}
              className="text-sm px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className="text-right mt-6 text-lg font-semibold">
        Total: ₹{total.toFixed(2)}
      </div>
    </div>
  );
};

export default Cart;
