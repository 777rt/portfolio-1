import { m as motion } from 'framer-motion';
import { HiArrowNarrowRight, HiMail } from 'react-icons/hi';
import { SiTypescript, SiAngular, SiGit, SiMysql, SiPython } from 'react-icons/si';
import { useState, useEffect, lazy, Suspense } from 'react';
import { useLanguage } from '../context/LanguageContext';

const NotebookDoodle = lazy(() => import('./NotebookDoodle'));

const techBadges = [
  { name: 'TypeScript', icon: <SiTypescript />, color: 'text-blue-500' },
  { name: 'Angular',    icon: <SiAngular />,    color: 'text-red-500'  },
  { name: 'Git',        icon: <SiGit />,        color: 'text-orange-500' },
  { name: 'MySQL',      icon: <SiMysql />,      color: 'text-blue-600' },
  { name: 'Python',     icon: <SiPython />,     color: 'text-yellow-500' },
];

const Hero = () => {
  const { t } = useLanguage();
  const [text, setText] = useState(t.hero.roles[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const [isReady, setIsReady] = useState(false);

  const [prevLang, setPrevLang] = useState(t);

  if (t !== prevLang) {
    setPrevLang(t);
    setText(t.hero.roles[0] || '');
    setIsDeleting(false);
    setLoopNum(0);
  }

  // Delay typewriter and non-critical logic to reduce TBT
  useEffect(() => {
    const startDelay = setTimeout(() => setIsReady(true), 1500);
    return () => clearTimeout(startDelay);
  }, []);

  useEffect(() => {
    if (!isReady) return;

    let timer;
    const roles = t.hero.roles;
    const i = loopNum % roles.length;
    const fullText = roles[i];

    const handleType = () => {
      if (isDeleting) {
        setText(prev => prev.substring(0, prev.length - 1));
        setTypingSpeed(50);
      } else {
        setText(prev => fullText.substring(0, prev.length + 1));
        setTypingSpeed(100);
      }

      if (!isDeleting && text === fullText) {
        setTypingSpeed(2500); // Wait more on full text
        setIsDeleting(true);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        setTypingSpeed(500);
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, t, typingSpeed, isReady]);

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-28 pb-12 bg-white dark:bg-slate-900 transition-colors duration-300 contain-layout">
      {/* Optimized background: no transform animations on load */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/50 dark:bg-blue-900/10 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gray-50/50 dark:bg-slate-800/30 rounded-full blur-[100px] -z-10 -translate-x-1/4 translate-y-1/4"></div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col space-y-5 md:space-y-8 animate-in fade-in slide-in-from-left-4 duration-700 ease-out">
          <div className="space-y-4">
            {/* Extremely stable container for H1 to avoid CLS and language jumps */}
            <div className="min-h-[140px] sm:min-h-[150px] md:min-h-[140px] lg:min-h-[120px] flex items-start overflow-hidden transition-all duration-300">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-gray-900 dark:text-white leading-tight">
                <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600 relative">
                  {text}
                </span>
                <span className="inline-block w-1.5 md:w-2 h-[0.85em] bg-indigo-600 ml-1 align-middle rounded-sm animate-pulse shrink-0 translate-y-[-0.05em]" />
              </h1>
            </div>
            
            {/* Fixed-height container for description to eliminate CLS and language jumps */}
            <div className="min-h-[110px] sm:min-h-[140px] md:min-h-[140px] lg:min-h-[120px] opacity-0 animate-in fade-in fill-mode-forwards duration-1000 delay-300 transition-all duration-300">
              <p className="text-gray-600 dark:text-slate-400 text-lg md:text-xl max-w-lg leading-relaxed font-medium">
                {t.hero.description}
              </p>
            </div>
          </div>

          {/* Tech badges: staggered only after interaction/delay */}
          <div className="flex flex-wrap gap-2 opacity-0 animate-in fade-in fill-mode-forwards duration-700 delay-500">
            {techBadges.map((tech) => (
              <div
                key={tech.name}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-full text-sm font-medium text-gray-700 dark:text-slate-300 transition-all hover:scale-105 shadow-sm"
              >
                <span className={tech.color} aria-hidden="true">{tech.icon}</span>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 md:gap-4 pt-4 opacity-0 animate-in fade-in slide-in-from-bottom-2 fill-mode-forwards duration-700 delay-700">
            <a href="#projects"
              className="inline-flex items-center px-5 py-3 md:px-8 md:py-4 bg-blue-600 text-white text-sm md:text-base font-bold rounded-2xl shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition-all hover:scale-[1.03] active:scale-[0.97]">
              {t.hero.cta_projects}<HiArrowNarrowRight className="ml-2" />
            </a>
            <a href="#contact"
              className="inline-flex items-center px-5 py-3 md:px-8 md:py-4 bg-white dark:bg-slate-800 border-2 border-gray-200 dark:border-slate-600 text-gray-800 dark:text-white text-sm md:text-base font-bold rounded-2xl transition-all hover:border-gray-300 dark:hover:border-slate-500 shadow-sm hover:scale-[1.03] active:scale-[0.97]">
              {t.hero.cta_contact}<HiMail className="ml-2 text-blue-600" />
            </a>
          </div>
        </div>

        {/* Right: Notebook doodle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative block mt-16 md:mt-0 max-w-[280px] md:max-w-none mx-auto w-full"
        >
          <div className="relative z-10 perspective-1000">
            <Suspense fallback={<div className="w-full max-w-sm mx-auto aspect-3/4 bg-gray-50 dark:bg-slate-800 rounded-lg animate-pulse"></div>}>
              <NotebookDoodle />
            </Suspense>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-100/20 dark:bg-blue-900/10 rounded-full blur-[100px] -z-10"></div>
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/5 rounded-2xl blur-3xl opacity-50"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
