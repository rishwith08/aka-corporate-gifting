import { useState, useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, X, Gift, Phone, Mail, MapPin, Award, ArrowRight, ShieldCheck, HelpCircle, User, LayoutDashboard } from "lucide-react";
import AkaLogo from "../components/AkaLogo";
import { useAuth } from "../context/AuthContext";

export default function RootLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { user } = useAuth();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  }, [pathname]);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Products ", path: "/products" },
    { name: "Our Work", path: "/our-work" },
    { name: "Contact ", path: "/contact" }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#fafafa]">
      
      {/* 2. MAIN HEADER & NAVIGATION */}
      <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-neutral-100 transition-shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo / Brand */}
            <Link to="/" className="flex items-center group" id="akaHeaderLogoLink">
              <AkaLogo size={72} className="h-16 w-auto transition-transform duration-300 group-hover:scale-105" />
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
              {user ? (
                <div className="flex items-center space-x-3">
                  {user.role === "admin" && (
                    <Link
                      to="/admin"
                      className="p-2 rounded-xl bg-brand-gold-100 text-[#C5A059] hover:bg-[#C5A059]/15 transition-all"
                      title="Admin Dashboard"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                    </Link>
                  )}
                  <Link
                    to="/profile"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-neutral-200 hover:border-[#C5A059] text-neutral-700 hover:text-[#C5A059] text-xs font-bold transition-all"
                  >
                    <User className="w-4 h-4" />
                    <span>{user.name.split(" ")[0]}</span>
                  </Link>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="px-4 py-2.5 text-neutral-600 hover:text-[#C5A059] text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Login
                </Link>
              )}
              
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

              {/* Dynamic portal pages for mobile layout */}
              {user ? (
                <>
                  <NavLink
                    to="/profile"
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-xl text-sm font-medium uppercase tracking-wide font-display transition-all ${
                        isActive
                          ? "bg-[#C5A059]/10 text-[#C5A059] font-bold"
                          : "text-neutral-600 hover:bg-neutral-50"
                      }`
                    }
                  >
                    Your Profile
                  </NavLink>
                  {user.role === "admin" && (
                    <NavLink
                      to="/admin"
                      className={({ isActive }) =>
                        `block px-4 py-3 rounded-xl text-sm font-medium uppercase tracking-wide font-display transition-all ${
                          isActive
                            ? "bg-[#C5A059]/10 text-[#C5A059] font-bold"
                            : "text-neutral-600 hover:bg-neutral-50"
                        }`
                      }
                    >
                      Admin Console
                    </NavLink>
                  )}
                </>
              ) : (
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-xl text-sm font-medium uppercase tracking-wide font-display transition-all ${
                      isActive
                        ? "bg-[#C5A059]/10 text-[#C5A059] font-bold"
                        : "text-neutral-600 hover:bg-neutral-50"
                    }`
                  }
                >
                  Login
                </NavLink>
              )}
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

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12">
            
            {/* Column 1: Custom Corporate Gifts CTA (Now on Left) */}
            <div className="md:col-span-7 space-y-3 flex flex-col items-start justify-center">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-white/10 border border-white/20 rounded-full">
                <span className="w-1.5 h-1.5 bg-[#C5A059] rounded-full"></span>
                <span className="text-[9px] font-bold uppercase tracking-widest text-brand-gold-400 font-display">Get Started Today</span>
              </div>
              <h3 className="text-lg sm:text-xl font-display font-bold tracking-tight text-white leading-tight">
                Need customized corporate gifts for your organization?
              </h3>
              <p className="text-neutral-400 font-sans text-xs leading-relaxed max-w-md">
                Discuss your requirements with our dedicated corporate account managers. We'll curate mockups and send you custom RFQ estimates.
              </p>
              <div className="pt-1 flex flex-wrap gap-2.5 w-full">
                <Link
                  to="/contact?type=quote"
                  className="px-4 py-2 bg-[#C5A059] hover:bg-[#B28B45] text-white rounded-lg font-bold shadow-md transition-colors tracking-wide text-xs"
                >
                  Request a Quote
                </Link>
                <Link
                  to="/contact?type=enquiry"
                  className="px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-lg font-bold transition-all tracking-wide text-xs"
                >
                  Contact 
                </Link>
              </div>
            </div>

            {/* Column 2: Contact details (Now on Right) */}
            <div className="md:col-span-5 space-y-4 flex flex-col justify-center">
              <h4 className="text-xs uppercase tracking-widest font-mono font-bold text-brand-gold-400">
                Contact 
              </h4>
              <div className="space-y-3 text-xs text-neutral-400">
                <a 
                  href="https://www.google.com/maps/place/Vijayanand+Castle/@17.5161444,78.4920014,941m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bcb9ab4292066e7:0xf441c0a730d27a56!8m2!3d17.5161393!4d78.4945763!16s%2Fg%2F11g8vq75mt?entry=ttu&g_ep=EgoyMDI2MDcxMy4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start space-x-3 hover:text-white transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#C5A059] flex-shrink-0 mt-0.5" />
                  <span>Vijayanand castle, road no.12, alwal hills,500010</span>
                </a>
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                  <span>+91 6309545434</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                  <span>partnerships@aka-gifting.com</span>
                </div>
              </div>
            </div>

          </div>

          <div className="mt-10 sm:mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-neutral-500">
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
