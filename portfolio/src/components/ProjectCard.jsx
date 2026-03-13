import { motion } from 'framer-motion';
import { HiExternalLink, HiOutlineCode } from 'react-icons/hi';

const ProjectCard = ({ project }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-gray-200/50 dark:hover:shadow-slate-900/50 transition-all duration-300"
    >
      <div className="aspect-video overflow-hidden relative">
        <img src={project.image} alt={project.title} loading="lazy" decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gray-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4 backdrop-blur-[2px]">
          <a href={project.github}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-900 text-xl hover:bg-blue-600 hover:text-white transition-all transform scale-90 group-hover:scale-100 duration-300">
            <HiOutlineCode />
          </a>
          <a href={project.link}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-900 text-xl hover:bg-blue-600 hover:text-white transition-all transform scale-90 group-hover:scale-100 duration-300 delay-75">
            <HiExternalLink />
          </a>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-600 dark:text-slate-400 text-sm mb-5 leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag}
              className="px-4 py-1.5 bg-gray-50 dark:bg-slate-700 border border-gray-100 dark:border-slate-600 rounded-full text-[11px] text-blue-700 dark:text-blue-400 font-bold uppercase tracking-wider">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
