import { m as motion, AnimatePresence } from 'framer-motion';
import { HiX, HiExternalLink, HiOutlineCode } from 'react-icons/hi';
import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const ProjectModal = ({ project, onClose }) => {
  const { t } = useLanguage();
  const [zoomedImage, setZoomedImage] = useState(null);

  // Prevent scrolling when modal is open
  useEffect(() => {
    // We already hide body scroll when the main modal is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12 overflow-y-auto w-full h-full">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-gray-900/80 backdrop-blur-sm z-40"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-5xl max-h-[90vh] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl z-50 overflow-hidden flex flex-col"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/10 hover:bg-black/20 dark:bg-white/10 dark:hover:bg-white/20 rounded-full flex items-center justify-center text-gray-800 dark:text-white transition-colors backdrop-blur-md"
          >
            <HiX size={24} />
          </button>

          {/* Scrollable Content */}
          <div className="overflow-y-auto flex-1 p-6 md:p-10 hide-scrollbar">
            
            {/* Header Section */}
            <div className="mb-10 text-center">
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                {t.projects.main_title}
              </h2>
              <p className="text-gray-600 dark:text-slate-400 text-lg max-w-2xl mx-auto mb-6">
                {t.projects.main_desc}
              </p>
              <div className="flex flex-wrap gap-2 justify-center mb-6">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-4 py-1.5 bg-gray-100 dark:bg-slate-800 rounded-full text-sm text-blue-600 dark:text-blue-400 font-medium">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex justify-center gap-4">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full font-semibold hover:opacity-90 transition-opacity shadow-sm hover:shadow-md">
                  <HiOutlineCode size={20} /> {t.projects.repo_btn}
                </a>
              </div>
            </div>

            {/* Main Image */}
            <div 
              className="rounded-2xl overflow-hidden shadow-lg mb-12 border border-gray-100 dark:border-slate-800 cursor-zoom-in relative group"
              onClick={() => setZoomedImage(project.image)}
            >
              <img src={project.image} alt={project.title} loading="lazy" decoding="async" className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                 <span className="opacity-0 group-hover:opacity-100 bg-black/60 text-white px-4 py-2 rounded-full backdrop-blur-md transition-opacity duration-300 pointer-events-none font-medium">{t.projects.zoom_img}</span>
              </div>
            </div>

            {/* Case Study Grid */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 border-b border-gray-200 dark:border-slate-700 pb-4">
                {t.projects.case_study_title}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {project.caseStudy?.map((item, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gray-50 dark:bg-slate-800/50 rounded-2xl p-4 border border-gray-100 dark:border-slate-800"
                  >
                    <div 
                      className="rounded-xl overflow-hidden mb-4 shadow-sm cursor-zoom-in relative group"
                      onClick={() => setZoomedImage(item.image)}
                    >
                      <img src={item.image} alt={t.projects.cs[index]?.title || item.title} loading="lazy" decoding="async" className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center pointer-events-none">
                         <span className="opacity-0 group-hover:opacity-100 bg-black/60 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-md transition-opacity duration-300">{t.projects.zoom}</span>
                      </div>
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{t.projects.cs[index]?.title || item.title}</h4>
                    <p className="text-gray-600 dark:text-slate-400 text-sm leading-relaxed">
                      {t.projects.cs[index]?.desc || item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>

      {/* Lightbox / Zoomed Image Overlay */}
      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedImage(null)}
            className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg cursor-zoom-out"
          >
            <button
              onClick={() => setZoomedImage(null)}
              className="absolute top-6 right-6 z-20 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors backdrop-blur-md"
            >
              <HiX size={28} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={zoomedImage}
              alt="Zoomed project image"
              loading="lazy"
              decoding="async"
              className="max-w-full max-h-[95vh] object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()} // Prevent clicking image from closing
            />
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatePresence>
  );
};

export default ProjectModal;
