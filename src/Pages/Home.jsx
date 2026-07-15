import React from "react";
import Nav from "./Nav";
import Aout from "./About";
import Footer from "./Footer";
import { Link } from "react-router-dom";

const Home = () => {
  const navLink = [
    { id: 1, page: "Home", path: "/" },
    { id: 1, page: "Nav", path: "/nav" },
    { id: 2, page: "About", path: "/about" },
    { id: 3, page: "Footer", path: "/footer" },
  ];
  return (
    <div className="home-box">
      {navLink.map((link) => (
        <Link to={link.path} key={link.id}>
          <button>Click to {link.page}</button>
        </Link>
      ))}
    </div>
  );
};

export default Home;