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
      subLinks: [
        { name: "Company history and background", path: "/about-us/history" },
        { name: "Meet the team", path: "/about-us/team" },
        { name: "Our philosophy and approach", path: "/about-us/philosophy" },
        { name: "Testimonials from clients", path: "/about-us/testimonials" },
        {
          name: "Press and media coverage",
          path: "/about-us/media",
          external: true,
        },
        { name: "Video gallery", path: "/about-us/videos" },
      ],
    },
    {
      name: "Services",
      path: "/services",
      subLinks: [
        { name: "Education consultancy services", path: "/services/education" },
        {
          name: "Children's books and learning materials",
          path: "/services/books",
        },
        { name: "Other related services", path: "/services/other" },
      ],
    },
    { name: "Projects", path: "/projects" },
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
            src="https://res.cloudinary.com/nrob/image/upload/v1683647458/tip%20top%20consultancy/kq5ut31yob4ogmskmqkf.jpg"
            alt="logo"
          />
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
