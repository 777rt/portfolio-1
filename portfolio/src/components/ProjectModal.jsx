import { createPortal } from 'react-dom';
import { m as motion, AnimatePresence } from 'framer-motion';
import { HiX, HiOutlineCode } from 'react-icons/hi';
import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const ProjectModal = ({ project, onClose }) => {
  const { t } = useLanguage();
  const [zoomedImage, setZoomedImage] = useState(null);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);

  const modalContent = (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-9999 bg-white/98 dark:bg-slate-950/98 backdrop-blur-2xl flex flex-col items-center overflow-hidden transition-colors duration-500"
      >
        {/* Header - Fixed to top with glassmorphism */}
        <header className="w-full h-20 flex items-center justify-between px-6 md:px-12 border-b border-slate-200 dark:border-white/5 bg-white/40 dark:bg-slate-950/40 backdrop-blur-2xl shrink-0 z-50 transition-colors">
          <div className="flex items-center gap-3">
             <div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse shadow-[0_0_10px_rgba(37,99,235,0.5)]" />
             <span className="text-sm font-bold tracking-widest text-slate-400 dark:text-gray-400 uppercase hidden sm:block">Project Detail</span>
          </div>
          
          <h2 className="text-base md:text-lg font-black text-slate-900 dark:text-white/90 truncate max-w-[60%] uppercase tracking-tight italic">
            {t.projects.main_title}
          </h2>

          <button 
            onClick={onClose}
            className="w-12 h-12 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-gray-400 hover:bg-red-500 hover:text-white dark:hover:bg-red-500/20 dark:hover:text-red-500 rounded-2xl flex items-center justify-center transition-all duration-300 border border-slate-200 dark:border-white/5 hover:border-red-500 dark:hover:border-red-500/30 group"
          >
            <HiX size={26} className="group-hover:rotate-90 transition-transform" />
          </button>
        </header>

        {/* Scrollable Content Container */}
        <div className="w-full flex-1 overflow-y-auto overflow-x-hidden pt-8 pb-32 scroll-smooth selection:bg-blue-500/30">
          <div className="container mx-auto px-6 max-w-5xl">
            
            {/* Project Hero / Branding */}
            <div className="text-center mb-16 md:mb-24">
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-blue-600 dark:text-blue-500 font-black uppercase tracking-[0.2em] text-xs mb-6"
              >
                Innovation & Design
              </motion.p>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter text-transparent bg-clip-text bg-linear-to-b from-slate-900 to-slate-500 dark:from-white dark:to-white/60"
              >
                {t.projects.main_title}
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-slate-600 dark:text-gray-400 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed font-medium"
              >
                {t.projects.main_desc}
              </motion.p>

              {/* Tags with premium look */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-3 justify-center mt-12"
              >
                {project.tags.map(tag => (
                  <span key={tag} className="px-6 py-2.5 bg-slate-100 dark:bg-white/5 text-blue-700 dark:text-blue-400 border border-slate-200 dark:border-white/10 rounded-2xl font-bold text-xs uppercase tracking-widest backdrop-blur-md">
                    {tag}
                  </span>
                ))}
              </motion.div>

              {/* Action Button - High Contrast */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-16"
              >
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-4 px-12 py-6 bg-blue-600 text-white rounded-[2rem] font-black text-xl hover:bg-blue-500 hover:scale-105 transition-all shadow-[0_20px_50px_rgba(37,99,235,0.3)] group"
                >
                  <HiOutlineCode size={28} className="group-hover:rotate-12 transition-transform" /> 
                  {t.projects.repo_btn}
                </a>
              </motion.div>
            </div>

            {/* Banner Image - Beveled Look */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-video rounded-[2.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] dark:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-slate-200 dark:border-white/10 group cursor-zoom-in mb-32"
              onClick={() => setZoomedImage(project.image)}
            >
              <img src={project.image} alt="Banner" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-linear-to-t from-white dark:from-slate-950 via-transparent to-transparent opacity-40 group-hover:opacity-0 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-90 group-hover:scale-100">
                <span className="px-8 py-4 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-full font-black shadow-2xl uppercase tracking-tighter border border-slate-100 dark:border-slate-800">{t.projects.zoom_img}</span>
              </div>
            </motion.div>

            {/* Case Study Section - Geometric Layout */}
            <div className="space-y-24">
              <div className="flex items-center gap-6">
                <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter italic text-slate-900 dark:text-white/90">{t.projects.case_study_title}</h3>
                <div className="h-1 flex-1 bg-linear-to-r from-blue-600 to-transparent rounded-full opacity-50" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
                {project.caseStudy?.map((item, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    className="flex flex-col group/card"
                  >
                    <div 
                      className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-white/5 shadow-xl mb-8 cursor-zoom-in group-hover/card:border-blue-500/30 dark:group-hover/card:border-blue-500/30 transition-colors duration-500"
                      onClick={() => setZoomedImage(item.image)}
                    >
                      <img src={item.image} alt="Step" className="w-full h-auto object-contain transition-transform duration-700 group-hover/card:scale-105" />
                      <div className="absolute inset-0 bg-blue-600/0 group-hover/card:bg-blue-600/5 transition-colors duration-500" />
                    </div>
                    
                    <div className="flex items-start gap-4 mb-4">
                       <span className="text-4xl font-black text-slate-200 dark:text-white/10 leading-none transition-colors">0{index + 1}</span>
                       <h4 className="text-2xl md:text-3xl font-black text-blue-600 dark:text-blue-400 italic leading-none pt-1 transition-colors">
                         {t.projects.cs[index]?.title || item.title}
                       </h4>
                    </div>
                    
                    <p className="text-slate-600 dark:text-gray-400 text-lg leading-relaxed pl-12 border-l-2 border-slate-200 dark:border-white/5 group-hover/card:border-blue-500/50 transition-colors duration-500">
                      {t.projects.cs[index]?.desc || item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </motion.div>

      {/* Independent Image Lightbox - Pure Minimalist */}
      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-10000 bg-white/98 dark:bg-slate-950/98 flex items-center justify-center p-4 sm:p-12 cursor-zoom-out transition-colors duration-500"
            onClick={() => setZoomedImage(null)}
          >
            <button className="absolute top-8 right-8 w-14 h-14 bg-white/10 dark:bg-white/10 hover:bg-red-500 text-white dark:text-white rounded-full flex items-center justify-center transition-all shadow-2xl">
              <HiX size={32} />
            </button>
            <motion.img 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={zoomedImage}
              className="max-w-full max-h-full rounded-2xl shadow-[0_0_100px_rgba(0,0,0,0.2)] dark:shadow-[0_0_100px_rgba(0,0,0,0.8)] object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );

  const portalRoot = document.getElementById('portal-root');
  return portalRoot ? createPortal(modalContent, portalRoot) : null;
};

export default ProjectModal;

