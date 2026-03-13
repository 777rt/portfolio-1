import { useState, useEffect } from 'react';
import { m as motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { HiSun, HiMoon } from 'react-icons/hi';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, t, toggle: toggleLang } = useLanguage();
  const { isDark, toggle: toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {};
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home,     href: '#home'     },
    { name: t.nav.about,    href: '#about'    },
    { name: t.nav.skills,   href: '#skills'   },
    { name: t.nav.projects, href: '#projects' },
    { name: t.nav.contact,  href: '#contact'  },
  ];

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="pointer-events-auto"
      >
        <div className="bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-gray-200 dark:border-slate-700 rounded-full px-2 py-2 flex items-center shadow-lg shadow-gray-200/50 dark:shadow-slate-900/50 gap-1 transition-colors duration-300">

          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-lg font-bold text-gray-900 dark:text-white px-4 cursor-pointer shrink-0"
          >
            Renato<span className="text-blue-600">.dev</span>
          </motion.div>

          {/* Desktop links */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                whileHover={{ scale: 1.05, backgroundColor: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.05)' }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 rounded-full text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white transition-colors text-sm font-medium"
              >
                {link.name}
              </motion.a>
            ))}
          </div>

          <div className="flex items-center gap-2 ml-1">
            {/* ── Theme Toggle: sun / moon ── */}
            <button
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-9 h-9 rounded-full flex items-center justify-center border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-800 shadow-sm transition-colors duration-200 overflow-hidden"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {isDark ? (
                  <motion.span
                    key="sun"
                    initial={{ y: 16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -16, opacity: 0 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className="flex items-center justify-center text-amber-400 text-lg"
                  >
                    <HiSun />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ y: 16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -16, opacity: 0 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className="flex items-center justify-center text-slate-500 text-lg"
                  >
                    <HiMoon />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* ── Language Sliding Switch ── */}
            <button
              onClick={toggleLang}
              aria-label={lang === 'en' ? 'Switch to Spanish' : 'Cambiar a inglés'}
              title={lang === 'en' ? 'Switch to Spanish' : 'Cambiar a inglés'}
              className="relative flex items-center w-[72px] h-8 rounded-full border border-gray-200 dark:border-slate-600 bg-gray-100 dark:bg-slate-800 shrink-0 shadow-inner overflow-hidden"
              style={{ padding: 3 }}
            >
              {/* Background flags — always visible */}
              <img src="https://flagcdn.com/w40/us.png" alt="EN" width="40" height="30"
                className="absolute left-1 w-6 h-4 rounded object-cover opacity-50 pointer-events-none" />
              <img src="https://flagcdn.com/w40/es.png" alt="ES" width="40" height="30"
                className="absolute right-1 w-6 h-4 rounded object-cover opacity-50 pointer-events-none" />

              {/* Sliding thumb */}
              <motion.div
                className="relative z-10 w-8 h-[26px] rounded-full bg-white dark:bg-slate-600 shadow-md flex items-center justify-center"
                animate={{ x: lang === 'en' ? 0 : 34 }}
                transition={{ type: 'spring', stiffness: 380, damping: 30, mass: 0.8 }}
              >
                <img
                  src={lang === 'en' ? 'https://flagcdn.com/w40/us.png' : 'https://flagcdn.com/w40/es.png'}
                  alt={lang === 'en' ? 'EN' : 'ES'}
                  width="40" height="30"
                  className="w-5 h-3.5 rounded object-cover pointer-events-none"
                />
              </motion.div>
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              title={isOpen ? 'Close menu' : 'Open menu'}
              className="text-gray-700 dark:text-slate-300 text-xl p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors flex items-center justify-center"
            >
              {isOpen ? <HiX /> : <HiMenuAlt3 />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 10, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="md:hidden absolute top-full left-0 right-0 mt-2 bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="flex flex-col p-4 space-y-2">
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href} onClick={() => setIsOpen(false)}
                    className="px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-all font-medium">
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
};

export default Navbar;
