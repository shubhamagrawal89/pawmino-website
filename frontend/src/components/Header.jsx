import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { BRAND, NAV } from "@/data/site";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      data-testid="site-header"
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#FAF5EC]/90 backdrop-blur-xl border-b border-[#E8DFCB]/60"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 flex items-center justify-between gap-4 h-24 md:h-28">
        <Link to="/" data-testid="header-logo-link" className="flex items-center shrink-0">
          <img
            src={BRAND.logo}
            alt="Pawmino — premium pet accessories"
            className="h-16 sm:h-20 md:h-24 w-auto object-contain"
            loading="eager"
            decoding="async"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-1 mx-auto" aria-label="Primary">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              data-testid={`nav-link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-[#1F3D2F] text-[#FAF5EC]"
                    : "text-[#1F3D2F]/80 hover:text-[#1F3D2F] hover:bg-[#E8DFCB]/50"
                }`
              }
              end={item.to === "/"}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/products"
          data-testid="header-cta-shop"
          className="hidden lg:inline-flex items-center gap-2 bg-[#1F3D2F] text-[#FAF5EC] hover:bg-[#1F3D2F]/90 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors shrink-0"
        >
          Explore Products
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          data-testid="header-menu-toggle"
          className="lg:hidden p-2 rounded-full hover:bg-[#E8DFCB]/60 transition-colors shrink-0"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        data-testid="mobile-menu"
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out bg-[#FAF5EC]/95 backdrop-blur-xl border-b border-[#E8DFCB]/60 ${
          open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-1">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              data-testid={`mobile-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              className={({ isActive }) =>
                `px-4 py-3 rounded-2xl text-base font-medium transition-colors ${
                  isActive
                    ? "bg-[#1F3D2F] text-[#FAF5EC]"
                    : "text-[#1F3D2F]/80 hover:bg-[#E8DFCB]/60"
                }`
              }
              end={item.to === "/"}
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/products"
            data-testid="mobile-cta-shop"
            className="mt-3 inline-flex items-center justify-center gap-2 bg-[#1F3D2F] text-[#FAF5EC] px-5 py-3 rounded-full text-base font-medium"
          >
            Explore Products
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
