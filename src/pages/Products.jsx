import React from 'react';
import { useShop } from '../context/ShopContext';
import ProductCart from '../components/ProductCart';
import Sort from '../components/Sort';
import ResetFilters from '../components/ResetFilters';

function Products() {
  const { products, category, activeCategory, selectCategories } = useShop();

  return (
    <div className="max-w-[1070px] mx-auto px-4">

      <div className="mt-20 container mx-auto">

        {/* 🔹 Category + Sort */}
        <div className="grid grid-cols-1 md:grid-cols-[80%_auto] gap-5 mb-6">

          <div className="flex gap-4 flex-wrap">
            {category.map((cat) => (
              <button
                key={cat}
                onClick={() => selectCategories(cat)}
                className={`px-4 py-2 rounded-full capitalize border
                  ${activeCategory === cat
                    ? "bg-[#6603fc] text-white"
                    : "bg-white hover:bg-gray-100"
                  }`}
              >
                {cat}
              </button>
            ))}

          <ResetFilters />
          </div>
          
          <Sort />
        </div>

        {/* 🔹 Products Grid */}
        {products.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">
            No products found
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map((p) => (
              <ProductCart key={p.id} product={p} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default Products;
