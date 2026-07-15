import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Search, SlidersHorizontal, Eye, ShieldCheck, Check, HelpCircle, CornerDownRight, X, ArrowRight, ShoppingCart } from "lucide-react";
import { productService } from "../services/productService";
import { Product } from "../types";
import { categories } from "../data/mockData";
import { motion, AnimatePresence } from "motion/react";

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Load category from query string if available
  const activeCategory = searchParams.get("category") || "all";
  const [searchTerm, setSearchTerm] = useState("");
  const [productsList, setProductsList] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Fetch products through the service
  useEffect(() => {
    const fetchCatalog = async () => {
      setIsLoading(true);
      try {
        const data = await productService.getProducts(activeCategory, searchTerm);
        setProductsList(data);
      } catch (err) {
        console.error("Error loading product catalog:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCatalog();
  }, [activeCategory, searchTerm]);

  const handleCategoryChange = (catId: string) => {
    setSearchParams(catId === "all" ? {} : { category: catId });
  };

  const handleOpenDetails = (prod: Product) => {
    setSelectedProduct(prod);
  };

  const handleCloseDetails = () => {
    setSelectedProduct(null);
  };

  const handleInquireFromProduct = (prod: Product) => {
    setSelectedProduct(null);
    // Route to contact page with prefilled parameters
    navigate(`/contact?type=quote&product=${encodeURIComponent(prod.name)}&qty=${prod.minimumOrder}`);
  };

  return (
    <div className="bg-[#fafafa] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="border-b border-neutral-100 pb-10 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-50 border border-slate-100 rounded-full mb-3 w-fit">
            <span className="w-2 h-2 bg-[#C5A059] rounded-full"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 font-display">Corporate Catalog</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-neutral-900 tracking-tight mt-1">
            Custom Merchandise & Corporate Gifts
          </h1>
          <p className="text-neutral-500 text-sm sm:text-base mt-2.5 max-w-3xl leading-relaxed">
            Every product in our curated collection is vetted for brand-fidelity, ecological footprint, and durability. Add your custom logo in premium prints, debossing, or laser engraving.
          </p>
        </div>

        {/* Filter & Search Bar Section */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-10">
          {/* Search Box */}
          <div className="lg:col-span-3 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text"
              placeholder="Search by name, description, materials, or features..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-neutral-200/80 bg-white shadow-sm focus:border-[#C5A059] focus:outline-none text-sm transition-colors"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-neutral-600 font-medium"
              >
                Clear
              </button>
            )}
          </div>
          {/* Active indicator or label */}
          <div className="flex items-center justify-start lg:justify-end">
            <div className="inline-flex items-center space-x-2 text-xs font-mono bg-white border border-neutral-100 px-4 py-3 rounded-2xl shadow-sm text-neutral-500">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Category Filter: <b>{activeCategory.toUpperCase()}</b></span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Categories Sidebar */}
          <div className="lg:col-span-3 space-y-2 bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm">
            <h3 className="font-display font-bold text-xs uppercase tracking-widest text-brand-navy-950 mb-4 pb-2 border-b border-neutral-50">
              Categories
            </h3>
            <button
              onClick={() => handleCategoryChange("all")}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeCategory === "all"
                  ? "bg-brand-navy-950 text-white font-semibold shadow-sm"
                  : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
              }`}
            >
              All Products
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? "bg-brand-navy-950 text-white font-semibold shadow-sm"
                    : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Product Cards Grid Area */}
          <div className="lg:col-span-9">
            {isLoading ? (
              // 1. Loading Skeletons
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((skel) => (
                  <div key={skel} className="bg-white rounded-2xl border border-neutral-100 p-4 space-y-4 animate-pulse">
                    <div className="bg-neutral-200 h-48 rounded-xl w-full" />
                    <div className="h-4 bg-neutral-200 rounded w-1/3" />
                    <div className="h-6 bg-neutral-200 rounded w-3/4" />
                    <div className="h-4 bg-neutral-200 rounded w-5/6" />
                    <div className="pt-4 border-t border-neutral-100 flex justify-between">
                      <div className="h-4 bg-neutral-200 rounded w-1/4" />
                      <div className="h-6 bg-neutral-200 rounded w-1/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : productsList.length === 0 ? (
              // 2. Empty State
              <div className="text-center py-20 bg-white rounded-2xl border border-neutral-100 shadow-sm">
                <HelpCircle className="w-12 h-12 text-neutral-300 mx-auto mb-4" />
                <h3 className="font-display font-bold text-lg text-neutral-900">No products found</h3>
                <p className="text-neutral-500 text-xs sm:text-sm mt-1 max-w-md mx-auto leading-relaxed">
                  We couldn't find matches for "{searchTerm}" in this category. We support bespoke product sourcing for corporate orders.
                </p>
                <button
                  onClick={() => { setSearchTerm(""); handleCategoryChange("all"); }}
                  className="mt-6 inline-flex items-center justify-center px-5 py-2 rounded-full bg-brand-navy-950 text-white text-xs font-semibold tracking-wider uppercase hover:bg-neutral-900 transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              // 3. Products List Grid
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {productsList.map((prod) => (
                  <div 
                    key={prod.id}
                    id={`product-card-${prod.id}`}
                    className="bg-white rounded-2xl border border-neutral-100 shadow-sm hover:shadow-xl hover:border-[#C5A059]/40 transition-all duration-300 flex flex-col h-full group"
                  >
                    {/* Image Header with Badge Overlay */}
                    <div className="relative h-48 sm:h-52 overflow-hidden rounded-t-2xl bg-neutral-100">
                      <img 
                        src={prod.image} 
                        alt={prod.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                        <span className="bg-brand-navy-950 text-white text-[10px] font-mono tracking-widest font-bold uppercase px-2.5 py-1 rounded-md shadow-md border border-neutral-800">
                          MOQ: {prod.minimumOrder}
                        </span>
                        {prod.customizationAvailable && (
                          <span className="bg-[#C5A059] text-white text-[9px] font-display tracking-wider font-bold uppercase px-2 py-0.5 rounded shadow-sm flex items-center gap-1">
                            <Check className="w-2.5 h-2.5" />
                            Customizable
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Card Description Content */}
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div className="space-y-2">
                        <p className="text-[10px] text-[#C5A059] font-bold uppercase tracking-wider font-mono">
                          {prod.category.replace("-", " ")}
                        </p>
                        <h4 className="font-display font-bold text-base text-neutral-900 leading-snug group-hover:text-[#C5A059] transition-colors">
                          {prod.name}
                        </h4>
                        <p className="text-neutral-500 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                          {prod.description}
                        </p>
                      </div>

                      {/* View Details Action Link */}
                      <div className="mt-5 pt-4 border-t border-neutral-50 flex items-center justify-between">
                        <span className="text-[11px] text-neutral-400 font-sans">
                          Min order: {prod.minimumOrder} units
                        </span>
                        <button
                          onClick={() => handleOpenDetails(prod)}
                          className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-neutral-50 hover:bg-brand-navy-950 hover:text-white text-xs font-semibold text-neutral-700 transition-all duration-200"
                        >
                          <Eye className="w-3.5 h-3.5 mr-1.5" />
                          View Specs
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 4. MODAL DRAWER FOR VIEW DETAILS */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseDetails}
              className="absolute inset-0 bg-neutral-900/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-neutral-100 overflow-hidden z-10 max-h-[90vh] flex flex-col"
            >
              {/* Close Button */}
              <button 
                onClick={handleCloseDetails}
                className="absolute right-4 top-4 p-1.5 rounded-full bg-white/85 text-neutral-500 hover:text-neutral-900 border border-neutral-100 shadow-sm z-20"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Scrollable Container */}
              <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
                  {/* Photo Frame */}
                  <div className="aspect-square rounded-2xl overflow-hidden bg-neutral-50 border border-neutral-100 shadow-sm">
                    <img 
                      src={selectedProduct.image} 
                      alt={selectedProduct.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* High Level Details */}
                  <div className="space-y-4">
                    <span className="text-[10px] bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/25 px-2.5 py-0.5 rounded-full font-mono uppercase font-bold tracking-widest">
                      {selectedProduct.category.replace("-", " ")}
                    </span>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-neutral-900 leading-tight">
                      {selectedProduct.name}
                    </h3>
                    <p className="text-neutral-500 text-sm leading-relaxed">
                      {selectedProduct.description}
                    </p>
                    <div className="pt-3 border-t border-neutral-100 flex justify-between text-xs font-semibold">
                      <span className="text-neutral-500">Minimum Order (MOQ)</span>
                      <span className="text-brand-navy-950 font-bold">{selectedProduct.minimumOrder} units</span>
                    </div>
                  </div>
                </div>

                {/* Extended Details */}
                <div className="space-y-4 pt-4 border-t border-neutral-100">
                  {/* Features List */}
                  {selectedProduct.features && (
                    <div>
                      <h4 className="font-display font-bold text-xs text-neutral-900 uppercase tracking-widest mb-2.5 flex items-center">
                        <CornerDownRight className="w-3.5 h-3.5 text-[#C5A059] mr-1.5" />
                        Premium Product Features
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {selectedProduct.features.map((feat, index) => (
                          <li key={index} className="flex items-start space-x-1.5 text-neutral-600">
                            <Check className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Material Specification */}
                  {selectedProduct.materials && (
                    <div className="pt-2">
                      <h4 className="font-display font-bold text-xs text-neutral-900 uppercase tracking-widest mb-2">
                        Materials & Sustainability
                      </h4>
                      <p className="text-xs text-neutral-500 leading-relaxed bg-neutral-50 p-3 rounded-xl border border-neutral-100">
                        {selectedProduct.materials}
                      </p>
                    </div>
                  )}

                  {/* Customization Details */}
                  <div className="flex items-center space-x-3 bg-slate-50 border border-[#C5A059]/20 p-4 rounded-xl">
                    <ShieldCheck className="w-5 h-5 text-[#C5A059] shrink-0" />
                    <div>
                      <h4 className="font-display font-bold text-xs text-slate-800 uppercase tracking-wide">
                        Custom Corporate Mockups Available
                      </h4>
                      <p className="text-[11px] text-neutral-500 leading-relaxed mt-0.5">
                        Submit your high-resolution brand assets (.AI, .PDF, or vector EPS) during quote processing to receive high-fidelity visual renders.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="pt-6 border-t border-neutral-100 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => handleInquireFromProduct(selectedProduct)}
                    className="flex-1 inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-brand-navy-950 text-white hover:bg-neutral-900 font-semibold text-xs uppercase tracking-widest border border-neutral-800 transition-colors"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2 text-[#C5A059]" />
                    Add to Quote Form
                  </button>
                  <button
                    onClick={handleCloseDetails}
                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-xs uppercase tracking-widest transition-colors"
                  >
                    Back to Catalog
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
