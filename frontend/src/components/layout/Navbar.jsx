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
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${scrolled ? "hf-nav-glass" : "bg-transparent"}`}
    >
      {/* announcement strip */}
      <div className="bg-[#4A3B32] text-[#FDFBF7] text-[11px] tracking-[0.28em] uppercase py-2 text-center">
        Complimentary delivery on orders over $60 · Small-batch, hand-poured
      </div>
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 h-20">
        <Link to="/" className="flex items-center gap-3 group" data-testid="brand-link">
          <span className="text-[#E5A93B] hf-bee inline-flex"><BeeIcon size={26} /></span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg tracking-[0.18em] text-[#2D2D2D]">HONIQUE</span>
            <span className="font-serif text-[10px] tracking-[0.35em] text-[#8A837A] uppercase">Farms</span>
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-10">
          {NAV.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={({ isActive }) =>
                  `text-xs tracking-[0.28em] uppercase transition-colors ${isActive ? "text-[#4A3B32]" : "text-[#2D2D2D]/70 hover:text-[#4A3B32]"}`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <Link to="/shop" aria-label="Search" data-testid="nav-search" className="hidden md:inline-flex text-[#4A3B32] hover:text-[#2A4B3C] transition-colors">
            <Search size={18} />
          </Link>
          <Link
            to={user && user !== false ? "/account" : "/login"}
            aria-label="Account"
            data-testid="nav-account"
            className="text-[#4A3B32] hover:text-[#2A4B3C] transition-colors"
          >
            <User size={18} />
          </Link>
          <Link to="/cart" aria-label="Cart" data-testid="nav-cart" className="relative text-[#4A3B32] hover:text-[#2A4B3C] transition-colors">
            <ShoppingBag size={18} />
            {count > 0 && (
              <span data-testid="cart-count" className="absolute -top-2 -right-3 text-[10px] bg-[#E5A93B] text-[#2D2D2D] rounded-full px-1.5 min-w-[18px] text-center">
                {count}
              </span>
            )}
          </Link>
          <button
            type="button"
            data-testid="nav-mobile-toggle"
            className="md:hidden text-[#4A3B32]"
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
