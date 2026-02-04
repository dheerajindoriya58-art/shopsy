import React from 'react';
import { useShop } from '../context/ShopContext';
import { FaCartPlus } from 'react-icons/fa';

export default function CartPage() {
  const { cart, removeFromCart, addToCart, total, clearCart } = useShop();

  return (
    <div className="max-w-4xl mx-auto mt-8 px-4">
      
      <h1 className="text-center text-2xl font-bold mb-6">
        Shopping Cart
      </h1>

      {cart.length === 0 && (
        <p className=" flex items-center justify-center text-[#6603fc]">
          Your cart is empty  <FaCartPlus className='ml-2'/>
        </p>
      )}

      {cart.map((product) => (
        <div
          key={product.id}
          className="flex flex-col sm:flex-row items-center gap-4 p-4 mb-4 bg-white rounded-xl shadow"
        >
          {/* Image */}
          <img
            src={product.image}
            alt={product.title}
            className="w-[90px] h-[90px] object-contain"
          />

          {/* Title + Price */}
          <div className="flex-1 text-center sm:text-left">
            <h2 className="font-semibold text-gray-800">
              {product.title}
            </h2>
            <p className="text-green-600 font-bold mt-1">
              ₹ {product.price}
            </p>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => removeFromCart(product)}
              className="w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-100"
            >
              −
            </button>

            <span className="font-semibold">
              {product.qty}
            </span>

            <button
              onClick={() => addToCart(product)}
              className="w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-100"
            >
              +
            </button>
          </div>
        </div>
      ))}

      {cart.length > 0 && (
        <div className="flex justify-between items-center mt-6 p-5 bg-gray-100 rounded-xl">
          <button
            onClick={clearCart}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
          >
            Clear Cart
          </button>

          <p className="text-lg font-bold">
            Total: ₹{total.toFixed(2)}
          </p>
        </div>
      )}

    </div>
  );
}
