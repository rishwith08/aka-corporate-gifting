import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { projectService } from "../services/projectService";
import { Project } from "../types";
import { HelpCircle, Calendar, Package, ArrowRight, Eye, Image as ImageIcon, X, ChevronLeft, ChevronRight, Bookmark } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function OurWork() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeGalleryProject, setActiveGalleryProject] = useState<Project | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  useEffect(() => {
    const fetchProjects = async () => {
      setIsLoading(true);
      try {
        const data = await projectService.getProjects();
        setProjects(data);
      } catch (err) {
        console.error("Error loading projects:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProjects();
  }, []);

  // Multi-image mock portfolio for the selected project's gallery
  const getProjectGalleryImages = (proj: Project) => {
    // Return structured realistic variants of mock project photos
    return [
      proj.image,
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800&auto=format&fit=crop"
    ];
  };

  const handleOpenGallery = (proj: Project) => {
    setActiveGalleryProject(proj);
    setGalleryIndex(0);
  };

  const handleCloseGallery = () => {
    setActiveGalleryProject(null);
  };

  const handlePrevImage = () => {
    if (!activeGalleryProject) return;
    const images = getProjectGalleryImages(activeGalleryProject);
    setGalleryIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    if (!activeGalleryProject) return;
    const images = getProjectGalleryImages(activeGalleryProject);
    setGalleryIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-[#fafafa] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="border-b border-neutral-100 pb-10 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-50 border border-slate-100 rounded-full mb-3 w-fit">
            <span className="w-2 h-2 bg-[#C5A059] rounded-full"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 font-display">Our Portfolio</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-neutral-900 tracking-tight mt-1">
            Corporate Case Studies & Project Deliveries
          </h1>
          <p className="text-neutral-500 text-sm sm:text-base mt-2.5 max-w-3xl leading-relaxed">
            See how corporate leaders partner with AKA to reinforce brand loyalty, drive employee recognition events, and deliver bespoke welcome sets directly to global teams.
          </p>
        </div>

        {/* Loading Skeletons */}
        {isLoading ? (
          <div className="space-y-16">
            {[1, 2].map((skel) => (
              <div key={skel} className="bg-white rounded-3xl border border-neutral-100 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 animate-pulse">
                <div className="lg:col-span-5 bg-neutral-200 h-64 sm:h-80 rounded-2xl w-full" />
                <div className="lg:col-span-7 space-y-4 flex flex-col justify-between">
                  <div>
                    <div className="h-4 bg-neutral-200 rounded w-1/4" />
                    <div className="h-8 bg-neutral-200 rounded w-3/4 mt-4" />
                    <div className="h-4 bg-neutral-200 rounded w-5/6 mt-2" />
                    <div className="h-4 bg-neutral-200 rounded w-2/3 mt-2" />
                  </div>
                  <div className="flex gap-4">
                    <div className="h-10 bg-neutral-200 rounded-xl w-32" />
                    <div className="h-10 bg-neutral-200 rounded-xl w-32" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-neutral-100 shadow-sm">
            <HelpCircle className="w-12 h-12 text-neutral-300 mx-auto mb-4" />
            <h3 className="font-display font-bold text-lg text-neutral-900">No case studies found</h3>
            <p className="text-neutral-500 text-sm mt-1">
              We are currently finalizing project data sheets for digital showcase.
            </p>
          </div>
        ) : (
          /* Case Studies Alternating Layout */
          <div className="space-y-16">
            {projects.map((proj, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={proj.id}
                  id={`project-case-${proj.id}`}
                  className="bg-white rounded-3xl border border-neutral-100 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    
                    {/* Project Photo Panel */}
                    <div className={`lg:col-span-5 relative h-64 sm:h-80 lg:h-auto overflow-hidden bg-neutral-100 ${isEven ? "lg:order-first" : "lg:order-last"}`}>
                      <img 
                        src={proj.image} 
                        alt={proj.title} 
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-102"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-transparent" />
                      <span className="absolute bottom-5 left-5 bg-white/90 backdrop-blur-md text-brand-navy-950 font-display font-bold text-xs px-3.5 py-1.5 rounded-full border border-neutral-200/50 flex items-center shadow-md">
                        <Bookmark className="w-3.5 h-3.5 text-[#C5A059] mr-1.5 shrink-0" />
                        {proj.industry}
                      </span>
                    </div>

                    {/* Project Descriptions */}
                    <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-400">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
                            {proj.completionDate}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Package className="w-3.5 h-3.5 text-[#C5A059]" />
                            {proj.quantity.toLocaleString()} Custom items
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-2xl text-neutral-900 tracking-tight">
                          {proj.title}
                        </h3>
                        <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
                          {proj.description}
                        </p>

                        {/* Supplied Items Pills */}
                        <div className="pt-4 border-t border-neutral-100">
                          <h4 className="text-xs font-bold font-display uppercase tracking-widest text-brand-navy-950 mb-2.5">
                            Products Sourced & Customized
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {proj.productsSupplied.map((prodName, i) => (
                              <span 
                                key={i}
                                className="bg-neutral-50 border border-neutral-200/50 text-neutral-600 px-3 py-1 rounded-lg text-xs font-medium"
                              >
                                {prodName}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* CTA Buttons */}
                      <div className="pt-4 flex flex-wrap items-center gap-4">
                        <button
                          onClick={() => handleOpenGallery(proj)}
                          className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold uppercase tracking-widest transition-colors shadow-sm"
                        >
                          <ImageIcon className="w-4 h-4 mr-2 text-[#C5A059]" />
                          View Gallery
                        </button>
                        <Link
                          to={`/contact?type=quote&projectRef=${encodeURIComponent(proj.title)}`}
                          className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white hover:bg-neutral-50 text-neutral-700 text-xs font-semibold uppercase tracking-widest border border-neutral-200 transition-all group"
                        >
                          Inquire for Similar Kit
                          <ArrowRight className="ml-1.5 w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[#C5A059]" />
                        </Link>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 5. GORGEOUS GALLERIES LIGHTBOX */}
      <AnimatePresence>
        {activeGalleryProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/95 backdrop-blur-md p-4">
            
            {/* Close Overlay Trigger */}
            <button 
              onClick={handleCloseGallery}
              className="absolute right-6 top-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 z-30 transition-colors"
              aria-label="Close Gallery"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Slider Framework */}
            <div className="relative w-full max-w-4xl aspect-[4/3] sm:aspect-[16/10] max-h-[80vh] flex flex-col items-center justify-center">
              
              {/* Left Arrow */}
              <button
                onClick={handlePrevImage}
                className="absolute left-4 p-3 rounded-full bg-black/60 hover:bg-black/80 text-white border border-neutral-800 z-20 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Right Arrow */}
              <button
                onClick={handleNextImage}
                className="absolute right-4 p-3 rounded-full bg-black/60 hover:bg-black/80 text-white border border-neutral-800 z-20 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Active Slide */}
              <div className="w-full h-full rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 flex items-center justify-center relative">
                <motion.img
                  key={galleryIndex}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  src={getProjectGalleryImages(activeGalleryProject)[galleryIndex]}
                  alt={`Gallery Frame ${galleryIndex + 1}`}
                  className="max-w-full max-h-full object-contain"
                />
              </div>

              {/* Slide Details Banner */}
              <div className="text-center mt-5 text-white space-y-1">
                <h4 className="font-display font-bold text-sm tracking-wide">
                  {activeGalleryProject.title} — Frame {galleryIndex + 1} of 3
                </h4>
                <p className="text-neutral-400 text-xs font-mono">
                  Bulk run of {activeGalleryProject.quantity.toLocaleString()} custom sets completed for {activeGalleryProject.industry}.
                </p>
              </div>

            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
