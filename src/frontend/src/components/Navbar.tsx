import { Button } from "@/components/ui/button";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Categories", to: "/categories" },
  { label: "Top Deals", to: "/top-deals" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 glass-strong border-b border-border/40">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 font-display font-bold text-xl"
          data-ocid="nav.home.link"
        >
          <ShoppingBag className="w-6 h-6 text-amber-400" />
          <span className="text-gradient-orange">BuySmartIndia</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              data-ocid={`nav.${link.label.toLowerCase().replace(" ", "-")}.link`}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname === link.to
                  ? "text-amber-400 bg-amber-400/10"
                  : "text-foreground/70 hover:text-amber-400 hover:bg-amber-400/5"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Link to="/admin" data-ocid="nav.admin.link">
            <Button
              variant="outline"
              size="sm"
              className="border-amber-400/40 text-amber-400 hover:bg-amber-400/10 hover:border-amber-400 transition-all"
            >
              Admin Panel
            </Button>
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden p-2 text-foreground/70 hover:text-foreground"
          onClick={() => setOpen(!open)}
          data-ocid="nav.mobile.toggle"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden glass-strong border-t border-border/30 px-4 pb-4">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              data-ocid={`nav.mobile.${link.label.toLowerCase()}.link`}
              className={`block py-2.5 text-sm font-medium transition-colors ${
                location.pathname === link.to
                  ? "text-amber-400"
                  : "text-foreground/70 hover:text-amber-400"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/admin"
            onClick={() => setOpen(false)}
            data-ocid="nav.mobile.admin.link"
          >
            <Button
              variant="outline"
              size="sm"
              className="mt-2 w-full border-amber-400/40 text-amber-400 hover:bg-amber-400/10"
            >
              Admin Panel
            </Button>
          </Link>
        </div>
      )}
    </header>
  );
}
