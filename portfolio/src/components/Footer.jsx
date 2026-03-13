import { m as motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  const socialLinks = [
    { icon: <FaGithub />,   href: "https://github.com/777rt", label: "Github" },
    { icon: <FaLinkedin />, href: "https://www.linkedin.com/in/renato-silvacruz/", label: "LinkedIn" },
  ];

  return (
    <footer className="py-12 border-t border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-2xl font-bold text-gray-900 dark:text-white mb-6 md:mb-0"
        >
          RENATO<span className="text-blue-600">.</span>
        </motion.div>

        <div className="text-gray-400 dark:text-slate-500 text-sm mb-6 md:mb-0 font-medium tracking-wide">
          © {new Date().getFullYear()} Renato Antonio. {t.footer.rights}
        </div>

        <div className="flex space-x-6">
          {socialLinks.map((link, idx) => (
            <motion.a key={idx} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}
              whileHover={{ y: -5, color: '#3B82F6' }}
              className="text-gray-400 dark:text-slate-400 text-xl transition-colors hover:text-blue-600 dark:hover:text-blue-400">
              {link.icon}
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
