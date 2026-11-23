
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "./Cartcontext";

function Navbar({ search, setSearch }) {
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  let user = {};

  try {
    user = JSON.parse(localStorage.getItem("foodieUser") || "{}");
  } catch {
    user = {};
  }

  const token = localStorage.getItem("foodieToken");
  const isLoggedIn = Boolean(token && (user.id || user._id));
  const isRestaurantAdmin = user.role === "restaurantAdmin";
  const profileName = user.name || "Anjli";

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    localStorage.removeItem("foodieToken");
    localStorage.removeItem("foodieUser");
    navigate("/login");
    window.location.reload();
  };

  const linkClass =
    "hover:text-[#E3432E] transition whitespace-nowrap";

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#FAF8F2] border-b border-[#EAE5DA]">

      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-3">

        {/* TOP ROW */}
        <div className="flex items-center justify-between gap-3">

          {/* LOGO */}
          <a
            href="/#home"
            onClick={closeMenu}
            className="text-xl sm:text-2xl font-bold text-[#E3432E] shrink-0"
          >
            ✿ Foodie
          </a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden xl:flex items-center gap-5 text-sm font-medium text-[#2D3028]">

            <a href="/#home" className={linkClass}>Home</a>
            <a href="/#about" className={linkClass}>About</a>
            <a href="/#services" className={linkClass}>Services</a>
            <a href="/#menu" className={linkClass}>Menu</a>

            {!isLoggedIn && (
              <Link to="/login" className="bg-[#E3432E] text-white px-4 py-2 rounded-lg">
                Login
              </Link>
            )}

            {isRestaurantAdmin && (
              <Link to="/restaurant-dashboard" className="bg-[#E3432E] text-white px-4 py-2 rounded-lg">
                Dashboard
              </Link>
            )}

            <Link to="/cart" className="relative text-[#713F2B]">
              🛒 Cart
              {cartCount > 0 && (
                <span className="absolute -top-3 -right-3 bg-[#E3432E] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* PROFILE */}
            {isLoggedIn && (
              <Link
                to="/profile"
                title="My Profile"
                className="w-9 h-9 rounded-full bg-[#E3432E] text-white flex items-center justify-center font-bold shrink-0"
              >
                {profileName.charAt(0).toUpperCase()}
              </Link>
            )}

            {/* DESKTOP LOGIN / LOGOUT */}
            <div className="hidden xl:block">
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className="bg-[#E3432E] text-white px-4 py-2 rounded-full text-sm font-semibold"
                >
                  Logout
                </button>
              ) : (
                <a
                  href="/#menu"
                  className="bg-[#E3432E] text-white px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap"
                >
                  Order Now →
                </a>
              )}
            </div>

            {/* HAMBURGER */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="xl:hidden text-2xl text-[#E3432E] px-2"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? "✕" : "☰"}
            </button>

          </div>
        </div>

        {/* SEARCH BAR */}
        <div className="mt-3 xl:hidden">
          <div className="flex items-center bg-white border border-[#EAE5DA] rounded-full px-4 py-2 w-full">
            <span className="text-[#77766F] mr-2">⌕</span>

            <input
              type="text"
              placeholder="Search burgers, pizza, momos..."
              value={search || ""}
              onChange={(e) => setSearch?.(e.target.value)}
              className="w-full min-w-0 outline-none text-sm text-[#2D3028] bg-transparent"
            />
          </div>
        </div>

        {/* DESKTOP SEARCH */}
        <div className="hidden xl:flex absolute right-6 top-1/2 -translate-y-1/2">
          <div className="flex items-center bg-white border border-[#EAE5DA] rounded-full px-3 py-2">
            <span className="mr-2">⌕</span>
            <input
              type="text"
              placeholder="Search food..."
              value={search || ""}
              onChange={(e) => setSearch?.(e.target.value)}
              className="w-28 outline-none text-sm bg-transparent"
            />
          </div>
        </div>

        {/* MOBILE AND TABLET MENU */}
        {menuOpen && (
          <div className="xl:hidden mt-4 pt-4 pb-3 border-t border-[#EAE5DA] flex flex-col gap-4 text-sm font-medium text-[#2D3028]">

            <a href="/#home" onClick={closeMenu}>Home</a>
            <a href="/#about" onClick={closeMenu}>About</a>
            <a href="/#services" onClick={closeMenu}>Services</a>
            <a href="/#menu" onClick={closeMenu}>Menu</a>

            <Link to="/cart" onClick={closeMenu}>
              🛒 Cart ({cartCount})
            </Link>

            {!isLoggedIn ? (
              <>
                <Link to="/login" onClick={closeMenu}>Login</Link>
                <a href="/#menu" onClick={closeMenu}>Order Now →</a>
              </>
            ) : (
              <>
                {isRestaurantAdmin && (
                  <Link to="/restaurant-dashboard" onClick={closeMenu}>
                    Dashboard
                  </Link>
                )}

                <Link to="/profile" onClick={closeMenu}>
                  My Profile
                </Link>

                <button
                  onClick={handleLogout}
                  className="text-left text-[#E3432E]"
                >
                  Logout
                </button>
              </>
            )}

          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
