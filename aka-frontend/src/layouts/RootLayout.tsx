import { useState, useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, X, Gift, Phone, Mail, MapPin, Award, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";

export default function RootLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  }, [pathname]);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Products & Catalog", path: "/products" },
    { name: "Our Work", path: "/our-work" },
    { name: "Contact & Consultation", path: "/contact" }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#fafafa]">
      
      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div className="bg-[#0F172A] text-white text-[11px] font-mono py-2.5 px-4 text-center border-b border-white/5 tracking-wider flex items-center justify-center gap-2">
        <span className="inline-block w-2 h-2 bg-[#C5A059] rounded-full animate-pulse" />
        <span>PREMIUM CORPORATE CONSULTATION ACTIVE: DISCUSS SEASONAL CATALOGS AND ESTIMATES WITH ACCOUNT MANAGERS NOW</span>
      </div>

      {/* 2. MAIN HEADER & NAVIGATION */}
      <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-neutral-100 transition-shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo / Brand */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-xl bg-brand-navy-950 flex items-center justify-center shadow-md border border-[#C5A059]/20 group-hover:border-[#C5A059]/50 transition-all duration-300">
                <Gift className="w-5 h-5 text-[#C5A059]" />
              </div>
              <div>
                <span className="text-xl font-display font-extrabold text-neutral-900 tracking-tight leading-none block">
                  AKA
                </span>
                <span className="text-[9px] font-mono uppercase tracking-widest text-slate-500 font-bold block mt-0.5">
                  Corporate Gifting
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `text-xs sm:text-sm font-medium tracking-wide uppercase font-display transition-colors relative py-1 ${
                      isActive
                        ? "text-[#C5A059] font-bold"
                        : "text-neutral-600 hover:text-neutral-900"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.name}
                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C5A059] rounded-full" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Right Action Trigger */}
            <div className="hidden md:flex items-center space-x-4">
              <Link
                to="/contact?type=quote"
                className="px-5 py-2.5 rounded-xl bg-brand-navy-950 hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
              >
                Request Quote
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-neutral-600 hover:bg-neutral-100 focus:outline-none transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-neutral-100 py-6 px-4 space-y-4 shadow-inner">
            <div className="space-y-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-xl text-sm font-medium uppercase tracking-wide font-display transition-all ${
                      isActive
                        ? "bg-[#C5A059]/10 text-[#C5A059] font-bold"
                        : "text-neutral-600 hover:bg-neutral-50"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
            <div className="pt-4 border-t border-neutral-100 flex flex-col space-y-2 px-4">
              <Link
                to="/contact?type=quote"
                className="w-full py-3 rounded-xl bg-[#C5A059] hover:bg-[#B28B45] text-white text-center text-xs font-bold uppercase tracking-wider shadow-md"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* 3. CORE ROUTE OUTLET */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* 4. PREMIUM CORPORATE FOOTER */}
      <footer className="bg-brand-navy-950 text-white border-t border-white/5 relative overflow-hidden">
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:3rem_3rem]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 sm:gap-16">
            
            {/* Column 1: Brand Info */}
            <div className="md:col-span-4 space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                  <Gift className="w-4.5 h-4.5 text-[#C5A059]" />
                </div>
                <span className="text-xl font-display font-extrabold tracking-tight text-white">
                  AKA <span className="text-[#C5A059] text-xs font-mono font-normal">CORP</span>
                </span>
              </div>
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-md">
                An industry-leading custom merchandise company engineered to deliver retail-grade quality, beautiful laser customization, and global shipping logistics directly to your partners.
              </p>
              <div className="flex items-center space-x-4 pt-2">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs flex items-center space-x-2 text-neutral-300 font-mono">
                  <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                  <span>Vetted B2B Quality</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs flex items-center space-x-2 text-neutral-300 font-mono">
                  <Award className="w-4 h-4 text-[#C5A059]" />
                  <span>Certified Vegan Leather</span>
                </div>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="md:col-span-4 space-y-6">
              <h4 className="text-xs uppercase tracking-widest font-mono font-bold text-brand-gold-400">
                Merchandise Categories
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <li>
                  <Link to="/products?category=water-bottles" className="text-xs text-neutral-400 hover:text-white transition-colors flex items-center">
                    <ArrowRight className="w-3 h-3 mr-2 text-[#C5A059]" /> Water Bottles
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=laptop-bags" className="text-xs text-neutral-400 hover:text-white transition-colors flex items-center">
                    <ArrowRight className="w-3 h-3 mr-2 text-[#C5A059]" /> Laptop Bags
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=apparel" className="text-xs text-neutral-400 hover:text-white transition-colors flex items-center">
                    <ArrowRight className="w-3 h-3 mr-2 text-[#C5A059]" /> Apparel
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=diaries-pens" className="text-xs text-neutral-400 hover:text-white transition-colors flex items-center">
                    <ArrowRight className="w-3 h-3 mr-2 text-[#C5A059]" /> Diaries & Pens
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=mugs-drinkware" className="text-xs text-neutral-400 hover:text-white transition-colors flex items-center">
                    <ArrowRight className="w-3 h-3 mr-2 text-[#C5A059]" /> Mugs & Drinkware
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=all" className="text-xs text-neutral-400 hover:text-white transition-colors flex items-center">
                    <ArrowRight className="w-3 h-3 mr-2 text-[#C5A059]" /> View Full Catalog
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact details */}
            <div className="md:col-span-4 space-y-6">
              <h4 className="text-xs uppercase tracking-widest font-mono font-bold text-brand-gold-400">
                Contact Headquarters
              </h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3.5 text-xs text-neutral-400">
                  <MapPin className="w-4 h-4 text-[#C5A059] flex-shrink-0 mt-0.5" />
                  <span>AKA Towers, Corporate Boulevard, Suite 500, Tech City, TC 94103</span>
                </div>
                <div className="flex items-center space-x-3.5 text-xs text-neutral-400">
                  <Phone className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                  <span>+1 (800) 555-0199</span>
                </div>
                <div className="flex items-center space-x-3.5 text-xs text-neutral-400">
                  <Mail className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                  <span>partnerships@aka-gifting.com</span>
                </div>
              </div>
            </div>

          </div>

          <div className="mt-16 sm:mt-20 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-neutral-500">
            <p>© {new Date().getFullYear()} AKA Corporate Gifting Solutions. All rights reserved.</p>
            <div className="flex space-x-6">
              <span className="hover:text-neutral-300 cursor-help flex items-center gap-1">
                <HelpCircle className="w-3 h-3 text-[#C5A059]" /> Terms of Compliance
              </span>
              <span>Privacy Guard</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
