import React, { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Lock, Eye, EyeOff, CheckCircle2, ArrowRight, AlertCircle, RefreshCw } from "lucide-react";
import AkaLogo from "../components/AkaLogo";

export default function ResetPassword() {
  const { resetPassword } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<{ password?: string; confirmPassword?: string }>({});
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!token) {
      setError("No security authorization token detected in this URL. Please verify your recovery link.");
    }
  }, [token]);

  const validate = () => {
    const errors: { password?: string; confirmPassword?: string } = {};

    if (!password) {
      errors.password = "New password is required.";
    } else if (password.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }

    if (password !== confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!token) {
      setError("Unable to reset. Security token is missing.");
      return;
    }

    if (!validate()) return;

    setLoading(true);
    // TODO: Connect security token validation and password reset with Spring Boot API
    // e.g., axios.post("/api/auth/reset-password", { token, password })
    const result = await resetPassword(token, password);
    setLoading(false);

    if (result.success) {
      setSuccess(true);
    } else {
      setError(result.error || "Reset operation failed. The security token may have expired.");
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-[#fafafa] px-4 py-12">
      <div className="w-full max-w-md bg-white border border-neutral-100 rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
        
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
                Establish New Password
              </h1>
              <p className="text-xs sm:text-sm text-neutral-500 max-w-sm mx-auto">
                Securely reconfigure your corporate authentication parameters below.
              </p>
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-2.5 text-xs text-red-600 animate-fadeIn">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <p>{error}</p>
              </div>
            )}

            {/* If token is missing, show link to forgot password */}
            {!token && (
              <div className="pt-2">
                <Link
                  to="/forgot-password"
                  className="w-full py-3 bg-brand-navy-950 hover:bg-neutral-800 text-white rounded-xl font-bold text-xs text-center block transition-colors tracking-wide"
                >
                  Request a New Recovery Link
                </Link>
              </div>
            )}

            {token && (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                
                {/* Password */}
                <div className="space-y-1.5">
                  <label htmlFor="password" className="block text-xs font-mono font-bold uppercase tracking-wider text-neutral-600">
                    New Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (validationErrors.password) setValidationErrors({ ...validationErrors, password: undefined });
                      }}
                      disabled={loading}
                      placeholder="At least 6 characters"
                      className={`w-full pl-12 pr-10 py-3 rounded-xl border ${
                        validationErrors.password ? "border-red-300 focus:border-red-500" : "border-neutral-200 focus:border-brand-gold-500"
                      } focus:outline-none text-sm transition-colors bg-white/50`}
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
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        if (validationErrors.confirmPassword) setValidationErrors({ ...validationErrors, confirmPassword: undefined });
                      }}
                      disabled={loading}
                      placeholder="Confirm your password"
                      className={`w-full pl-12 pr-10 py-3 rounded-xl border ${
                        validationErrors.confirmPassword ? "border-red-300 focus:border-red-500" : "border-neutral-200 focus:border-brand-gold-500"
                      } focus:outline-none text-sm transition-colors bg-white/50`}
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

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-[#C5A059] hover:bg-[#B28B45] text-white rounded-xl font-bold shadow-md transition-colors flex items-center justify-center gap-2 text-xs uppercase tracking-wider cursor-pointer"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <RefreshCw className="w-4 h-4" />
                      <span>Update Password</span>
                    </>
                  )}
                </button>

              </form>
            )}

            <div className="pt-2 text-center">
              <Link to="/login" className="text-xs text-neutral-500 hover:text-neutral-800 transition-colors">
                Cancel and sign in instead
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6 text-center py-4 animate-fadeIn">
            <div className="w-16 h-16 bg-emerald-50 border border-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-500">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-display font-bold text-neutral-900">
                Password Reconfigured
              </h2>
              <p className="text-xs text-neutral-500 max-w-xs mx-auto leading-relaxed">
                Your B2B enterprise authentication credentials have been updated successfully. You can now use your new password.
              </p>
            </div>

            <button
              onClick={() => navigate("/login")}
              className="w-full py-3.5 bg-brand-navy-950 hover:bg-neutral-800 text-white rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              <span>Authenticate Session</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
