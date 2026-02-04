import React, { useState } from "react";
import { useShop } from "../context/ShopContext";
import { NavLink } from "react-router-dom";
import { FaCartPlus } from "react-icons/fa";

export default function Header() {
  const { cart, searchProducts } = useShop();
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    searchProducts(value);
  };

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-1 ${
      isActive ? "text-[#6603fc] font-bold" : "hover:text-[#6603fc]"
    }`;

  return (
    <header className="w-full shadow-md bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-[80px] flex items-center justify-between">

        {/* LOGO */}
        <h1 className="text-[26px] font-bold text-[#6603fc]">
          Shopsy
        </h1>

        {/* SEARCH (Desktop) */}
        <div className="hidden md:block">
          <input
            type="text"
            placeholder="Search for products..."
            value={search}
            onChange={handleSearch}
            className="w-[380px] py-2 px-5 border rounded-full focus:outline-none focus:ring-1 focus:ring-[#6603fc]"
          />
        </div>

        {/* NAV */}
        <ul className="flex gap-6 items-center font-medium">
          <li>
            <NavLink to="/" className={linkStyle}>
              Home
            </NavLink>
          </li>

          <li className="relative">
            <NavLink to="/cart" className={linkStyle}>
              <FaCartPlus />
              Cart
            </NavLink>

            {cart.length > 0 && (
              <span className="absolute -top-3 -right-[17px] min-w-[20px] h-[20px] 
              flex items-center justify-center bg-[#6603fc] text-white 
              text-xs font-semibold rounded-full px-1">
                {cart.length}
              </span>
            )}
          </li>

          <li>
            <NavLink to="/contact" className={linkStyle}>
              Contact
            </NavLink>
          </li>
        </ul>
      </div>

      {/* MOBILE SEARCH */}
      <div className="md:hidden px-4 pb-3">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={handleSearch}
          className="w-full py-2 px-4 border rounded-full focus:outline-none focus:ring-1 focus:ring-[#6603fc]"
        />
      </div>
    </header>
  );
}
