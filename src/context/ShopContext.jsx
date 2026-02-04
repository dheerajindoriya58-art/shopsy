import { createContext, useContext, useEffect, useState } from "react";

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });
  
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortPrice, setSortPrice] = useState('');

  useEffect(() => {

    const fetchProducts = async () => {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
      console.log(data);

      const uniqueCategories = [
        "all",
        ...new Set(data.map((item) => item.category))
      ]
      setCategory(uniqueCategories);
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    localStorage.setItem(cart, JSON.stringify(cart));
  });

  const addToCart = (product) => {
    const exists = cart.find(item => item.id === product.id);

    if (exists) {
      setCart(
        cart.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (product) => {
    if (product.qty === 1) {
      setCart(cart.filter(item => item.id !== product.id));
    } else {
      setCart(
        cart.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
      );
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const searchProducts = (value) => {
    setSearchTerm(value);
  }

  const selectCategories = (category) => {
    setActiveCategory(category);
  }

  const filterProducts = products.filter((p) => {

    const matchFilter = p.title.toLowerCase().includes(searchTerm.toLowerCase())

    const matchCategory = activeCategory === "all"
      ? true
      : p.category === activeCategory;

    return matchFilter && matchCategory;
  })
  .sort((a, b) => {
    if (sortPrice === "low-high") {
      return a.price - b.price;
    };

    if (sortPrice === "high-low") {
      return b.price - a.price;
    }

    if (sortPrice === "a-z") {
      return a.title.localeCompare(b.title)
    }

    return 0
  });

  const sortProduct = (type) => {
    setSortPrice(type);
  }

  const resetFilters = () => {
    setSearchTerm('');
    setActiveCategory('all');
    setSortPrice('');
  }

  return (
    <ShopContext.Provider
      value={{
        cart,
        products: filterProducts,
        addToCart,
        removeFromCart,
        clearCart,
        total,
        searchProducts,
        category,
        activeCategory,
        selectCategories,
        sortPrice,
        sortProduct,
        resetFilters,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => useContext(ShopContext);
