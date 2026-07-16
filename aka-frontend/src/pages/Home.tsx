import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import AkaLogo from "../components/AkaLogo";
import HeroProductShowcase from "../components/HeroProductShowcase";
import SpecularButton from "../components/SpecularButton";
import logoImage from "../assets/Logo.png";
import { 
  ArrowRight, Sparkles, Layers, Palette, Truck, Headphones, 
  Laptop, HeartPulse, GraduationCap, Factory, Shield, 
  ShoppingBag, TrendingUp, Calendar, Award
} from "lucide-react";
import { industries, statistics, processSteps } from "../data/mockData";
import LogoLoop from "../components/LogoLoop";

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

  const industryLogos = industries.map((ind) => {
    const IconComponent = iconMap[ind.iconName] || Laptop;
    return {
      node: (
        <div className="flex flex-col items-center justify-center gap-3 px-6 py-5 rounded-2xl border border-[#918da6] bg-[#7d7895] hover:bg-[#8a85a3] hover:border-[#C5A059]/50 hover:shadow-md transition-all duration-300 w-44 h-40 text-center">
          <div className="w-12 h-12 rounded-xl bg-brand-navy-950 text-brand-gold-500 flex items-center justify-center shadow-md">
            <IconComponent className="w-6 h-6 text-brand-gold-500" />
          </div>
          <span className="font-display font-bold text-sm text-white leading-tight whitespace-normal">
            {ind.name}
          </span>
        </div>
      ),
      title: ind.name,
    };
  });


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
      <section className="relative min-h-[80vh] lg:h-[calc(100vh-80px)] lg:min-h-[500px] lg:max-h-[750px] flex items-center bg-brand-navy-950 text-white py-10 lg:py-0 overflow-hidden">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full mb-2 w-fit"
              >
                <span className="w-2 h-2 bg-[#C5A059] rounded-full"></span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold-400 font-display">
                  Custom Corporate Gifts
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

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mt-8 flex flex-col sm:flex-row gap-4"
              >
                <SpecularButton
                  size="lg"
                  radius={12}
                  tint="#C5A059"
                  tintOpacity={1}
                  textColor="#ffffff"
                  lineColor="#ffffff"
                  baseColor="#9B7B3E"
                  intensity={1.2}
                  shineSize={15}
                  shineFade={30}
                  thickness={1.5}
                  speed={0.3}
                  followMouse={true}
                  proximity={200}
                  onClick={() => navigate("/products")}
                  className="group flex-1 sm:flex-initial"
                >
                  <span className="flex items-center justify-center gap-2">
                    Explore Products
                    <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform duration-200" />
                  </span>
                </SpecularButton>
                <SpecularButton
                  size="lg"
                  radius={12}
                  tint="#ffffff"
                  tintOpacity={0.05}
                  textColor="#ffffff"
                  lineColor="#ffffff"
                  baseColor="#334155"
                  intensity={0.8}
                  shineSize={12}
                  shineFade={35}
                  thickness={1}
                  speed={0.3}
                  followMouse={true}
                  proximity={200}
                  onClick={() => navigate("/contact?type=quote")}
                  className="flex-1 sm:flex-initial"
                >
                  Request Quote
                </SpecularButton>
              </motion.div>
            </div>

            <div className="lg:col-span-6 w-full flex items-center justify-center mt-12 lg:mt-0">
              <HeroProductShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT AKA */}
      <section className="py-24 bg-white border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
                <div className="inline-flex items-center gap-3 px-5 py-2 bg-slate-50 border border-slate-200/80 rounded-full h-fit w-fit shadow-sm hover:shadow transition-all duration-300">
                  <span className="w-3 h-3 bg-[#C5A059] rounded-full animate-pulse"></span>
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-neutral-600 font-display">About AKA</span>
                </div>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-neutral-900 tracking-tight leading-tight">
                Crafting Physical Products  <br />That Elevate Your Brand
              </h2>
              <div className="h-1 w-12 bg-[#C5A059] rounded-full" />
              <p className="text-neutral-600 leading-relaxed font-sans text-base">
               From employee welcome kits and client appreciation gifts to event merchandise and custom apparel, we manage the complete journey from concept and design to production, packaging, and delivery ensuring exceptional quality at every step.
              </p>
              
            </div>
            
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="absolute -inset-4 bg-[#F8F5F0]/80 rounded-3xl -rotate-2 w-full h-full max-w-sm mx-auto" />
              <div className="relative bg-brand-navy-950 rounded-2xl overflow-hidden shadow-2xl border border-neutral-800 p-6 sm:p-8 flex flex-col items-center justify-center text-center w-full max-w-sm mx-auto">
                {/* Logo Image */}
                <div className="relative group flex items-center justify-center p-4 bg-white/5 rounded-2xl border border-white/10 hover:border-[#C5A059]/30 transition-all duration-300 w-full max-w-[150px] aspect-square">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-[#C5A059] to-amber-500 rounded-2xl opacity-10 blur group-hover:opacity-20 transition duration-500" />
                  <img 
                    src={logoImage} 
                    alt="Anil Kumar Apparels Logo" 
                    className="relative max-w-full max-h-full object-contain filter brightness-110 contrast-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                {/* Highlighted Description */}
                <div className="mt-6">
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight bg-gradient-to-r from-white via-[#C5A059] to-white bg-clip-text text-transparent">
                    Anil Kumar Apparels
                  </h3>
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
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-neutral-900 tracking-tight mt-2">
              Industries We Serve
            </h2>
            <p className="text-neutral-500 mt-4 leading-relaxed text-sm">
              We customize merchandise to match sector compliance, events, and distinct recipient expectations.
            </p>
          </div>

          <div className="w-full py-4 relative overflow-hidden">
            <LogoLoop
              logos={industryLogos}
              speed={40}
              direction="left"
              logoHeight={160}
              gap={32}
              hoverSpeed={0}
              scaleOnHover
              fadeOut
              fadeOutColor="#ffffff"
              ariaLabel="Industries we serve"
            />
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
              Why Businesses Choose AKA
            </h2>
            <p className="text-neutral-400 mt-4 leading-relaxed">
              We combine premium craftsmanship, personalized branding, and dependable service to deliver corporate gifts and merchandise that leave a lasting impression.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
                      <div className="p-6 rounded-2xl bg-neutral-50/60 border border-black hover:border-black/80 hover:shadow-lg hover:shadow-slate-100 transition-all">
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



      {/* 8. STATISTICS SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {statistics.map((stat) => (
              <div 
                key={stat.label}
                className="p-8 rounded-2xl bg-neutral-50/40 border-2 border-neutral-300 text-center hover:shadow-md hover:border-neutral-400 transition-all duration-300"
              >
                <p className="text-4xl sm:text-5xl font-display font-bold text-brand-navy-950">
                  {stat.value}
                </p>
                <p className="text-[#C5A059] text-sm font-semibold tracking-wide uppercase mt-2 font-display">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>


    </div>
  );
}
