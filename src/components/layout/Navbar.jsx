import React, { useEffect, useRef, useState } from "react";
import icon from "../../assets/images/icon.png";
import { NavLink } from "react-router-dom";
import { Menu, WifiLowIcon, X } from "lucide-react";
import { navLinks } from "../../data/navbar/navLinks";

const Navbar = () => {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  // click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenu(false);
      }
    };
    window.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  // lock screen
  useEffect(() => {
    if (menu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menu]);
  // navbar blur
  useEffect(() => {
    const handleScrolled = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScrolled);
    return () => {
      window.removeEventListener("scroll", handleScrolled);
    };
  }, []);
  //
  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full shadow-sm z-50 ${scrolled ? "bg-deepNavy/70 backdrop-blur-md shadow-md" : "bg-deepNavy"}`}
      >
        <div className="container">
          <div className="flex items-center justify-between py-2">
            {/* logo */}
            <div className="flex items-center gap-2">
              <img src={icon} alt="icon" className="h-12" />
              <h1 className="text-whiteSmoke text-xl md:text-2xl font-bold">
                Nirwana <span className="text-oceanBlue">Fishing</span>
              </h1>
            </div>
            {/* navigasi */}
            <nav
              ref={menuRef}
              className={`nav-layout ${menu ? "translate-x-0" : "translate-x-full md:translate-x-0"}`}
            >
              <ul className="flex flex-col md:flex-row items-center gap-10 md:gap-8 mt-4 md:mt-0">
                {navLinks.map((item, index) => (
                  <li key={index}>
                    <NavLink
                      className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                      }
                      to={item.path}
                    >
                      {item.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            {/* menu */}
            <div className="md:hidden">
              {menu ? (
                <button onClick={() => setMenu(false)}>
                  <X className="w-6 h-6 text-whiteSmoke hover:text-oceanBlue transition" />
                </button>
              ) : (
                <button onClick={() => setMenu(true)}>
                  <Menu className="w-6 h-6 text-whiteSmoke hover:text-oceanBlue transition" />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>
      {/* overlay */}
      {menu && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm md:hidden z-40" />
      )}
    </>
  );
};

export default Navbar;
