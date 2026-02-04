import { useShop } from "../context/ShopContext";
import { NavLink } from "react-router-dom";

const ProductCart = ({ product }) => {
  const { addToCart } = useShop();

  const { title, price, image } = product;
  return (
    <div className="w-[240px] bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">

      {/* Image */}
      <div className="h-[180px] bg-gray-50 flex items-center justify-center p-4">
        <img
          src={image}
          alt={title}
          className="h-full object-contain group-hover:scale-105 transition duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h4 className="text-sm font-semibold text-gray-800 mb-2 line-clamp-2">
          {title}
        </h4>

        {/* Price */}
        <p className="text-lg font-bold text-green-600 mb-4">
          ₹ {price}
        </p>

        {/* Actions */}
        <div className="flex gap-2">
          
          <button
            onClick={() => addToCart(product)}
            className="flex-1 py-2 bg-[#6603fc] text-white text-sm rounded-lg hover:bg-[#7a2dff] transition"
          >
            Add to Cart
          </button>

          <NavLink
            to={`/products/${product.id}`}
            className="flex-1 py-2 border border-gray-300 text-center text-sm rounded-lg text-gray-700 hover:bg-gray-100 transition"
          >
            Details
          </NavLink>

        </div>
      </div>
    </div>
  );
};

export default ProductCart;
