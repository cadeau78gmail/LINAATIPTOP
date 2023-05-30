import { Link, NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";
import { TbArrowsJoin2 } from "react-icons/tb";
import { useEffect } from "react";
import "./navigation.scss";

const NavBar = () => {
  const navLinks = [
    { name: "Home", path: "/" },
    {
      name: "About",
      path: "/about-us",
    },
    {
      name: "Services",
      path: "/services",
    },
    { name: "Gallery", path: "/resources" },
    { name: "Contact", path: "/contact-us" },
  ];

  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScroll = () => {
    if (window.pageYOffset > 100) {
      setIsSticky(true);
    } else {
      setIsSticky(false);
    }
  };
  const navClass = `navbar ${isSticky ? "sticky" : ""}`;
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className={navClass}>
      <div className="logo">
        <Link to="/">
          <img
            src="https://res.cloudinary.com/nrob/image/upload/v1685521829/tip%20top%20consultancy/zmyn7wtr7yauhd8f1bow.jpg"
            alt="logo"
          />
          <span>Tip top consultancy</span>
        </Link>
      </div>
      <nav className={isOpen ? "nav-animation show" : "nav-animation hide"}>
        {navLinks.map(({ name, path }) => (
          <NavLink key={name} to={path} onClick={closeMenu}>
            {name}
          </NavLink>
        ))}
      </nav>
      {/* <div> */}
      <span className="menu-icon" onClick={toggleMenu}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </span>
      {/* </div> */}
    </header>
  );
};

export default NavBar;
