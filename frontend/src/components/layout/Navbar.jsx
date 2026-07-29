import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ShoppingBag, User, Search, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import BeeIcon from "@/components/shared/BeeIcon";

const NAV = [
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "Our Story" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count } = useCart();
  const { user } = useAuth();
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-500 ${scrolled ? "hf-nav-glass" : "bg-transparent"}`}
    >
      <nav
        className={`max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 h-20 transition-colors duration-500 ${
          isHome && !scrolled ? "text-[#FDFBF7]" : "text-[#2D2D2D]"
        }`}
      >
        <Link to="/" className="flex items-center gap-3 group" data-testid="brand-link">
          <span className={`inline-flex hf-bee transition-colors duration-500 ${isHome && !scrolled ? "text-[#F2D06B]" : "text-[#E5A93B]"}`}>
            <BeeIcon size={26} />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-lg tracking-[0.22em]">HONIQUE FARMS</span>
            <span className={`text-[9px] tracking-[0.38em] uppercase mt-0.5 transition-colors duration-500 ${isHome && !scrolled ? "text-[#FDFBF7]/75" : "text-[#8A837A]"}`}>
              Hive to Home
            </span>
            <span className={`text-[9px] tracking-[0.42em] uppercase transition-colors duration-500 ${isHome && !scrolled ? "text-[#FDFBF7]/60" : "text-[#8A837A]"}`}>
              EST. 2024
            </span>
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-10">
          {NAV.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={({ isActive }) =>
                  `text-xs tracking-[0.32em] uppercase transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-70 hover:opacity-100"}`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <Link to="/shop" aria-label="Search" data-testid="nav-search" className="hidden md:inline-flex hover:opacity-60 transition-opacity duration-300">
            <Search size={18} />
          </Link>
          <Link
            to={user && user !== false ? "/account" : "/login"}
            aria-label="Account"
            data-testid="nav-account"
            className="hover:opacity-60 transition-opacity duration-300"
          >
            <User size={18} />
          </Link>
          <Link to="/cart" aria-label="Cart" data-testid="nav-cart" className="relative hover:opacity-60 transition-opacity duration-300">
            <ShoppingBag size={18} />
            {count > 0 && (
              <span
                data-testid="cart-count"
                className={`absolute -top-2 -right-3 text-[10px] rounded-full px-1.5 min-w-[18px] text-center transition-colors duration-500 ${
                  isHome && !scrolled ? "bg-[#F2D06B] text-[#2D2D2D]" : "bg-[#E5A93B] text-[#2D2D2D]"
                }`}
              >
                {count}
              </span>
            )}
          </Link>
          <button
            type="button"
            data-testid="nav-mobile-toggle"
            className="md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden hf-nav-glass border-t border-[#E6E2D8]">
          <ul className="px-6 py-4 space-y-4">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className="text-sm tracking-[0.2em] uppercase text-[#2D2D2D]">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
