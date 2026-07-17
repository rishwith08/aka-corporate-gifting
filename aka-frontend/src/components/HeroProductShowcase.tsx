import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

interface ProductLabel {
  id: string;
  name: string;
  desc: string;
  dotX: number; // percentage coordinates of point on product
  dotY: number;
  labelX: number; // percentage coordinates of label center/placement
  labelY: number;
  align: "left" | "right" | "top" | "bottom";
}

export default function HeroProductShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // 1. Mouse Interaction & 3D Tilt Values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Soft spring physics for the tilt
  const mouseXSpring = useSpring(x, { stiffness: 120, damping: 22 });
  const mouseYSpring = useSpring(y, { stiffness: 120, damping: 22 });

  // Transform mouse values to 3D rotation angles (subtle 2-4 degrees)
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);

  // Translate container slightly with mouse position for a layered parallax effect
  const translateX = useTransform(mouseXSpring, [-0.5, 0.5], ["-8px", "8px"]);
  const translateY = useTransform(mouseYSpring, [-0.5, 0.5], ["-8px", "8px"]);

  // Handle pointer hover position
  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    // Calculate normalized position between -0.5 and 0.5
    const mouseX = (event.clientX - rect.left) / width - 0.5;
    const mouseY = (event.clientY - rect.top) / height - 0.5;

    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setHoveredLabel(null);
  };

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // 2. Specifications of our 5 products with relative coordinates
  const labels: ProductLabel[] = [
    {
      id: "flask",
      name: "Smart Insulated Flask",
      desc: "Double-walled vacuum thermal control with gold accents",
      dotX: 30,
      dotY: 42,
      labelX: 22,
      labelY: 26,
      align: "top",
    },
    {
      id: "pen",
      name: "Luxury Matte Rollerball",
      desc: "Solid brass barrel with premium gold plated clip",
      dotX: 52,
      dotY: 34,
      labelX: 56,
      labelY: 14,
      align: "top",
    },
    {
      id: "mug",
      name: "Ceramic Executive Mug",
      desc: "Ergonomic golden handle with matte-slate finish",
      dotX: 72,
      dotY: 45,
      labelX: 76,
      labelY: 26,
      align: "top",
    },
    {
      id: "stand",
      name: "Alloy Desktop Stand",
      desc: "Ergonomic multi-angle phone stand in satin gold",
      dotX: 36,
      dotY: 62,
      labelX: 24,
      labelY: 78,
      align: "bottom",
    },
    {
      id: "keychain",
      name: "Gold-Plated Key Fob",
      desc: "Woven leather loop with laser-engraved rings",
      dotX: 68,
      dotY: 68,
      labelX: 78,
      labelY: 80,
      align: "bottom",
    },
  ];

  // Helper to construct connector SVG path lines
  const getConnectorPath = (label: ProductLabel) => {
    // Return a beautiful curved/stepped line from label to dot
    const startX = label.labelX;
    const startY = label.labelY;
    const endX = label.dotX;
    const endY = label.dotY;

    // Direct sleek bezier curve representing high-end HUD graphics
    const controlX = startX + (endX - startX) * 0.5;
    const controlY = startY + (endY - startY) * 0.2; // slight step vertical bias
    return `M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`;
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[380px] md:h-[420px] lg:h-[440px] xl:h-[480px] rounded-3xl bg-brand-navy-950/40 border border-white/10 backdrop-blur-md overflow-hidden select-none cursor-pointer flex items-center justify-center p-4 shadow-2xl"
      style={{ perspective: "1200px" }}
    >
      {/* 4. PREMIUM BACKGROUND EFFECTS */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Dark Navy Radial Gradient blending with Hero Section background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(30,41,59,0.45)_0%,rgba(15,23,42,1)_100%)]" />

        {/* Cinematic Golden Light Streak */}
        <div className="absolute top-1/4 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/15 to-transparent blur-sm animate-pulse duration-[8000ms]" />
        
        {/* Ambient Glows */}
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-blue-500/5 rounded-full filter blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-[#C5A059]/5 rounded-full filter blur-[100px]" />

        {/* Subtle HUD Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.04] mix-blend-overlay bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"
          style={{ maskImage: "radial-gradient(circle, black, transparent 80%)" }}
        />

        {/* Floating Ambient Particles */}
        {isLoaded && (
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-blue-400/30"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  scale: Math.random() * 1.5 + 0.5,
                  boxShadow: "0 0 8px rgba(96, 165, 250, 0.5)",
                }}
                animate={{
                  y: [0, -100 - Math.random() * 100],
                  x: [0, (Math.random() - 0.5) * 50],
                  opacity: [0, 0.7, 0],
                }}
                transition={{
                  duration: Math.random() * 12 + 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: Math.random() * 10,
                }}
              />
            ))}
          </div>
        )}

        {/* Golden vignette border overlay */}
        <div className="absolute inset-0 border border-white/5 rounded-3xl pointer-events-none" />
      </div>

      {/* 5. THE 3D ROTATABLE CONTAINER FOR ALL PRODUCTS */}
      <motion.div
        className="relative w-full max-w-[300px] sm:max-w-[340px] md:max-w-[360px] lg:max-w-[350px] xl:max-w-[380px] aspect-square flex items-center justify-center z-10 pointer-events-auto"
        style={{
          rotateX,
          rotateY,
          translateX,
          translateY,
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Soft dynamic glow/shadow below the gift box */}
        <div 
          className="absolute bottom-12 left-[15%] right-[15%] h-12 rounded-full bg-slate-900/90 filter blur-xl shadow-[0_40px_60px_rgba(0,0,0,0.9)] opacity-80"
          style={{ transform: "translateZ(-40px)" }}
        />
        <div 
          className="absolute bottom-14 left-[20%] right-[20%] h-8 rounded-full bg-[#C5A059]/10 filter blur-lg animate-pulse"
          style={{ transform: "translateZ(-30px)" }}
        />

        {/* Vector SVG Products & Gift Box */}
        <svg
          viewBox="0 0 500 500"
          className="w-full h-full select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Gradients for Luxury Box */}
            <linearGradient id="boxInside" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0B101E" />
              <stop offset="100%" stopColor="#1B243B" />
            </linearGradient>
            <linearGradient id="boxFront" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            <linearGradient id="goldRim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D4AF37" />
              <stop offset="30%" stopColor="#FFF2B2" />
              <stop offset="70%" stopColor="#AA7C11" />
              <stop offset="100%" stopColor="#F3E5AB" />
            </linearGradient>
            
            {/* Gradients for Vacuum Bottle */}
            <linearGradient id="bottleBody" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#111827" />
              <stop offset="25%" stopColor="#1F2937" />
              <stop offset="60%" stopColor="#374151" />
              <stop offset="100%" stopColor="#111827" />
            </linearGradient>
            <linearGradient id="goldCollar" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#AA7C11" />
              <stop offset="50%" stopColor="#FFF2B2" />
              <stop offset="100%" stopColor="#966F10" />
            </linearGradient>

            {/* Gradients for Notebook */}
            <linearGradient id="notebookCover" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="50%" stopColor="#111827" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>

            {/* Gradients for Ceramic Mug */}
            <linearGradient id="mugGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="50%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            
            {/* Glass effect filter */}
            <filter id="glassBlur">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>

          {/* ==================== 1. GIFT BOX BACKGROUND (INSIDE) ==================== */}
          {/* Back Wall & Base Velvet Lining */}
          <g id="boxInsideWall" style={{ transform: "translateZ(-20px)" }}>
            {/* Open top Box shape representation */}
            <path
              d="M 120 280 L 380 280 L 410 390 L 90 390 Z"
              fill="url(#boxInside)"
              stroke="#1E293B"
              strokeWidth="1.5"
            />
            {/* Premium Gold interior trim back line */}
            <line x1="120" y1="280" x2="380" y2="280" stroke="url(#goldRim)" strokeWidth="1" opacity="0.6" />
          </g>

          {/* ==================== 2. FLOATING PRODUCTS ==================== */}
          
          {/* A. SMART INSULATED FLASK */}
          <motion.g
            id="product-flask"
            animate={{
              y: [0, -12, 0],
              rotate: [0, 1.5, 0],
            }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.2,
            }}
            style={{ transformOrigin: "150px 240px", transform: "translateZ(10px)" }}
          >
            {/* Bottle Shadow */}
            <ellipse cx="150" cy="330" rx="20" ry="6" fill="black" opacity="0.4" />
            
            {/* Bottle Body */}
            <rect x="132" y="150" width="36" height="150" rx="10" fill="url(#bottleBody)" />
            
            {/* Gold highlights at the neck & base */}
            <rect x="132" y="160" width="36" height="8" fill="url(#goldCollar)" />
            <rect x="132" y="282" width="36" height="12" rx="4" fill="url(#goldCollar)" />
            
            {/* Silver cap */}
            <rect x="138" y="132" width="24" height="18" rx="3" fill="url(#goldCollar)" />
            <rect x="144" y="126" width="12" height="6" rx="1" fill="#4B5563" />

            {/* Specular reflection line (3D curve overlay) */}
            <path d="M 140 150 Q 142 220 140 300" stroke="white" strokeWidth="1.5" opacity="0.15" fill="none" />
            
            {/* Subtle brand badge on flask */}
            <circle cx="150" cy="230" r="5" fill="#C5A059" opacity="0.7" />
          </motion.g>


          {/* B. SAFFIANO LEATHER JOURNAL */}
          <motion.g
            id="product-notebook"
            animate={{
              y: [0, -15, 0],
              rotate: [0, -1, 0],
            }}
            transition={{
              duration: 6.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.1,
            }}
            style={{ transformOrigin: "215px 230px", transform: "translateZ(20px)" }}
          >
            {/* Journal shadow */}
            <path d="M 180 320 L 260 330 L 250 335 L 170 325 Z" fill="black" opacity="0.5" />

            {/* Leather Cover (angled/tilted layout) */}
            <g style={{ transform: "rotate(-8deg) translate(20px, 30px)" }}>
              {/* Back pages edge */}
              <rect x="171" y="112" width="62" height="92" rx="5" fill="#E2E8F0" />
              
              {/* Cover */}
              <rect x="170" y="110" width="60" height="94" rx="5" fill="url(#notebookCover)" stroke="#334155" strokeWidth="0.5" />
              
              {/* Gold Ribbon bookmark */}
              <path d="M 215 204 L 219 222 L 214 220 L 210 222 Z" fill="url(#goldRim)" />

              {/* Minimalist hot gold foil embossed "AKA" geometric logo on cover */}
              <g style={{ transform: "translate(192px, 145px) scale(0.65)" }}>
                <path d="M 10 5 L 18 20 L 2 20 Z" fill="none" stroke="#C5A059" strokeWidth="1.5" />
                <line x1="6" y1="15" x2="14" y2="15" stroke="#C5A059" strokeWidth="1" />
              </g>

              {/* Spine edge line */}
              <line x1="171" y1="110" x2="171" y2="204" stroke="#475569" strokeWidth="1.5" />
            </g>
          </motion.g>


          {/* C. LUXURY METALLIC PEN */}
          <motion.g
            id="product-pen"
            animate={{
              y: [-10, 10, -10],
              rotate: [-15, -12, -15],
            }}
            transition={{
              duration: 4.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            style={{ transformOrigin: "260px 170px", transform: "translateZ(30px)" }}
          >
            {/* Pen shadow */}
            <ellipse cx="260" cy="240" rx="3" ry="15" fill="black" opacity="0.35" style={{ transform: "rotate(45deg)" }} />

            {/* Pen cap */}
            <rect x="256" y="120" width="8" height="50" rx="2" fill="#1E293B" />
            <rect x="256" y="130" width="8" height="4" fill="url(#goldRim)" />
            {/* Pen clip */}
            <path d="M 258 130 L 258 152 Q 256 156 254 156" stroke="url(#goldRim)" strokeWidth="1.5" fill="none" />
            
            {/* Pen body */}
            <rect x="257" y="169" width="6.5" height="58" rx="1.5" fill="url(#bottleBody)" />
            <rect x="257" y="169" width="6.5" height="3" fill="url(#goldRim)" />
            <path d="M 257 227 L 260.25 235 L 263.5 227 Z" fill="url(#goldRim)" />
          </motion.g>


          {/* D. CERAMIC EXECUTIVE MUG */}
          <motion.g
            id="product-mug"
            animate={{
              y: [0, -8, 0],
              rotate: [0, -1.5, 0],
            }}
            transition={{
              duration: 5.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.8,
            }}
            style={{ transformOrigin: "355px 230px", transform: "translateZ(15px)" }}
          >
            {/* Mug Shadow */}
            <ellipse cx="355" cy="275" rx="26" ry="7" fill="black" opacity="0.4" />

            {/* Gold Handle */}
            <path
              d="M 370 195 C 400 195, 400 245, 370 245"
              fill="none"
              stroke="url(#goldRim)"
              strokeWidth="7"
              strokeLinecap="round"
            />
            {/* Handle highlight inner */}
            <path
              d="M 370 195 C 394 195, 394 245, 370 245"
              fill="none"
              stroke="#FFF"
              strokeWidth="1"
              opacity="0.3"
            />

            {/* Ceramic Cylinder Body */}
            <rect x="325" y="180" width="50" height="85" rx="8" fill="url(#mugGradient)" stroke="#1E293B" strokeWidth="0.5" />
            
            {/* Inside Rim Gold Oval (looks full or gold inside) */}
            <ellipse cx="350" cy="180" rx="25" ry="5" fill="url(#goldRim)" />
            <ellipse cx="350" cy="181" rx="21" ry="3.5" fill="#0F172A" />

            {/* Highlight */}
            <path d="M 333 186 Q 335 220 333 256" stroke="white" strokeWidth="1.5" opacity="0.12" fill="none" />
          </motion.g>


          {/* E. ALLOY DESKTOP PHONE STAND */}
          <motion.g
            id="product-stand"
            animate={{
              y: [0, -6, 0],
              rotate: [0, 1, 0],
            }}
            transition={{
              duration: 5.0,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5,
            }}
            style={{ transformOrigin: "185px 280px", transform: "translateZ(25px)" }}
          >
            {/* Stand shadow */}
            <ellipse cx="185" cy="315" rx="16" ry="4" fill="black" opacity="0.35" />

            {/* Curved support neck */}
            <path
              d="M 185 305 Q 192 265 178 260 Q 174 258 175 254"
              fill="none"
              stroke="url(#goldRim)"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            
            {/* Base plate */}
            <rect x="172" y="300" width="26" height="6" rx="2" fill="url(#goldRim)" />
            
            {/* Supporting cradle plate angled */}
            <g style={{ transform: "translate(174px, 246px) rotate(-22deg)" }}>
              <rect x="0" y="0" width="18" height="24" rx="2" fill="url(#goldRim)" />
              <path d="M -2 20 L 20 20 L 20 24 L -2 24 Z" fill="url(#goldRim)" /> {/* ledge */}
              <rect x="2" y="2" width="14" height="16" rx="1" fill="#1E293B" /> {/* rubber pad */}
            </g>
          </motion.g>


          {/* F. TEXTURED LEATHER CARD WALLET */}
          <motion.g
            id="product-holder"
            animate={{
              y: [0, -10, 0],
              rotate: [0, 2, 0],
            }}
            transition={{
              duration: 6.0,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.7,
            }}
            style={{ transformOrigin: "265px 295px", transform: "translateZ(28px)" }}
          >
            {/* Holder shadow */}
            <ellipse cx="265" cy="315" rx="20" ry="5" fill="black" opacity="0.45" />

            {/* Leather Wallet Body */}
            <rect x="240" y="270" width="48" height="34" rx="4" fill="#0B0F19" stroke="#334155" strokeWidth="0.5" />
            
            {/* Curved pocket sleeve in front */}
            <path
              d="M 240 282 Q 264 290 288 282 L 288 304 C 288 304, 288 304, 288 304 A 4 4 0 0 1 284 308 L 244 308 A 4 4 0 0 1 240 304 Z"
              fill="#131929"
            />
            
            {/* Gold contrast stitching line */}
            <path
              d="M 242 284 Q 264 292 286 284"
              stroke="url(#goldRim)"
              strokeWidth="0.8"
              strokeDasharray="2,1.5"
              fill="none"
            />
            <path
              d="M 242 272 L 242 306 L 286 306 L 286 272"
              stroke="url(#goldRim)"
              strokeWidth="0.8"
              strokeDasharray="2,1.5"
              fill="none"
            />
            
            {/* Metal corner tabs */}
            <path d="M 240 273 L 243 270 L 240 270 Z" fill="url(#goldRim)" />
            <path d="M 288 273 L 285 270 L 288 270 Z" fill="url(#goldRim)" />

            {/* Peeking gold card top edge */}
            <rect x="245" y="264" width="38" height="12" rx="1.5" fill="url(#goldRim)" opacity="0.9" />
          </motion.g>


          {/* G. GOLD-PLATED KEY FOB / KEYCHAIN */}
          <motion.g
            id="product-keychain"
            animate={{
              y: [0, -7, 0],
              rotate: [0, -3, 0],
            }}
            transition={{
              duration: 5.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.3,
            }}
            style={{ transformOrigin: "330px 310px", transform: "translateZ(35px)" }}
          >
            {/* Keychain shadow */}
            <ellipse cx="330" cy="335" rx="12" ry="3" fill="black" opacity="0.3" />

            {/* Metal Ring */}
            <circle cx="330" cy="298" r="10" fill="none" stroke="url(#goldRim)" strokeWidth="2.5" />
            <circle cx="330" cy="298" r="7.5" fill="none" stroke="#223" strokeWidth="0.5" />

            {/* Metal Connect clasp */}
            <rect x="327" y="306" width="6" height="6" rx="1" fill="url(#goldRim)" />

            {/* Leather Loop */}
            <path
              d="M 326 312 L 334 312 L 336 334 C 336 338, 324 338, 324 334 Z"
              fill="#1E293B"
              stroke="#AA7C11"
              strokeWidth="0.5"
            />
            {/* Woven pattern details */}
            <line x1="327" y1="316" x2="333" y2="322" stroke="url(#goldRim)" strokeWidth="0.75" />
            <line x1="327" y1="322" x2="333" y2="328" stroke="url(#goldRim)" strokeWidth="0.75" />
            <line x1="333" y1="316" x2="327" y2="322" stroke="url(#goldRim)" strokeWidth="0.75" />
            <line x1="333" y1="322" x2="327" y2="328" stroke="url(#goldRim)" strokeWidth="0.75" />
          </motion.g>


          {/* ==================== 3. GIFT BOX FOREGROUND (FRONT PANEL) ==================== */}
          {/* Front Wall with golden edge and embossed AKA logo */}
          <g id="boxFrontWall" style={{ transform: "translateZ(40px)" }}>
            {/* Outer Box body shadow catcher */}
            <path
              d="M 90 390 L 410 390 L 375 440 L 125 440 Z"
              fill="url(#boxFront)"
              stroke="#0B0F19"
              strokeWidth="0.5"
            />
            {/* Box Front Face Panel */}
            <path
              d="M 90 390 L 410 390 L 375 440 L 125 440 Z"
              fill="url(#boxFront)"
            />

            {/* Dynamic Gold Rim on Front Edges */}
            <path
              d="M 90 390 L 410 390 L 375 440 L 125 440 Z"
              fill="none"
              stroke="url(#goldRim)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* Minimalist modern hot foil gold embossed 'AKA' Logo Centered on Front Panel */}
            <g style={{ transform: "translate(225px, 402px) scale(0.9)" }}>
              {/* Embossed text look using deep metallic gold colors */}
              <text
                x="15"
                y="24"
                fill="url(#goldRim)"
                fontFamily="system-ui, -apple-system, sans-serif"
                fontSize="18"
                fontWeight="800"
                letterSpacing="4"
                textAnchor="center"
                style={{ textShadow: "0px 1px 1px rgba(0,0,0,0.8)" }}
              >
                AKA
              </text>
              {/* Subtle accent border */}
              <rect x="-8" y="6" width="64" height="24" rx="2" fill="none" stroke="url(#goldRim)" strokeWidth="0.75" opacity="0.6" />
            </g>
            
            {/* Subtle gloss shine streak overlay on the front face */}
            <path d="M 125 440 L 220 390 L 245 390 L 150 440 Z" fill="white" opacity="0.04" />
          </g>

        </svg>

        {/* ==================== 6. HUD PRODUCT LABELS & CONNECTOR LINES ==================== */}
        {/* We use an HTML layer positioned absolutely over the SVG container for perfectly crisp text and interactivity */}
        <div className="absolute inset-0 z-50 pointer-events-none">
          {/* Render Vector connector lines dynamically */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="glowLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C5A059" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            {labels.map((label, idx) => {
              const isHoveredOrActive = hoveredLabel === label.id || hoveredLabel === null;
              return (
                <g key={`line-${label.id}`}>
                  {/* Glowing connector line path */}
                  <motion.path
                    d={getConnectorPath(label)}
                    fill="none"
                    stroke="url(#glowLineGrad)"
                    strokeWidth={hoveredLabel === label.id ? "0.6" : "0.3"}
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={isLoaded ? { 
                      pathLength: 1, 
                      opacity: isHoveredOrActive ? (hoveredLabel === label.id ? 0.9 : 0.45) : 0.15 
                    } : {}}
                    transition={{
                      pathLength: { duration: 0.8, delay: 0.5 + idx * 0.15, ease: "easeOut" },
                      opacity: { duration: 0.3 }
                    }}
                  />
                  {/* Glowing anchor dot on product */}
                  <motion.circle
                    cx={label.dotX}
                    cy={label.dotY}
                    r={hoveredLabel === label.id ? 1.4 : 0.8}
                    fill="#C5A059"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={isLoaded ? { 
                      scale: 1, 
                      opacity: isHoveredOrActive ? 1 : 0.3 
                    } : {}}
                    transition={{ delay: 0.5 + idx * 0.15, duration: 0.4 }}
                  />
                  {/* Pulsing glow ring around product anchor */}
                  {hoveredLabel === label.id && (
                    <circle
                      cx={label.dotX}
                      cy={label.dotY}
                      r="2.5"
                      fill="none"
                      stroke="#C5A059"
                      strokeWidth="0.25"
                      className="animate-ping"
                      style={{ transformOrigin: `${label.dotX}% ${label.dotY}%` }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* HTML Glassmorphic Label Cards */}
          {labels.map((label, idx) => {
            const isHovered = hoveredLabel === label.id;
            const isAnyHovered = hoveredLabel !== null;
            
            // Align label box adjustments based on orientation
            let translateStyle = "";
            if (label.align === "left") translateStyle = "-translate-x-full -translate-y-1/2";
            else if (label.align === "right") translateStyle = "translate-x-0 -translate-y-1/2";
            else if (label.align === "top") translateStyle = "-translate-x-1/2 -translate-y-full";
            else if (label.align === "bottom") translateStyle = "-translate-x-1/2";

            return (
              <motion.div
                key={`label-card-${label.id}`}
                className="absolute pointer-events-auto cursor-pointer"
                style={{
                  left: `${label.labelX}%`,
                  top: `${label.labelY}%`,
                }}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={isLoaded ? { 
                  opacity: !isAnyHovered || isHovered ? 1 : 0.25,
                  scale: isHovered ? 1.05 : 1,
                  y: 0
                } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.7 + idx * 0.12,
                  ease: [0.16, 1, 0.3, 1]
                }}
                onMouseEnter={() => setHoveredLabel(label.id)}
                onMouseLeave={() => setHoveredLabel(null)}
              >
                {/* Micro interactive indicator point */}
                <div 
                  className={`absolute flex items-center justify-center p-1 rounded-full ${translateStyle}`}
                >
                  <div 
                    className={`px-3 py-1.5 rounded-xl border backdrop-blur-md transition-all duration-300 shadow-xl ${
                      isHovered 
                        ? "bg-slate-900/95 border-[#C5A059]/80 shadow-[#C5A059]/10" 
                        : "bg-slate-950/70 border-white/10"
                    } min-w-[130px] sm:min-w-[160px]`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${isHovered ? "bg-[#C5A059]" : "bg-blue-400"} animate-pulse`} />
                      <span className="text-[10px] sm:text-xs font-display font-bold text-white tracking-tight leading-none block">
                        {label.name}
                      </span>
                    </div>
                    {isHovered && (
                      <motion.p 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="text-[8px] sm:text-[9px] text-slate-400 mt-1.5 font-sans leading-tight"
                      >
                        {label.desc}
                      </motion.p>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
