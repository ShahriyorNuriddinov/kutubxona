import React from "react";
import { NavLink } from "react-router-dom";
import About from "./../pages/About";
import Contact from "./../pages/Contact";
import Blog from "./../pages/Blog";
import Product from "./../pages/Product";
import img from "../assets/shopping-logo.svg";
const Header = () => {
  return (
    <div>
      <div className="flex items-center justify-between py-5">
        <div className="">
          <img className="size-15" src={img} alt="" />
        </div>
        <ul className="flex items-center gap-4">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "text-red-500" : "")}
          >
            Home
          </NavLink>
          <NavLink
            to="/About"
            className={({ isActive }) => (isActive ? "text-red-500" : "")}
          >
            About
          </NavLink>
          <NavLink
            to="/Product"
            className={({ isActive }) => (isActive ? "text-red-500" : "")}
          >
            Product
          </NavLink>
          <NavLink
            to="/Contact"
            className={({ isActive }) => (isActive ? "text-red-500" : "")}
          >
            Contact
          </NavLink>
          <NavLink
            to="/Blog"
            className={({ isActive }) => (isActive ? "text-red-500" : "")}
          >
            Blog
          </NavLink>
        </ul>
        <div className="">
          <button className="p-2 bg-cyan-200">sign out</button>
        </div>
      </div>
    </div>
  );
};

export default Header;
