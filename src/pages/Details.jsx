import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function Details() {
  const { id } = useParams();
  const { addToCart } = useShop();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await res.json();
      setProduct(data);
    };
    fetchProduct();
  }, [id]);

  if (!product) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <p className="text-lg font-semibold animate-pulse">
          Loading...
        </p>
      </div>
    );
  }

  /* 🔹 DESTRUCTURING */
  const {
    title,
    price,
    description,
    image,
    rating: { rate, count },
  } = product;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="grid md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-xl p-6">

        {/* Image */}
        <div className="flex justify-center items-center bg-gray-50 rounded-xl p-6">
          <img
            src={image}
            alt={title}
            className="h-[320px] object-contain hover:scale-105 transition duration-300"
          />
        </div>

        {/* Content */}
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
            {title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-green-100 text-green-700 text-sm px-3 py-1 rounded-full font-semibold">
              ⭐ {rate}
            </span>
            <span className="text-gray-500 text-sm">
              ({count} reviews)
            </span>
          </div>

          {/* Price */}
          <p className="text-2xl font-bold text-green-600 mb-4">
            ₹ {price}
          </p>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed mb-6">
            {description}
          </p>

          {/* Actions */}
          <div className="flex gap-4">
            <NavLink to="/products">
              <button className="px-6 py-2 border border-gray-400 rounded-lg hover:bg-gray-100 transition">
                Back
              </button>
            </NavLink>

            <button
              onClick={() => addToCart(product)}
              className="px-6 py-2 bg-[#6603fc] text-white rounded-lg hover:bg-[#7a2dff] transition"
            >
              Add to Cart
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
