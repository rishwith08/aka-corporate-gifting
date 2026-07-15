import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Mail, Phone, MapPin, Send, FileCheck, CheckCircle2, RefreshCw, Layers, Sparkles, Building, Calendar, HelpCircle } from "lucide-react";
import { contactService } from "../services/contactService";
import { quoteService } from "../services/quoteService";
import { motion, AnimatePresence } from "motion/react";

export default function Contact() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Tab State: "inquiry" or "quote"
  const [activeTab, setActiveTab] = useState<"inquiry" | "quote">("inquiry");

  // Dynamic parameters passed from other pages (like catalog)
  useEffect(() => {
    const typeParam = searchParams.get("type");
    if (typeParam === "quote") {
      setActiveTab("quote");
    } else {
      setActiveTab("inquiry");
    }
  }, [searchParams]);

  // Form states - General Inquiry
  const [inquiryData, setInquiryData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [inquiryResult, setInquiryResult] = useState<{ success: boolean; message: string } | null>(null);

  // Form states - Request Quote (RFQ)
  const [quoteData, setQuoteData] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    productNeeded: "",
    estimatedQuantity: 50,
    preferredDeliveryDate: "",
    message: "",
    logoAttached: false,
  });
  const [logoFileName, setLogoFileName] = useState("");
  const [quoteSubmitting, setQuoteSubmitting] = useState(false);
  const [quoteResult, setQuoteResult] = useState<{ success: boolean; message: string; quoteReference?: string } | null>(null);

  // Prefill quote data if params exist
  useEffect(() => {
    const productParam = searchParams.get("product");
    const qtyParam = searchParams.get("qty");
    const projectRef = searchParams.get("projectRef");

    if (productParam || qtyParam || projectRef) {
      setQuoteData((prev) => ({
        ...prev,
        productNeeded: productParam || (projectRef ? `Inquire about: ${projectRef}` : ""),
        estimatedQuantity: qtyParam ? parseInt(qtyParam) : 50,
      }));
      setActiveTab("quote");
    }
  }, [searchParams]);

  const handleInquiryChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setInquiryData({ ...inquiryData, [e.target.name]: e.target.value });
  };

  const handleQuoteChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setQuoteData({ ...quoteData, [e.target.name]: e.target.value });
  };

  const handleMockLogoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setLogoFileName(e.target.files[0].name);
      setQuoteData({ ...quoteData, logoAttached: true });
    }
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySubmitting(true);
    setInquiryResult(null);

    try {
      const response = await contactService.submitContact(inquiryData);
      setInquiryResult(response);
      if (response.success) {
        setInquiryData({ name: "", company: "", email: "", phone: "", message: "" });
      }
    } catch (err) {
      setInquiryResult({ success: false, message: "A technical error occurred during submission." });
    } finally {
      setInquirySubmitting(false);
    }
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteSubmitting(true);
    setQuoteResult(null);

    try {
      const response = await quoteService.submitQuote(quoteData);
      setQuoteResult(response);
      if (response.success) {
        setQuoteData({
          companyName: "",
          contactPerson: "",
          email: "",
          phone: "",
          productNeeded: "",
          estimatedQuantity: 50,
          preferredDeliveryDate: "",
          message: "",
          logoAttached: false,
        });
        setLogoFileName("");
      }
    } catch (err) {
      setQuoteResult({ success: false, message: "An error occurred compiling your custom B2B estimate." });
    } finally {
      setQuoteSubmitting(false);
    }
  };

  return (
    <div className="bg-[#fafafa] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="border-b border-neutral-100 pb-10 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-50 border border-slate-100 rounded-full mb-3 w-fit">
            <span className="w-2 h-2 bg-[#C5A059] rounded-full"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 font-display">Get in Touch</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-neutral-900 tracking-tight mt-1">
            B2B Custom Consultation & Quotation
          </h1>
          <p className="text-neutral-500 text-sm sm:text-base mt-2.5 max-w-3xl leading-relaxed">
            Have a project or seasonal gifting event? Complete our targeted RFQ system or submit an executive enquiry. Our consultants will produce mockups and coordinate wholesale estimates.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Company Contact Details */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-brand-navy-950 text-white rounded-3xl p-8 border border-neutral-800 shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:2rem_2rem]" />
              <div className="relative z-10 space-y-6">
                <div className="flex flex-col gap-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-[10px] font-mono uppercase font-bold tracking-widest w-fit">
                    <span className="w-2 h-2 bg-[#C5A059] rounded-full"></span>
                    <span className="text-brand-gold-400">Corporate HQ</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-white">
                    AKA Gifting Solutions
                  </h3>
                </div>

                <div className="h-0.5 w-10 bg-[#C5A059] rounded-full" />

                <ul className="space-y-6 text-sm text-neutral-300">
                  <li className="flex items-start space-x-4">
                    <MapPin className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">
                      100 Executive Boulevard, Suite 400<br />
                      San Francisco, CA 94105
                    </span>
                  </li>
                  <li className="flex items-start space-x-4">
                    <Phone className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                    <span>+1 (800) 555-0190 (B2B Sales desk)</span>
                  </li>
                  <li className="flex items-start space-x-4">
                    <Mail className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                    <a href="mailto:partners@aka-gifts.com" className="hover:text-white transition-colors">
                      partners@aka-gifts.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Static Google Maps Placeholder */}
            <div className="bg-white rounded-3xl p-4 border border-neutral-100 shadow-sm space-y-3">
              <h4 className="text-xs font-bold font-display uppercase tracking-widest text-neutral-900 px-1">
                Our Geographic Coordinates
              </h4>
              <div className="h-44 w-full rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200/50 relative flex items-center justify-center">
                {/* Visual placeholder using an Unsplash map mockup */}
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=400&auto=format&fit=crop" 
                  alt="San Francisco Map Coordinates" 
                  className="absolute inset-0 w-full h-full object-cover filter brightness-95 opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-neutral-900/10" />
                <div className="relative z-10 bg-brand-navy-950 text-white text-[10px] font-mono border border-[#C5A059]/20 px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-[#C5A059]" />
                  <span>HQ: 37.7749° N, 122.4194° W</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Forms Panel (Tabs + Forms) */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-neutral-100 shadow-sm p-6 sm:p-10 space-y-8">
            
            {/* Tab Switches */}
            <div className="flex border-b border-neutral-100">
              <button
                onClick={() => { setActiveTab("inquiry"); setSearchParams({}); }}
                className={`flex-1 pb-4 text-sm font-semibold tracking-wide border-b-2 transition-all ${
                  activeTab === "inquiry"
                    ? "border-[#C5A059] text-brand-navy-950 font-bold"
                    : "border-transparent text-neutral-400 hover:text-neutral-700"
                }`}
              >
                1. General Corporate Enquiry
              </button>
              <button
                onClick={() => { setActiveTab("quote"); setSearchParams({ type: "quote" }); }}
                className={`flex-1 pb-4 text-sm font-semibold tracking-wide border-b-2 transition-all ${
                  activeTab === "quote"
                    ? "border-[#C5A059] text-brand-navy-950 font-bold"
                    : "border-transparent text-neutral-400 hover:text-neutral-700"
                }`}
              >
                2. Request B2B RFQ Quote
              </button>
            </div>

            <AnimatePresence mode="wait">
              {activeTab === "inquiry" ? (
                // FORM A: GENERAL CORPORATE INQUIRY
                <motion.form
                  key="inquiry-form"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleInquirySubmit}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold font-display uppercase tracking-widest text-neutral-700 mb-2">
                        Contact Person Name *
                      </label>
                      <input 
                        type="text"
                        name="name"
                        required
                        disabled={inquirySubmitting}
                        value={inquiryData.name}
                        onChange={handleInquiryChange}
                        placeholder="e.g., Sarah Jenkins"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-brand-gold-500 focus:outline-none text-sm transition-colors bg-neutral-50/20 disabled:opacity-60"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold font-display uppercase tracking-widest text-neutral-700 mb-2">
                        Corporate Company Name
                      </label>
                      <input 
                        type="text"
                        name="company"
                        disabled={inquirySubmitting}
                        value={inquiryData.company}
                        onChange={handleInquiryChange}
                        placeholder="e.g., Stripe, Inc."
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-brand-gold-500 focus:outline-none text-sm transition-colors bg-neutral-50/20 disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold font-display uppercase tracking-widest text-neutral-700 mb-2">
                        Email Address *
                      </label>
                      <input 
                        type="email"
                        name="email"
                        required
                        disabled={inquirySubmitting}
                        value={inquiryData.email}
                        onChange={handleInquiryChange}
                        placeholder="sarah.j@stripe.com"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-brand-gold-500 focus:outline-none text-sm transition-colors bg-neutral-50/20 disabled:opacity-60"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold font-display uppercase tracking-widest text-neutral-700 mb-2">
                        Direct Phone Number
                      </label>
                      <input 
                        type="tel"
                        name="phone"
                        disabled={inquirySubmitting}
                        value={inquiryData.phone}
                        onChange={handleInquiryChange}
                        placeholder="+1 (555) 019-9322"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-brand-gold-500 focus:outline-none text-sm transition-colors bg-neutral-50/20 disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-display uppercase tracking-widest text-neutral-700 mb-2">
                      Brief Message Description *
                    </label>
                    <textarea 
                      name="message"
                      required
                      rows={5}
                      disabled={inquirySubmitting}
                      value={inquiryData.message}
                      onChange={handleInquiryChange}
                      placeholder="Discuss details regarding standard timelines, customization bounds, or specialized volume shipping options here."
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-brand-gold-500 focus:outline-none text-sm transition-colors bg-neutral-50/20 disabled:opacity-60 resize-none"
                    />
                  </div>

                  {/* Submission Indicators */}
                  {inquiryResult && (
                    <div className={`p-4 rounded-xl border flex items-start space-x-3 text-xs ${
                      inquiryResult.success 
                        ? "bg-emerald-50 border-emerald-200 text-emerald-800" 
                        : "bg-rose-50 border-rose-200 text-rose-800"
                    }`}>
                      {inquiryResult.success ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <HelpCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <h4 className="font-bold">
                          {inquiryResult.success ? "Enquiry Registered Successfully" : "Submission Failed"}
                        </h4>
                        <p className="mt-1 leading-relaxed">{inquiryResult.message}</p>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={inquirySubmitting}
                    className="w-full inline-flex items-center justify-center py-4 rounded-xl bg-brand-navy-950 hover:bg-neutral-900 text-white font-bold text-xs uppercase tracking-widest border border-neutral-800 disabled:opacity-50 transition-colors shadow-md"
                  >
                    {inquirySubmitting ? (
                      <>
                        <RefreshCw className="animate-spin mr-2 w-4 h-4 text-[#C5A059]" />
                        Transmitting Corporate Enquiry...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 w-3.5 h-3.5 text-[#C5A059]" />
                        Submit General Enquiry
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                // FORM B: REQUEST A QUOTE (RFQ) FORM
                <motion.form
                  key="quote-form"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleQuoteSubmit}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold font-display uppercase tracking-widest text-neutral-700 mb-2">
                        Company Name *
                      </label>
                      <input 
                        type="text"
                        name="companyName"
                        required
                        disabled={quoteSubmitting}
                        value={quoteData.companyName}
                        onChange={handleQuoteChange}
                        placeholder="e.g., Stripe, Inc."
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-brand-gold-500 focus:outline-none text-sm transition-colors bg-neutral-50/20 disabled:opacity-60"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold font-display uppercase tracking-widest text-neutral-700 mb-2">
                        Contact Person Name *
                      </label>
                      <input 
                        type="text"
                        name="contactPerson"
                        required
                        disabled={quoteSubmitting}
                        value={quoteData.contactPerson}
                        onChange={handleQuoteChange}
                        placeholder="e.g., Sarah Jenkins"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-brand-gold-500 focus:outline-none text-sm transition-colors bg-neutral-50/20 disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold font-display uppercase tracking-widest text-neutral-700 mb-2">
                        Corporate Email *
                      </label>
                      <input 
                        type="email"
                        name="email"
                        required
                        disabled={quoteSubmitting}
                        value={quoteData.email}
                        onChange={handleQuoteChange}
                        placeholder="sarah.j@stripe.com"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-brand-gold-500 focus:outline-none text-sm transition-colors bg-neutral-50/20 disabled:opacity-60"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold font-display uppercase tracking-widest text-neutral-700 mb-2">
                        Contact Phone *
                      </label>
                      <input 
                        type="tel"
                        name="phone"
                        required
                        disabled={quoteSubmitting}
                        value={quoteData.phone}
                        onChange={handleQuoteChange}
                        placeholder="+1 (555) 019-9322"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-brand-gold-500 focus:outline-none text-sm transition-colors bg-neutral-50/20 disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold font-display uppercase tracking-widest text-neutral-700 mb-2">
                        Product Needed *
                      </label>
                      <input 
                        type="text"
                        name="productNeeded"
                        required
                        disabled={quoteSubmitting}
                        value={quoteData.productNeeded}
                        onChange={handleQuoteChange}
                        placeholder="e.g., Aero Insulated Tumbler, Executive Suite Kit"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-brand-gold-500 focus:outline-none text-sm transition-colors bg-neutral-50/20 disabled:opacity-60"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold font-display uppercase tracking-widest text-neutral-700 mb-2">
                        Est. Quantity *
                      </label>
                      <input 
                        type="number"
                        name="estimatedQuantity"
                        required
                        min={10}
                        disabled={quoteSubmitting}
                        value={quoteData.estimatedQuantity}
                        onChange={handleQuoteChange}
                        placeholder="Min 15"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-brand-gold-500 focus:outline-none text-sm transition-colors bg-neutral-50/20 disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold font-display uppercase tracking-widest text-neutral-700 mb-2">
                        Preferred Delivery Date
                      </label>
                      <input 
                        type="date"
                        name="preferredDeliveryDate"
                        disabled={quoteSubmitting}
                        value={quoteData.preferredDeliveryDate}
                        onChange={handleQuoteChange}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-brand-gold-500 focus:outline-none text-sm transition-colors bg-neutral-50/20 disabled:opacity-60"
                      />
                    </div>
                    {/* Logo Attachment Placeholder */}
                    <div>
                      <label className="block text-xs font-bold font-display uppercase tracking-widest text-neutral-700 mb-2">
                        Brand Logo Attachment (.AI / .EPS / .PDF)
                      </label>
                      <div className="relative border-2 border-dashed border-neutral-200 hover:border-[#C5A059] rounded-xl p-3.5 bg-neutral-50/40 hover:bg-neutral-50 transition-colors flex items-center justify-between overflow-hidden">
                        <div className="flex items-center space-x-2">
                          <FileCheck className="w-5 h-5 text-[#C5A059] shrink-0" />
                          <span className="text-xs text-neutral-500 truncate max-w-[150px]">
                            {logoFileName || "Attach vector file..."}
                          </span>
                        </div>
                        <input 
                          type="file"
                          accept=".ai,.eps,.pdf,.png,.jpg"
                          disabled={quoteSubmitting}
                          onChange={handleMockLogoSelect}
                          className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed"
                        />
                        <span className="text-[10px] bg-brand-navy-950 text-white px-2.5 py-1 rounded-lg font-semibold uppercase tracking-wide cursor-pointer select-none">
                          Browse
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-display uppercase tracking-widest text-neutral-700 mb-2">
                      Specific Customization Instructions
                    </label>
                    <textarea 
                      name="message"
                      rows={4}
                      disabled={quoteSubmitting}
                      value={quoteData.message}
                      onChange={handleQuoteChange}
                      placeholder="Detail logo dimensions, coordinate colors, cardboard debossing desires, or drop-ship address sheets here."
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-[#C5A059] focus:outline-none text-sm transition-colors bg-neutral-50/20 disabled:opacity-60 resize-none"
                    />
                  </div>

                  {/* Quote Result Indicators */}
                  {quoteResult && (
                    <div className={`p-4 rounded-xl border flex items-start space-x-3 text-xs ${
                      quoteResult.success 
                        ? "bg-slate-50 border-[#C5A059]/30 text-neutral-900" 
                        : "bg-rose-50 border-rose-200 text-rose-800"
                    }`}>
                      {quoteResult.success ? (
                        <CheckCircle2 className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                      ) : (
                        <HelpCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <h4 className="font-bold flex items-center gap-1.5">
                          {quoteResult.success ? (
                            <>
                              <Sparkles className="w-4 h-4 text-[#C5A059]" />
                              B2B RFQ Compiling Complete
                            </>
                          ) : (
                            "Compiling Failed"
                          )}
                        </h4>
                        <p className="mt-1 leading-relaxed text-neutral-600">{quoteResult.message}</p>
                        {quoteResult.quoteReference && (
                          <div className="mt-3 inline-flex items-center bg-brand-navy-950 text-white px-3 py-1 rounded-md font-mono text-[10px] tracking-wider uppercase">
                            Ref: {quoteResult.quoteReference}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={quoteSubmitting}
                    className="w-full inline-flex items-center justify-center py-4 rounded-xl bg-brand-navy-950 hover:bg-neutral-900 text-white font-bold text-xs uppercase tracking-widest border border-neutral-800 disabled:opacity-50 transition-colors shadow-md"
                  >
                    {quoteSubmitting ? (
                      <>
                        <RefreshCw className="animate-spin mr-2 w-4 h-4 text-[#C5A059]" />
                        Generating Custom Renders & Quote...
                      </>
                    ) : (
                      <>
                        <Building className="mr-2 w-3.5 h-3.5 text-[#C5A059]" />
                        Submit RFQ Quote Request
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </div>
  );
}
