import { useParams } from "react-router-dom";
import { flower_array } from "../Component/Data";
import { useEffect, useState } from "react";

const Productdesc = () => {
  const { id } = useParams();
  const flower = flower_array.find(item => item.id.toString() === id);
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  if (!flower) return <h2 className="text-center text-red-500">Product not found</h2>;

  const handleAddToCart = () => {
    const cart =JSON.parse(localStorage.getItem("cart")) || []
    const exists = cart.find(item => item.id === flower.id);

    if (!exists) {
      const updatedCart = [...cart, { ...flower, quantity: 1 }];
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      alert(`${flower.title} added to cart!`);
    } else {
      alert("This product is already in the cart.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-6 text-center text-pink-600">{flower.title}</h1>
      
      <div className="flex flex-col lg:flex-row items-center gap-8">
        {/* Image */}
        <div className="w-full lg:w-1/2">
          <img
            src={flower.image}
            alt={flower.title}
            className="w-full h-auto rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Info */}
        <div className="w-full lg:w-1/2 space-y-4">
          <p className="text-lg text-gray-700">{flower.description}</p>
          <p className="text-base text-gray-500">
            Flower Name: <span className="font-medium text-black">{flower.flower_name}</span>
          </p>
          <p className="text-lg font-semibold text-green-600">
            Price: ₹{flower.price}
          </p>

          {/* ✅ Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className="mt-4 px-6 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 transition"
          >
            Add to Cart
          </button>
        </div>
        <div className="flex flex-col lg:flex-row items-center gap-8">
        <div className="w-full lg:w-1/2">
          <img
            src={flower.thumbnail}
            alt={flower.title}
            className="w-full h-auto rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </div>
        </div>
      </div>
    </div>
   
  );
 
};

export default Productdesc;
