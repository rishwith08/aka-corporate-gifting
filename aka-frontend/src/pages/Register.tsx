import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ShieldCheck, ArrowRight, Mail, Lock, User, Building, Phone, MapPin, Eye, EyeOff, Info, UserPlus } from "lucide-react";
import AkaLogo from "../components/AkaLogo";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
    if (validationErrors[e.target.id]) {
      setValidationErrors({ ...validationErrors, [e.target.id]: "" });
    }
  };

  const validate = () => {
    const errors: Record<string, string> = {};

    if (!formData.name.trim()) errors.name = "Full name is required.";
    if (!formData.company.trim()) errors.company = "Company name is required.";
    
    if (!formData.email) {
      errors.email = "Business email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim()) errors.phone = "Phone number is required.";
    if (!formData.address.trim()) errors.address = "Corporate address is required.";

    if (!formData.password) {
      errors.password = "Password is required.";
    } else if (formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }

    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validate()) return;

    setLoading(true);

    const submissionData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      company: formData.company.trim(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
      role: "user" as const, // Default role
    };

    // TODO: Integrate user registration with Spring Boot backend endpoint
    // e.g. axios.post("/api/auth/register", { ...formData }).then(...)
    const result = await register(submissionData, formData.password);
    setLoading(false);

    if (result.success) {
      navigate("/profile");
    } else {
      setError(result.error || "An unexpected error occurred during registration.");
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col md:flex-row bg-[#fafafa]">
      
      {/* LEFT PANEL: Brand Ethos Visual Panel (Desktop Only) */}
      <div className="hidden md:flex md:w-5/12 bg-brand-navy-950 text-white p-12 lg:p-16 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <Link to="/" className="inline-block hover:opacity-90 transition-opacity">
            <AkaLogo size={80} className="brightness-110 contrast-105" style={{ borderWidth: "-4px", borderRadius: "38px", borderStyle: "solid" }} />
          </Link>
        </div>

        <div className="relative z-10 space-y-6 max-w-sm my-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-[10px] font-mono uppercase tracking-widest text-brand-gold-400">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Account Registrations</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-display font-bold tracking-tight text-white leading-tight">
            Create Your Account to access your personalized dashboard
          </h2>
          <p className="text-neutral-400 text-xs leading-relaxed font-sans">
            Once registered, your can configure customizable premium items, submit request-for-quotes with vector logo attachments, and access corporate tier volume discounts.
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-between pt-6 border-t border-white/10 text-xs font-mono text-neutral-500">
          <span>Enterprise Secure Encryption</span>
          <span>© {new Date().getFullYear()} AKA</span>
        </div>
      </div>

      {/* RIGHT PANEL: Registration Form */}
      <div className="w-full md:w-7/12 p-6 sm:p-12 lg:p-16 flex items-center justify-center">
        <div className="w-full max-w-xl space-y-6">
          
          <div className="space-y-1.5">
            <div className="md:hidden flex justify-center mb-4">
              <Link to="/">
                <AkaLogo size={80} />
              </Link>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-neutral-900 text-center md:text-left">
              Register  account
            </h1>
            <p className="text-neutral-500 text-sm text-center md:text-left">
              Get  access to wholesale prices, custom mockups, and priority account management.
            </p>
          </div>

          {/* Form Feedback */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3 text-xs text-red-600 font-sans animate-fadeIn">
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Registration Issue</p>
                <p className="mt-0.5">{error}</p>
              </div>
            </div>
          )}

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Name */}
              <div className="space-y-1.5">
                <label htmlFor="name" className="block text-xs font-mono font-bold uppercase tracking-wider text-neutral-600">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={loading}
                    placeholder="e.g., Krishna"
                    className={`w-full pl-12 pr-4 py-2.5 rounded-xl border ${
                      validationErrors.name ? "border-red-300 focus:border-red-500" : "border-neutral-200 focus:border-brand-gold-500"
                    } focus:outline-none text-sm transition-colors bg-white/50 disabled:opacity-60`}
                  />
                </div>
                {validationErrors.name && (
                  <p className="text-[11px] text-red-500 font-medium">{validationErrors.name}</p>
                )}
              </div>

              {/* Company */}
              <div className="space-y-1.5">
                <label htmlFor="company" className="block text-xs font-mono font-bold uppercase tracking-wider text-neutral-600">
                  Company Name
                </label>
                <div className="relative">
                  <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    id="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    disabled={loading}
                    placeholder="e.g., Microsoft"
                    className={`w-full pl-12 pr-4 py-2.5 rounded-xl border ${
                      validationErrors.company ? "border-red-300 focus:border-red-500" : "border-neutral-200 focus:border-brand-gold-500"
                    } focus:outline-none text-sm transition-colors bg-white/50 disabled:opacity-60`}
                  />
                </div>
                {validationErrors.company && (
                  <p className="text-[11px] text-red-500 font-medium">{validationErrors.company}</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="block text-xs font-mono font-bold uppercase tracking-wider text-neutral-600">
                  Business Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={loading}
                    placeholder="krishna@microsoft.com"
                    className={`w-full pl-12 pr-4 py-2.5 rounded-xl border ${
                      validationErrors.email ? "border-red-300 focus:border-red-500" : "border-neutral-200 focus:border-brand-gold-500"
                    } focus:outline-none text-sm transition-colors bg-white/50 disabled:opacity-60`}
                  />
                </div>
                {validationErrors.email && (
                  <p className="text-[11px] text-red-500 font-medium">{validationErrors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label htmlFor="phone" className="block text-xs font-mono font-bold uppercase tracking-wider text-neutral-600">
                  Contact Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={loading}
                    placeholder="+91 9876543210"
                    className={`w-full pl-12 pr-4 py-2.5 rounded-xl border ${
                      validationErrors.phone ? "border-red-300 focus:border-red-500" : "border-neutral-200 focus:border-brand-gold-500"
                    } focus:outline-none text-sm transition-colors bg-white/50 disabled:opacity-60`}
                  />
                </div>
                {validationErrors.phone && (
                  <p className="text-[11px] text-red-500 font-medium">{validationErrors.phone}</p>
                )}
              </div>

            </div>

            {/* Corporate Address */}
            <div className="space-y-1.5">
              <label htmlFor="address" className="block text-xs font-mono font-bold uppercase tracking-wider text-neutral-600">
                Corporate Shipping / Billing Address
              </label>
              <div className="relative">
                <MapPin className="absolute left-4 top-3.5 w-4 h-4 text-neutral-400" />
                <textarea
                  id="address"
                  rows={2}
                  value={formData.address}
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="e.g., Vijayanand castle, road no.12, alwal hills, 500010"
                  className={`w-full pl-12 pr-4 py-3 rounded-xl border ${
                    validationErrors.address ? "border-red-300 focus:border-red-500" : "border-neutral-200 focus:border-brand-gold-500"
                  } focus:outline-none text-sm transition-colors bg-white/50 disabled:opacity-60 resize-none`}
                />
              </div>
              {validationErrors.address && (
                <p className="text-[11px] text-red-500 font-medium">{validationErrors.address}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Password */}
              <div className="space-y-1.5">
                <label htmlFor="password" className="block text-xs font-mono font-bold uppercase tracking-wider text-neutral-600">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    disabled={loading}
                    placeholder="Min 6 characters"
                    className={`w-full pl-12 pr-10 py-2.5 rounded-xl border ${
                      validationErrors.password ? "border-red-300 focus:border-red-500" : "border-neutral-200 focus:border-brand-gold-500"
                    } focus:outline-none text-sm transition-colors bg-white/50 disabled:opacity-60`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={loading}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {validationErrors.password && (
                  <p className="text-[11px] text-red-500 font-medium">{validationErrors.password}</p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <label htmlFor="confirmPassword" className="block text-xs font-mono font-bold uppercase tracking-wider text-neutral-600">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    disabled={loading}
                    placeholder="Re-enter password"
                    className={`w-full pl-12 pr-10 py-2.5 rounded-xl border ${
                      validationErrors.confirmPassword ? "border-red-300 focus:border-red-500" : "border-neutral-200 focus:border-brand-gold-500"
                    } focus:outline-none text-sm transition-colors bg-white/50 disabled:opacity-60`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    disabled={loading}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {validationErrors.confirmPassword && (
                  <p className="text-[11px] text-red-500 font-medium">{validationErrors.confirmPassword}</p>
                )}
              </div>

            </div>

            {/* Terms Consent */}
            <div className="flex items-start gap-2.5 pt-1 text-xs text-neutral-500">
              <input 
                type="checkbox" 
                id="terms" 
                defaultChecked 
                required
                className="mt-0.5 rounded border-neutral-300 text-brand-gold-500 focus:ring-brand-gold-500 cursor-pointer" 
              />
              <label htmlFor="terms" className="cursor-pointer">
                I authorize corporate validation of these company details and agree to AKA's premium terms of B2B compliance.
              </label>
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
                  <UserPlus className="w-4 h-4" />
                  <span>Register Enterprise Account</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>

          </form>

          {/* Alternate Navigation */}
          <div className="pt-2 text-center text-xs text-neutral-500 font-sans">
            Already have a corporate account?{" "}
            <Link to="/login" className="text-[#C5A059] hover:text-[#B28B45] font-bold transition-colors">
              Access Portal (Sign In)
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
}
