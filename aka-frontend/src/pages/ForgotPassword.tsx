import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Mail, ArrowLeft, ArrowRight, ShieldCheck, MailCheck, AlertCircle } from "lucide-react";
import AkaLogo from "../components/AkaLogo";

export default function ForgotPassword() {
  const { requestPasswordReset } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setValidationError(null);

    if (!email) {
      setValidationError("Email address is required.");
      return;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setValidationError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    // TODO: Connect this back with Spring Boot endpoint to trigger email dispatch
    // e.g., axios.post("/api/auth/forgot-password", { email })
    const result = await requestPasswordReset(email);
    setLoading(false);

    if (result.success) {
      setSuccess(true);
    } else {
      setError(result.error || "No account was found with that email address.");
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-[#fafafa] px-4 py-12">
      <div className="w-full max-w-md bg-white border border-neutral-100 rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
        
        {/* Background ambient accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/5 rounded-full blur-2xl" />

        <div className="flex justify-center mb-6">
          <Link to="/">
            <AkaLogo size={90} />
          </Link>
        </div>

        {!success ? (
          <div className="space-y-6">
            <div className="space-y-2 text-center">
              <h1 className="text-xl sm:text-2xl font-display font-bold text-neutral-900">
                Recover Corporate Password
              </h1>
              <p className="text-xs sm:text-sm text-neutral-500 max-w-sm mx-auto">
                Enter your business email. We'll authenticate your identity and generate a secured password recovery link.
              </p>
            </div>

            {error && (
              <div className="p-3.5 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-2.5 text-xs text-red-600 animate-fadeIn">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <p>{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              
              <div className="space-y-1.5">
                <label htmlFor="email" className="block text-xs font-mono font-bold uppercase tracking-wider text-neutral-600">
                  Business Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (validationError) setValidationError(null);
                    }}
                    disabled={loading}
                    placeholder="krishna@microsoft.com"
                    className={`w-full pl-12 pr-4 py-3 rounded-xl border ${
                      validationError ? "border-red-300 focus:border-red-500" : "border-neutral-200 focus:border-brand-gold-500"
                    } focus:outline-none text-sm transition-colors bg-white/50`}
                  />
                </div>
                {validationError && (
                  <p className="text-[11px] text-red-500 font-medium">{validationError}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-[#C5A059] hover:bg-[#B28B45] text-white rounded-xl font-bold shadow-md transition-colors flex items-center justify-center gap-2 text-xs uppercase tracking-wider cursor-pointer"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Generate Reset Link</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

            </form>

            <div className="pt-2 text-center">
              <Link to="/login" className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-800 transition-colors">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Access Portal</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6 text-center py-4 animate-fadeIn">
            <div className="w-16 h-16 bg-brand-gold-100 border border-[#C5A059]/20 rounded-full flex items-center justify-center mx-auto text-[#C5A059]">
              <MailCheck className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-display font-bold text-neutral-900">
                Dispatched Successfully
              </h2>
              <p className="text-xs text-neutral-500 max-w-sm mx-auto leading-relaxed">
                We have transmitted an authenticated password modification payload to <strong>{email}</strong>. Please check your corporate spam filter if it does not arrive within minutes.
              </p>
            </div>

            {/* Simulated Demo Bypass Link */}
            <div className="p-4 bg-brand-gold-100/50 border border-brand-gold-400/20 rounded-2xl text-left space-y-2.5">
              <p className="text-[10px] font-mono uppercase font-bold tracking-widest text-[#906D2E]">
                Simulate Email Delivery
              </p>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Since this is running in preview, click below to proceed directly to the reset screen with a pre-configured verification token.
              </p>
              <Link
                to={`/reset-password?token=aka_secure_jwt_${Date.now()}`}
                className="w-full py-2.5 bg-brand-navy-950 hover:bg-neutral-800 text-white rounded-lg font-bold text-xs text-center block transition-colors tracking-wide"
              >
                Open Password Reset Page
              </Link>
            </div>

            <div className="pt-2">
              <Link to="/login" className="inline-flex items-center gap-1.5 text-xs text-[#C5A059] hover:text-[#B28B45] font-bold transition-colors">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Sign In</span>
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
