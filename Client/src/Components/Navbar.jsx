import React, { useState } from "react";
import { NavLink } from "react-router-dom";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-sky-400 font-semibold"
      : "hover:text-sky-400 transition";

  return (
    <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
      <div className=" px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <NavLink
            to="/"
            className="text-2xl font-bold text-sky-400"
          >
            Taha Store
          </NavLink>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 font-medium">
            <li>
              <NavLink to="/" className={navLinkClass}>
                Home
              </NavLink>
            </li>

            <li>
              <NavLink to="/products" className={navLinkClass}>
                Products
              </NavLink>
            </li>

            <li>
              <NavLink to="/blogs" className={navLinkClass}>
                Blogs
              </NavLink>
            </li>

            <li>
              <NavLink to="/contact" className={navLinkClass}>
                Contact
              </NavLink>
            </li>
          </ul>

          {/* Desktop Button */}
          <button className="hidden md:block bg-sky-500 hover:bg-sky-600 px-4 py-2 rounded-lg font-semibold transition">
            Login
          </button>

          {/* Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-3xl"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? "max-h-96 py-4" : "max-h-0"
          }`}
        >
          <ul className="flex flex-col gap-4 font-medium">
            <li>
              <NavLink
                to="/"
                className={navLinkClass}
                onClick={() => setIsOpen(false)}
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/products"
                className={navLinkClass}
                onClick={() => setIsOpen(false)}
              >
                Products
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/blogs"
                className={navLinkClass}
                onClick={() => setIsOpen(false)}
              >
                Blogs
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/contact"
                className={navLinkClass}
                onClick={() => setIsOpen(false)}
              >
                Contact
              </NavLink>
            </li>

            <li>
              <button className="w-full bg-sky-500 hover:bg-sky-600 px-4 py-2 rounded-lg font-semibold transition">
                Login
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};