import { Link } from "react-router-dom";
import { HelpCircle, ArrowLeft, Award } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[#fafafa] px-4 py-20">
      <div className="max-w-md w-full bg-white rounded-3xl border border-neutral-100 shadow-xl p-8 sm:p-12 text-center space-y-6 relative overflow-hidden">
        
        {/* Background Design */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-gold-100/30 rounded-full blur-2xl" />
        
        <div className="mx-auto w-16 h-16 rounded-full bg-brand-navy-950 flex items-center justify-center border border-brand-gold-500/30 shadow-md">
          <Award className="w-8 h-8 text-brand-gold-500" />
        </div>

        <div className="space-y-2">
          <span className="text-[10px] font-mono font-bold tracking-widest text-brand-gold-600 uppercase">
            Directory Error 404
          </span>
          <h1 className="text-3xl font-display font-bold text-neutral-900 tracking-tight">
            Document Not Found
          </h1>
          <p className="text-neutral-500 text-sm leading-relaxed">
            The corporate layout or folder destination has been adjusted. Contact our administrative consultants or proceed back to HQ.
          </p>
        </div>

        <div className="pt-4">
          <Link
            to="/"
            className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-brand-navy-950 hover:bg-neutral-900 text-white font-semibold text-xs uppercase tracking-widest border border-neutral-800 transition-colors shadow-md group"
          >
            <ArrowLeft className="mr-2 w-3.5 h-3.5 text-brand-gold-500 group-hover:-translate-x-0.5 transition-transform" />
            Back to Headquarters
          </Link>
        </div>
      </div>
    </div>
  );
}
