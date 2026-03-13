import { useState, lazy, Suspense } from 'react';
import { m as motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';
import { HiArrowRight } from 'react-icons/hi';

// Lazy load components that are not critical for the first paint of the section
const ProjectsStickman = lazy(() => import('./ProjectsStickman'));
const ProjectModal = lazy(() => import('./ProjectModal'));

const Projects = () => {
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState(null);

  // Since there is only 1 project, we grab the first one
  const project = projects[0];

  return (
    <section className="py-24 bg-gray-50 dark:bg-slate-800/50 transition-colors duration-300 overflow-visible relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {t.projects.title}<span className="text-blue-600">.</span>
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </motion.div>

        {/* Stickman animation — appears below the title, points to projects */}
        <Suspense fallback={<div className="h-40" />}>
          <ProjectsStickman />
        </Suspense>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative group cursor-pointer"
          onClick={() => setSelectedProject(project)}
        >
          {/* Main Hero Project Card */}
          <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-4xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-gray-400/50 dark:hover:shadow-black/50 transition-all duration-500 transform hover:-translate-y-2">
            <div className="aspect-4/5 sm:aspect-video lg:aspect-21/9 overflow-hidden relative">
              <img src={project.image} alt={project.title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-linear-to-t from-gray-900/90 via-gray-900/60 to-transparent sm:opacity-90" />
              
              {/* Overlay Content */}
              <div className="absolute bottom-0 left-0 w-full p-6 sm:p-8 md:p-12 text-left flex flex-col justify-end">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 md:px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-white uppercase tracking-wider border border-white/30 truncate">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-2 md:mb-4 group-hover:text-gray-200 transition-colors duration-300">
                  {t.projects.main_title}
                </h3>
                <p className="text-gray-200 text-base md:text-lg max-w-2xl mb-6">
                  {t.projects.main_desc}
                </p>
                
                <button className="flex items-center gap-2 text-white font-semibold group-hover:text-gray-900 transition-colors duration-300 w-max bg-white/15 group-hover:bg-white px-4 py-2.5 md:px-6 md:py-3 rounded-full backdrop-blur-md border border-white/20 group-hover:border-white shadow-lg text-sm md:text-base">
                  {t.projects.view_case_study} <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <Suspense fallback={null}>
            <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
          </Suspense>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;

