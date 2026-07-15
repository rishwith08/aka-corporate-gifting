import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { 
  ArrowRight, Sparkles, Layers, Palette, Truck, Headphones, 
  Laptop, HeartPulse, GraduationCap, Factory, Shield, 
  ShoppingBag, TrendingUp, Calendar, CheckCircle2, Award
} from "lucide-react";
import { industries, statistics, processSteps } from "../data/mockData";

// Icon mapping helper for dynamic lucide icon rendering
const iconMap: Record<string, React.ComponentType<any>> = {
  Laptop,
  HeartPulse,
  GraduationCap,
  Factory,
  Shield,
  ShoppingBag,
  TrendingUp,
  Calendar
};

export default function Home() {
  const navigate = useNavigate();


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div className="overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center bg-brand-navy-950 text-white py-20">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1600&auto=format&fit=crop" 
            alt="Corporate Gifts" 
            className="w-full h-full object-cover opacity-15 filter grayscale contrast-125"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy-950 via-brand-navy-950/90 to-transparent" />
          {/* Decorative Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full mb-6 w-fit"
            >
              <span className="w-2 h-2 bg-[#C5A059] rounded-full"></span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold-400 font-display">
                Premium B2B Solutions
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-tight"
            >
              Corporate Gifting & <br />
              <span className="text-[#C5A059]">Merchandise</span> Solutions
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-6 text-lg sm:text-xl text-slate-300 font-sans leading-relaxed max-w-2xl"
            >
              Helping businesses create meaningful brand experiences through curated, high-end customized corporate gifts and welcome kits.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <Link
                to="/products"
                className="group inline-flex items-center justify-center px-8 py-4 bg-[#C5A059] text-white rounded-xl font-bold shadow-xl shadow-slate-900/50 hover:bg-[#B28B45] transition-all duration-300"
              >
                Explore Products
                <ArrowRight className="ml-2 w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact?type=quote"
                className="inline-flex items-center justify-center px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-xl font-bold transition-all duration-300"
              >
                Request Quote
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT AKA */}
      <section className="py-24 bg-white border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-50 border border-slate-100 rounded-full mb-2 w-fit">
                <span className="w-2 h-2 bg-[#C5A059] rounded-full"></span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 font-display">About AKA</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-neutral-900 tracking-tight leading-tight">
                Crafting physical items <br />that express your brand legacy.
              </h2>
              <div className="h-1 w-12 bg-[#C5A059] rounded-full" />
              <p className="text-neutral-600 leading-relaxed font-sans text-base">
                AKA is a premium B2B custom merchandise consultant. We partner with fast-growing enterprises, institutional networks, and luxury brands to design, curate, package, and deliver pristine-quality custom physical goods.
              </p>
              <p className="text-neutral-600 leading-relaxed font-sans text-base">
                Whether you need elegant customized corporate kits for remote onboarding, exclusive client appreciation rewards, high-end tech accessories for global events, or seasonal festival wraps, we act as your dedicated production agency.
              </p>
            </div>
            
            <div className="lg:col-span-7 relative">
              <div className="absolute -inset-4 bg-[#F8F5F0]/80 rounded-3xl -rotate-2" />
              <div className="relative bg-brand-navy-950 rounded-2xl overflow-hidden shadow-2xl border border-neutral-800">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop" 
                  alt="Corporate Gifting Team Session" 
                  className="w-full h-80 object-cover opacity-60 filter contrast-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-950 via-brand-navy-950/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-brand-gold-400 text-xs font-mono font-semibold uppercase tracking-widest mb-1">
                    Design Thinking
                  </p>
                  <p className="text-white text-lg font-display font-medium">
                    "We turn digital identity into premium physical tactile moments."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 4. INDUSTRIES WE SERVE */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-50 border border-slate-100 rounded-full mb-3 w-fit">
              <span className="w-2 h-2 bg-[#C5A059] rounded-full"></span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 font-display">Targeted Solutions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-neutral-900 tracking-tight mt-2">
              Industries We Serve
            </h2>
            <p className="text-neutral-500 mt-4 leading-relaxed text-sm">
              We customize merchandise to match sector compliance, events, and distinct recipient expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {industries.map((ind) => {
              const IconComponent = iconMap[ind.iconName] || Laptop;
              return (
                <div 
                  key={ind.id}
                  className="p-6 rounded-2xl border border-neutral-100 bg-neutral-50/40 hover:bg-white hover:shadow-lg hover:border-[#C5A059]/20 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0F172A] text-[#C5A059] flex items-center justify-center mb-5 shadow-sm">
                    <IconComponent className="w-5 h-5 text-[#C5A059]" />
                  </div>
                  <h3 className="font-display font-bold text-base text-neutral-900">
                    {ind.name}
                  </h3>
                  <p className="text-neutral-500 text-xs sm:text-sm mt-2.5 leading-relaxed">
                    {ind.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE AKA */}
      <section className="py-24 bg-brand-navy-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full mb-3 w-fit">
              <span className="w-2 h-2 bg-[#C5A059] rounded-full"></span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold-400 font-display">The AKA Advantage</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight mt-2 text-white">
              Why Corporate Leaders Choose AKA
            </h2>
            <p className="text-neutral-400 mt-4 leading-relaxed">
              We bridge the gap between premium retail luxury and large-scale customized B2B production.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {/* Cards */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#C5A059]/40 transition-all">
              <Award className="w-8 h-8 text-[#C5A059] mb-4" />
              <h3 className="font-display font-semibold text-lg text-white">Premium Quality</h3>
              <p className="text-neutral-400 text-xs sm:text-sm mt-3 leading-relaxed">
                Hand-selected, retail-grade raw materials. Every item feels like a luxury personal purchase, not a cheap giveaway.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#C5A059]/40 transition-all">
              <Layers className="w-8 h-8 text-[#C5A059] mb-4" />
              <h3 className="font-display font-semibold text-lg text-white">Bulk Orders</h3>
              <p className="text-neutral-400 text-xs sm:text-sm mt-3 leading-relaxed">
                Seamless management of wholesale volumes. Optimized pricing curves with low minimum order quantities.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#C5A059]/40 transition-all">
              <Palette className="w-8 h-8 text-[#C5A059] mb-4" />
              <h3 className="font-display font-semibold text-lg text-white">Custom Branding</h3>
              <p className="text-neutral-400 text-xs sm:text-sm mt-3 leading-relaxed">
                High-end laser etching, deep foil embossing, and screen printing conforming exactly to corporate design guidelines.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#C5A059]/40 transition-all">
              <Truck className="w-8 h-8 text-[#C5A059] mb-4" />
              <h3 className="font-display font-semibold text-lg text-white">Fast Delivery</h3>
              <p className="text-neutral-400 text-xs sm:text-sm mt-3 leading-relaxed">
                Guaranteed production times and air-freight logistics partners ensuring packages land intact on date targets.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#C5A059]/40 transition-all">
              <Headphones className="w-8 h-8 text-[#C5A059] mb-4" />
              <h3 className="font-display font-semibold text-lg text-white">Dedicated Support</h3>
              <p className="text-neutral-400 text-xs sm:text-sm mt-3 leading-relaxed">
                An expert corporate account manager oversees your batch from mockup approval through physical delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. OUR PROCESS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-50 border border-slate-100 rounded-full mb-3 w-fit">
              <span className="w-2 h-2 bg-[#C5A059] rounded-full"></span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 font-display">Execution Roadmap</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-neutral-900 tracking-tight mt-2">
              Our B2B Process
            </h2>
            <p className="text-neutral-500 mt-4 leading-relaxed text-sm">
              We manage everything from first discovery concepts through to global coordinate delivery.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-neutral-100 -translate-x-1/2 hidden md:block" />

            <div className="space-y-12">
              {processSteps.map((step, index) => {
                const isEven = index % 2 === 0;
                return (
                  <div 
                    key={step.step}
                    className={`flex flex-col md:flex-row items-stretch ${isEven ? "md:flex-row-reverse" : ""}`}
                  >
                    {/* Spacer */}
                    <div className="w-full md:w-1/2" />
                    
                    {/* Circle badge */}
                    <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-[#0F172A] text-[#C5A059] border border-[#C5A059]/30 flex items-center justify-center -translate-x-1/2 z-10 font-mono text-xs font-bold shadow-md">
                      {step.step}
                    </div>

                    {/* Content Box */}
                    <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? "md:pr-16" : "md:pl-16"} mt-1 md:mt-0`}>
                      <div className="p-6 rounded-2xl bg-neutral-50/60 border border-neutral-100 hover:border-neutral-200 hover:shadow-lg hover:shadow-slate-100 transition-all">
                        <h3 className="font-display font-bold text-lg text-[#0F172A]">
                          {step.title}
                        </h3>
                        <p className="text-neutral-500 text-xs sm:text-sm mt-2 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. OUR BRANDS (SANCHIKA SHOWCASE) */}
      <section className="py-24 bg-neutral-50/60 border-t border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-navy-950 rounded-3xl overflow-hidden shadow-xl border border-neutral-800 text-white relative">
            {/* Abstract Design */}
            <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-[#C5A059]/10 to-transparent hidden lg:block" />
            
            <div className="p-8 sm:p-12 md:p-16 lg:max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white/10 border border-white/20 rounded-full text-xs font-semibold uppercase tracking-widest font-mono">
                <span className="w-2 h-2 bg-[#C5A059] rounded-full"></span>
                <span className="text-brand-gold-400">House Brand Highlight</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-white leading-tight">
                Discover <span className="font-serif italic text-[#C5A059]">Sanchika®</span> Premium
              </h2>
              <p className="text-neutral-300 font-sans text-base leading-relaxed">
                Sanchika is our exclusive specialized house brand focused on high-end vegan leather bags, commuter travel packs, and bespoke travel accessories. Engineered for longevity and styled with refined executive elegance, Sanchika is perfect for executive welcome boxes.
              </p>
              
              <div className="pt-4 flex flex-wrap items-center gap-6">
                <div className="flex items-center space-x-2 text-xs text-neutral-400 font-mono">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
                  <span>Handcrafted Vegan Leather</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-neutral-400 font-mono">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
                  <span>YKK Metallic Zippers</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-neutral-400 font-mono">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
                  <span>Ergonomic Travel Shielding</span>
                </div>
              </div>

              <div className="pt-4 flex items-center space-x-4">
                <button 
                  disabled
                  className="px-6 py-3 rounded-full bg-neutral-800 text-neutral-500 text-xs font-semibold uppercase tracking-wider border border-neutral-700/50 cursor-not-allowed"
                >
                  Coming Soon
                </button>
                <Link 
                  to="/products?category=bags"
                  className="text-[#C5A059] hover:text-white text-xs font-semibold tracking-wider uppercase inline-flex items-center group"
                >
                  Explore Current Bags
                  <ArrowRight className="ml-1.5 w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. STATISTICS SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {statistics.map((stat) => (
              <div 
                key={stat.label}
                className="p-8 rounded-2xl bg-neutral-50/40 border border-neutral-100 text-center hover:shadow-md transition-shadow"
              >
                <p className="text-4xl sm:text-5xl font-display font-bold text-brand-navy-950">
                  {stat.value}
                </p>
                <p className="text-[#C5A059] text-sm font-semibold tracking-wide uppercase mt-2 font-display">
                  {stat.label}
                </p>
                <p className="text-neutral-500 text-xs mt-3 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA SECTION */}
      <section className="bg-brand-navy-950 text-white py-24 relative overflow-hidden">
        {/* Gradients */}
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl" />
        <div className="absolute left-0 top-0 w-96 h-96 bg-brand-navy-900/40 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full mb-3 w-fit mx-auto">
            <span className="w-2 h-2 bg-[#C5A059] rounded-full"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold-400 font-display">Get Started Today</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white leading-tight">
            Need customized corporate gifts <br />for your organization?
          </h2>
          <p className="text-neutral-300 font-sans text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Discuss your requirements with our dedicated corporate account managers. We'll curate mockups and send you custom RFQ estimates.
          </p>
          <div className="pt-6 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact?type=quote"
              className="px-8 py-4 bg-[#C5A059] hover:bg-[#B28B45] text-white rounded-xl font-bold shadow-xl shadow-slate-900/50 transition-colors tracking-wide text-sm"
            >
              Request a Quote
            </Link>
            <Link
              to="/contact?type=enquiry"
              className="px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-xl font-bold transition-all tracking-wide text-sm"
            >
              Contact Agent
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
