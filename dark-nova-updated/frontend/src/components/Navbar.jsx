import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { FaShoppingCart, FaBars } from "react-icons/fa";
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import logo from "../assets/takhleeqpublication.png";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

const Navbar = () => {
  const { cart } = useCart();
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [navConfig, setNavConfig] = useState(null);

  const fallback = useMemo(
    () => [
      { title: "Home", type: "link", path: "/" },
      { title: "About", type: "link", path: "/about" },
      {
        title: "Books",
        type: "dropdown",
        items: [
          { label: "All Books", path: "/books" },
          { label: "Class 9", path: "/books/class-9" },
          { label: "Class 10", path: "/books/class-10" },
          { label: "Class 11", path: "/books/class-11" },
          { label: "Class 12", path: "/books/class-12" },
        ],
      },
      { title: "Contact", type: "link", path: "/contact" },
    ],
    []
  );

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/nav`);
        if (mounted && res.data?.groups?.length) {
          setNavConfig(res.data.groups);
        }
      } catch {}
    })();
    return () => (mounted = false);
  }, []);

  const menu = navConfig || fallback;

  const navLinkStyle = ({ isActive }) =>
    `relative font-semibold transition-all duration-300 
     ${isActive ? "text-[#A52A2A]" : "text-gray-700"}
     after:absolute after:left-0 after:-bottom-1 after:h-[3px] after:w-0
     after:bg-[#A52A2A] after:transition-all after:duration-300
     hover:text-[#A52A2A] hover:after:w-full`;

  return (
    <nav className="sticky top-0 z-50 bg-[#FFF5F5]/90 backdrop-blur-xl border-b border-[#F1C0C0] shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src={logo}
            alt="Takhleeq Logo"
            className="h-16 w-auto transition-all duration-300 
                       group-hover:drop-shadow-[0_0_10px_#A52A2A]
                       group-hover:scale-105"
          />
          <span className="hidden sm:block text-2xl font-bold text-gray-800 
                           group-hover:text-[#A52A2A] transition">
            Takhleeq Publication
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden lg:flex items-center gap-8">
          {menu.map((g, idx) => {
            if (g.type === "link") {
              return (
                <NavLink key={idx} to={g.path} className={navLinkStyle}>
                  {g.title}
                </NavLink>
              );
            }

            return (
              <div
                key={idx}
                className="relative"
                onMouseEnter={() => setOpenDropdown(g.title)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <span className="font-semibold cursor-pointer text-gray-700 hover:text-[#A52A2A] transition">
                  {g.title}
                </span>

                {/* DROPDOWN */}
                <div
                  className={`absolute left-0 mt-3 w-56 rounded-2xl bg-white shadow-xl border border-[#F1C0C0] 
                  transition-all duration-300 origin-top 
                  ${
                    openDropdown === g.title
                      ? "opacity-100 scale-100 visible"
                      : "opacity-0 scale-95 invisible"
                  }`}
                >
                  {(g.items || []).map((item, i) => (
                    <Link
                      key={i}
                      to={item.path}
                      className="block px-4 py-3 text-sm font-medium text-gray-700 
                                 hover:bg-[#A52A2A] hover:text-white transition"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-5">
          <Link to="/cart" className="relative group">
            <FaShoppingCart className="text-2xl text-gray-700 group-hover:text-[#A52A2A] transition" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-gradient-to-r from-[#A52A2A] to-[#C14444] text-white text-xs px-2 rounded-full">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-2xl text-gray-700 hover:text-[#A52A2A] transition"
          >
            <FaBars />
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FFF5F5] border-t border-[#F1C0C0] shadow-md">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {menu.map((g, idx) =>
              g.type === "link" ? (
                <NavLink
                  key={idx}
                  to={g.path}
                  className="font-semibold text-gray-700 hover:text-[#A52A2A] transition"
                  onClick={() => setMobileOpen(false)}
                >
                  {g.title}
                </NavLink>
              ) : (
                <div key={idx}>
                  <div className="font-semibold text-gray-800">{g.title}</div>
                  <div className="ml-3 mt-2 flex flex-col gap-2">
                    {(g.items || []).map((item, i) => (
                      <Link
                        key={i}
                        to={item.path}
                        className="text-sm text-gray-600 hover:text-[#A52A2A]"
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;