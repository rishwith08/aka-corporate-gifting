import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { User, Building, Phone, MapPin, Mail, Calendar, Shield, Save, LogOut, CheckCircle, FileText, LayoutDashboard, Clock, BadgeCheck, AlertCircle, Lock } from "lucide-react";
import api from "../services/api";

export default function UserProfile() {
  const { user, quotes, logout, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    company: user?.company || "",
    address: user?.address || "",
  });

  const [editing, setEditing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: ""
  });
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordSuccess, setPasswordSuccess] = useState<string | null>(null);
  const [passwordSubmitting, setPasswordSubmitting] = useState(false);

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswords({ ...passwords, [e.target.id]: e.target.value });
    setPasswordError(null);
    setPasswordSuccess(null);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    setPasswordSuccess(null);

    if (!passwords.currentPassword || !passwords.newPassword || !passwords.confirmNewPassword) {
      setPasswordError("All password parameters are required.");
      return;
    }

    if (passwords.newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters.");
      return;
    }

    if (passwords.newPassword !== passwords.confirmNewPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }

    setPasswordSubmitting(true);
    try {
      const response = await api.put("/api/auth/change-password", {
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword
      });

      if (response.data && response.data.success) {
        setPasswordSuccess("Password updated successfully.");
        setPasswords({ currentPassword: "", newPassword: "", confirmNewPassword: "" });
      } else {
        setPasswordError(response.data.message || "Failed to update password.");
      }
    } catch (err: any) {
      setPasswordError(err.response?.data?.message || "Failed to update password.");
    } finally {
      setPasswordSubmitting(false);
    }
  };


  if (!user) {
    // If not logged in, show an exquisite corporate prompt to sign in
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center animate-fadeIn">
        <div className="bg-white border border-neutral-100 rounded-3xl p-8 sm:p-12 shadow-xl space-y-6 max-w-xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/5 rounded-full blur-2xl" />
          
          <div className="w-16 h-16 bg-brand-gold-100 border border-[#C5A059]/20 rounded-full flex items-center justify-center mx-auto text-[#C5A059]">
            <Shield className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-display font-bold text-neutral-900">
              Authentication Required
            </h1>
            <p className="text-neutral-500 text-sm max-w-sm mx-auto leading-relaxed">
              Access to the B2B Corporate Portal is restricted to authorized enterprise partners. Please sign in or register to manage your quotes.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              to="/login"
              className="px-6 py-3 bg-brand-navy-950 hover:bg-neutral-800 text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md"
            >
              Sign In to Account
            </Link>
            <Link
              to="/register"
              className="px-6 py-3 bg-[#C5A059] hover:bg-[#B28B45] text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md"
            >
              Register Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Get user's quotation history
  const userQuotes = quotes.filter((q) => q.email.toLowerCase().trim() === user.email.toLowerCase().trim());

  const handleEditToggle = () => {
    if (!editing) {
      // populate with current data
      setFormData({
        name: user.name,
        phone: user.phone,
        company: user.company,
        address: user.address,
      });
      setValidationErrors({});
    }
    setEditing(!editing);
    setSuccessMsg(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
    if (validationErrors[e.target.id]) {
      setValidationErrors({ ...validationErrors, [e.target.id]: "" });
    }
  };

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = "Full name is required.";
    if (!formData.phone.trim()) errors.phone = "Phone number is required.";
    if (!formData.company.trim()) errors.company = "Company name is required.";
    if (!formData.address.trim()) errors.address = "Corporate address is required.";

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(null);

    if (!validate()) return;

    setSubmitting(true);
    // TODO: Connect this back with Spring Boot endpoint PUT /api/users/profile
    // e.g. axios.put(`/api/users/${user.id}`, formData)
    const result = await updateProfile({
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      company: formData.company.trim(),
      address: formData.address.trim(),
    });
    setSubmitting(false);

    if (result.success) {
      setSuccessMsg("Corporate profile parameter update verified successfully.");
      setEditing(false);
    } else {
      setValidationErrors({ global: result.error || "Profile save failed." });
    }
  };

  // Get status badge styling
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold font-mono uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Approved
          </span>
        );
      case "reviewed":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold font-mono uppercase bg-blue-50 text-blue-700 border border-blue-200">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            Reviewed
          </span>
        );
      case "rejected":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold font-mono uppercase bg-red-50 text-red-700 border border-red-200">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
            Declined
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold font-mono uppercase bg-amber-50 text-amber-700 border border-amber-200">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            Pending Review
          </span>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10 animate-fadeIn">
      
      {/* HEADER CARD: Member Information Banner */}
      <div className="bg-brand-navy-950 text-white rounded-3xl p-6 sm:p-10 border border-white/5 relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-brand-gold-100 text-brand-navy-950 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl font-display font-bold shadow-lg border-2 border-[#C5A059]/40 shrink-0">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-display font-bold tracking-tight">{user.name}</h1>
                <span className="px-2 py-0.5 rounded bg-[#C5A059]/20 border border-[#C5A059]/30 text-brand-gold-400 font-mono text-[9px] uppercase font-bold tracking-widest">
                  {user.role === "admin" ? "Systems Director" : "Corporate Member"}
                </span>
              </div>
              <p className="text-neutral-400 text-sm font-sans flex items-center gap-1.5">
                <Building className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>{user.company}</span>
              </p>
              <p className="text-neutral-500 text-xs font-mono flex items-center gap-1.5 pt-0.5">
                <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                <span>Account established {user.joinedDate}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 w-full md:w-auto pt-2 md:pt-0 border-t border-white/10 md:border-none">
            {user.role === "admin" && (
              <Link
                to="/admin"
                className="flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-[#C5A059] hover:bg-[#B28B45] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-md w-full md:w-auto"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Admin Dashboard</span>
              </Link>
            )}
            <button
              onClick={logout}
              className="flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider transition-all w-full md:w-auto cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Terminate Session</span>
            </button>
          </div>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-3 text-xs text-emerald-700 animate-fadeIn">
          <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
          <p className="font-medium">{successMsg}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* COLUMN 1: Profile Editing Panel (Left Column) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-neutral-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
              <h2 className="text-lg font-display font-bold text-neutral-900 flex items-center gap-2">
                <User className="w-5 h-5 text-[#C5A059]" />
                <span>Corporate Details</span>
              </h2>
              <button
                onClick={handleEditToggle}
                className="text-xs text-[#C5A059] hover:text-[#B28B45] font-bold font-mono uppercase tracking-wide transition-colors"
              >
                {editing ? "Cancel" : "Modify"}
              </button>
            </div>

            {!editing ? (
              // Static View
              <div className="space-y-5 font-sans text-sm text-neutral-700">
                <div className="space-y-1">
                  <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400">Full Name</span>
                  <p className="font-medium text-neutral-900">{user.name}</p>
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400">Business Email</span>
                  <p className="font-mono text-neutral-900 text-xs">{user.email}</p>
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400">Contact Number</span>
                  <p className="font-medium text-neutral-900">{user.phone}</p>
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400">Organization</span>
                  <p className="font-medium text-neutral-900">{user.company}</p>
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400">Default Corporate Address</span>
                  <p className="leading-relaxed text-xs font-medium text-neutral-600">{user.address}</p>
                </div>
              </div>
            ) : (
              // Edit Form
              <form onSubmit={handleSave} className="space-y-4" noValidate>
                
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-500">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={submitting}
                    className={`w-full px-4 py-2.5 rounded-xl border ${
                      validationErrors.name ? "border-red-300 focus:border-red-500" : "border-neutral-200 focus:border-brand-gold-500"
                    } focus:outline-none text-sm transition-colors bg-neutral-50/20`}
                  />
                  {validationErrors.name && (
                    <p className="text-[10px] text-red-500">{validationErrors.name}</p>
                  )}
                </div>

                {/* Company */}
                <div className="space-y-1.5">
                  <label htmlFor="company" className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-500">
                    Company
                  </label>
                  <input
                    id="company"
                    type="text"
                    value={formData.company}
                    onChange={handleInputChange}
                    disabled={submitting}
                    className={`w-full px-4 py-2.5 rounded-xl border ${
                      validationErrors.company ? "border-red-300 focus:border-red-500" : "border-neutral-200 focus:border-brand-gold-500"
                    } focus:outline-none text-sm transition-colors bg-neutral-50/20`}
                  />
                  {validationErrors.company && (
                    <p className="text-[10px] text-red-500">{validationErrors.company}</p>
                  )}
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-500">
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="text"
                    value={formData.phone}
                    onChange={handleInputChange}
                    disabled={submitting}
                    className={`w-full px-4 py-2.5 rounded-xl border ${
                      validationErrors.phone ? "border-red-300 focus:border-red-500" : "border-neutral-200 focus:border-brand-gold-500"
                    } focus:outline-none text-sm transition-colors bg-neutral-50/20`}
                  />
                  {validationErrors.phone && (
                    <p className="text-[10px] text-red-500">{validationErrors.phone}</p>
                  )}
                </div>

                {/* Address */}
                <div className="space-y-1.5">
                  <label htmlFor="address" className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-500">
                    Corporate Address
                  </label>
                  <textarea
                    id="address"
                    rows={3}
                    value={formData.address}
                    onChange={handleInputChange}
                    disabled={submitting}
                    className={`w-full px-4 py-2.5 rounded-xl border ${
                      validationErrors.address ? "border-red-300 focus:border-red-500" : "border-neutral-200 focus:border-brand-gold-500"
                    } focus:outline-none text-sm transition-colors bg-neutral-50/20 resize-none text-xs`}
                  />
                  {validationErrors.address && (
                    <p className="text-[10px] text-red-500">{validationErrors.address}</p>
                  )}
                </div>

                {validationErrors.global && (
                  <p className="text-xs text-red-500 bg-red-50 p-2.5 rounded-xl">{validationErrors.global}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 bg-brand-navy-950 hover:bg-neutral-800 text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow cursor-pointer"
                >
                  {submitting ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Save className="w-3.5 h-3.5" />
                      <span>Apply Profile Updates</span>
                    </>
                  )}
                </button>

              </form>
            )}
          </div>

          {/* Change Password Card */}
          <div className="bg-white border border-neutral-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <h2 className="text-lg font-display font-bold text-neutral-900 flex items-center gap-2 border-b border-neutral-100 pb-4">
              <Lock className="w-5 h-5 text-[#C5A059]" />
              <span>Modify Password</span>
            </h2>
            <form onSubmit={handleChangePassword} className="space-y-4" noValidate>
              <div className="space-y-1.5">
                <label htmlFor="currentPassword" className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-500">
                  Current Password
                </label>
                <input
                  id="currentPassword"
                  type="password"
                  value={passwords.currentPassword}
                  onChange={handlePasswordChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:border-[#C5A059] focus:outline-none text-sm transition-colors bg-neutral-50/20"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="newPassword" className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-500">
                  New Password
                </label>
                <input
                  id="newPassword"
                  type="password"
                  value={passwords.newPassword}
                  onChange={handlePasswordChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:border-[#C5A059] focus:outline-none text-sm transition-colors bg-neutral-50/20"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="confirmNewPassword" className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-500">
                  Confirm New Password
                </label>
                <input
                  id="confirmNewPassword"
                  type="password"
                  value={passwords.confirmNewPassword}
                  onChange={handlePasswordChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:border-[#C5A059] focus:outline-none text-sm transition-colors bg-neutral-50/20"
                />
              </div>
              {passwordError && (
                <p className="text-xs text-red-500">{passwordError}</p>
              )}
              {passwordSuccess && (
                <p className="text-xs text-emerald-600 font-medium">{passwordSuccess}</p>
              )}
              <button
                type="submit"
                disabled={passwordSubmitting}
                className="w-full py-2.5 bg-brand-navy-950 hover:bg-neutral-800 text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow cursor-pointer"
              >
                {passwordSubmitting ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Save className="w-3.5 h-3.5" />
                    <span>Update Password</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>


        {/* COLUMN 2: B2B RFQ Quotes History & Integration Instructions (Right Column) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* QUOTE HISTORY LIST */}
          <div className="bg-white border border-neutral-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <h2 className="text-lg font-display font-bold text-neutral-900 flex items-center gap-2 border-b border-neutral-100 pb-4">
              <FileText className="w-5 h-5 text-[#C5A059]" />
              <span>Your B2B RFQ Quotes History</span>
              <span className="ml-auto px-2 py-0.5 rounded bg-neutral-100 text-neutral-600 text-xs font-mono font-bold">
                {userQuotes.length} Requests
              </span>
            </h2>

            {userQuotes.length === 0 ? (
              <div className="py-12 text-center text-neutral-400 space-y-3 font-sans">
                <Clock className="w-10 h-10 text-neutral-300 mx-auto" />
                <p className="text-sm">No active quotation RFQs found for your business email.</p>
                <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                  Submit customized corporate design parameters on our contact page to receive custom digital mockups.
                </p>
                <div className="pt-2">
                  <Link
                    to="/contact?type=quote"
                    className="inline-flex px-4 py-2.5 rounded-lg bg-[#C5A059] hover:bg-[#B28B45] text-white text-xs font-bold transition-colors"
                  >
                    Request a Quote Today
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {userQuotes.map((quote) => (
                  <div
                    key={quote.id}
                    className="p-4 border border-neutral-100 rounded-2xl bg-neutral-50/20 hover:border-[#C5A059]/30 transition-all space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 border-b border-neutral-100/50 pb-2">
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-mono text-neutral-400 font-bold uppercase">RFQ REFERENCE</span>
                        <div className="font-mono text-xs font-bold text-neutral-900 flex items-center gap-1.5">
                          <span>{quote.id.toUpperCase()}</span>
                        </div>
                      </div>
                      <div>
                        {getStatusBadge(quote.status)}
                      </div>
                    </div>

                    <div className="text-xs space-y-2 text-neutral-600 font-sans">
                      <div>
                        <span className="font-semibold text-neutral-700">Requested Product: </span>
                        <span className="text-neutral-900">{quote.productNeeded}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-neutral-700">Estimated Volume: </span>
                        <span className="text-neutral-900 font-bold">{quote.estimatedQuantity} items</span>
                      </div>
                      {quote.message && (
                        <div className="bg-white/60 p-2.5 rounded-lg border border-neutral-100 italic text-[11px] leading-relaxed text-neutral-500">
                          "{quote.message}"
                        </div>
                      )}
                    </div>

                    <div className="text-[10px] font-mono text-neutral-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span>Submitted on {quote.date}</span>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SPRING BOOT ARCHITECTURE BOARD */}
          <div className="bg-brand-gold-100/30 border border-[#C5A059]/10 rounded-3xl p-6 sm:p-8 space-y-5">
            <h3 className="text-sm font-mono font-bold uppercase tracking-widest text-[#906D2E] flex items-center gap-2">
              <BadgeCheck className="w-4 h-4 text-[#C5A059]" />
              <span>Future REST Integration Pipeline</span>
            </h3>
            <p className="text-xs text-neutral-600 leading-relaxed font-sans">
              To wire this React frontend to your Spring Boot project, implement matching endpoints in your UserController using Spring Security OAuth2 or JWT filters:
            </p>
            <div className="bg-neutral-900 text-neutral-300 p-4 rounded-xl font-mono text-[11px] overflow-x-auto space-y-2 border border-white/5">
              <p className="text-[#C5A059] font-bold">// Spring Boot Controller Mapping Preview</p>
              <p><span className="text-blue-400">@RestController</span></p>
              <p><span className="text-blue-400">@RequestMapping</span>(<span className="text-emerald-400">"/api/users"</span>)</p>
              <p><span className="text-purple-400">public class</span> <span className="text-amber-300">UserController</span> &#123;</p>
              <p className="pl-4"><span className="text-blue-400">@PutMapping</span>(<span className="text-emerald-400">"/profile"</span>)</p>
              <p className="pl-4"><span className="text-purple-400">public</span> ResponseEntity&lt;UserDTO&gt; <span className="text-teal-400">updateProfile</span>(<span className="text-blue-400">@RequestBody</span> ProfileRequest req) &#123; ... &#125;</p>
              <p className="pl-4"><span className="text-blue-400">@GetMapping</span>(<span className="text-emerald-400">"/quotes"</span>)</p>
              <p className="pl-4"><span className="text-purple-400">public</span> ResponseEntity&lt;List&lt;QuoteDTO&gt;&gt; <span className="text-teal-400">getQuotes</span>(Principal principal) &#123; ... &#125;</p>
              <p>&#125;</p>
            </div>
            <div className="flex items-start gap-2 text-[10px] text-neutral-500 font-sans">
              <AlertCircle className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
              <span>No backend configuration files were created or modified, preserving your clean Spring Boot architecture.</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
