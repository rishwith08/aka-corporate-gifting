import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ShieldCheck, ArrowRight, Mail, Lock, Eye, EyeOff, Info, LogIn } from "lucide-react";
import AkaLogo from "../components/AkaLogo";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<{ email?: string; password?: string }>({});

  // Parse redirect path if any
  const from = (location.state as any)?.from?.pathname || "/profile";

  const validate = () => {
    const errors: { email?: string; password?: string } = {};
    if (!email) {
      errors.email = "Email address is required.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!password) {
      errors.password = "Password is required.";
    } else if (password.length < 4) {
      errors.password = "Password must be at least 4 characters.";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!validate()) return;

    setLoading(true);
    // TODO: Connect authentication endpoints with Spring Boot REST security context
    // e.g., axios.post("/api/auth/login", { email, password }).then(res => setToken(res.data.token))
    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      // If admin logging in, take to Admin Dashboard
      if (email.toLowerCase().trim() === "admin@aka-gifting.com") {
        navigate("/admin");
      } else {
        navigate(from, { replace: true });
      }
    } else {
      setError(result.error || "An unexpected error occurred.");
    }
  };

  // Quick fill demo helper
  const handleQuickFill = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword("password123");
    setError(null);
    setValidationErrors({});
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col md:flex-row bg-[#fafafa]">
      
      {/* LEFT PANEL: Brand Ethos Visual Panel (Desktop Only) */}
      <div className="hidden md:flex md:w-1/2 bg-brand-navy-950 text-white p-12 lg:p-16 flex-col justify-between relative overflow-hidden">
        {/* Abstract Background pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <Link to="/" className="inline-block hover:opacity-90 transition-opacity">
            <AkaLogo size={80} className="brightness-110 contrast-105" style={{ borderWidth: "-4px", borderRadius: "38px", borderStyle: "solid" }} />
          </Link>
        </div>

        <div className="relative z-10 space-y-6 max-w-md my-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-[10px] font-mono uppercase tracking-widest text-brand-gold-400">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span> Access Portal</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-display font-bold tracking-tight text-white leading-tight">
            Premium Corporate Gifting Starts Here<br />
            <span className="text-[#C5A059]"></span>
          </h2>
          <p className="text-neutral-400 text-sm leading-relaxed font-sans">
            sign in to access your personalized dashboard, manage quotations, and stay connected with your orders.
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-between pt-6 border-t border-white/10 text-xs font-mono text-neutral-500">
          <span>Secure AES-256 Authentication</span>
          <span>© {new Date().getFullYear()} AKA</span>
        </div>
      </div>

      {/* RIGHT PANEL: Authentication Form */}
      <div className="w-full md:w-1/2 p-6 sm:p-12 lg:p-16 flex items-center justify-center">
        <div className="w-full max-w-md space-y-8">
          
          <div className="space-y-2">
            <div className="md:hidden flex justify-center mb-6">
              <Link to="/">
                <AkaLogo size={90} />
              </Link>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-neutral-900 text-center md:text-left">
              Welcome back
            </h1>
            <p className="text-neutral-500 text-sm text-center md:text-left">
              
            </p>
          </div>

          {/* Form Feedback */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3 text-xs text-red-600 font-sans animate-fadeIn">
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Access Denied</p>
                <p className="mt-0.5">{error}</p>
              </div>
            </div>
          )}

          {/* Form Container */}
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            
            {/* Email Address */}
            <div className="space-y-1.5">
              <label htmlFor="login-email" className="block text-xs font-mono font-bold uppercase tracking-wider text-neutral-600">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (validationErrors.email) setValidationErrors({ ...validationErrors, email: undefined });
                  }}
                  disabled={loading}
                  placeholder="abc@gmail.com"
                  className={`w-full pl-12 pr-4 py-3 rounded-xl border ${
                    validationErrors.email ? "border-red-300 focus:border-red-500" : "border-neutral-200 focus:border-brand-gold-500"
                  } focus:outline-none text-sm transition-colors bg-white/50 disabled:opacity-60`}
                />
              </div>
              {validationErrors.email && (
                <p className="text-[11px] text-red-500 font-medium">{validationErrors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="login-password" className="block text-xs font-mono font-bold uppercase tracking-wider text-neutral-600">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs text-[#C5A059] hover:text-[#B28B45] font-medium transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (validationErrors.password) setValidationErrors({ ...validationErrors, password: undefined });
                  }}
                  disabled={loading}
                  placeholder="Enter secure password"
                  className={`w-full pl-12 pr-12 py-3 rounded-xl border ${
                    validationErrors.password ? "border-red-300 focus:border-red-500" : "border-neutral-200 focus:border-brand-gold-500"
                  } focus:outline-none text-sm transition-colors bg-white/50 disabled:opacity-60`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={loading}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {validationErrors.password && (
                <p className="text-[11px] text-red-500 font-medium">{validationErrors.password}</p>
              )}
            </div>

            {/* Submit Action */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-4 bg-[#C5A059] hover:bg-[#B28B45] text-white rounded-xl font-bold font-display shadow-md transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-60 disabled:cursor-not-allowed group cursor-pointer"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>

          </form>

          {/* Alternate Navigation */}
          <div className="pt-2 text-center text-xs text-neutral-500 font-sans">
            Don't have an account?{" "}
            <Link to="/register" className="text-[#C5A059] hover:text-[#B28B45] font-bold transition-colors">
              Register Account
            </Link>
          </div>

          {/* Quick Fill Demo Helper Card (Incredibly helpful for preview testing) */}
          <div className="p-4 bg-brand-gold-100/50 border border-brand-gold-400/20 rounded-2xl space-y-2.5">
            <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-700 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-[#C5A059]" />
              Demo Accounts (Click to Fill)
            </h4>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <button
                type="button"
                onClick={() => handleQuickFill("krishna@gmail.com")}
                className="p-2 bg-white hover:bg-[#C5A059]/5 border border-neutral-200 hover:border-[#C5A059] rounded-lg text-left transition-all group"
              >
                <div className="font-bold text-neutral-800">Standard User</div>
                <div className="text-neutral-500 font-mono truncate">krishna@gmail.com</div>
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill("admin@aka-gifting.com")}
                className="p-2 bg-white hover:bg-[#C5A059]/5 border border-neutral-200 hover:border-[#C5A059] rounded-lg text-left transition-all group"
              >
                <div className="font-bold text-neutral-800">Admin Account</div>
                <div className="text-neutral-500 font-mono truncate">admin@aka-gifting.com</div>
              </button>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
