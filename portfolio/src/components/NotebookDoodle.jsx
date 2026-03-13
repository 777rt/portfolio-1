import { m as motion, useAnimation, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

const S = 'var(--stickman-stroke)';   // shorthand
const H = 'var(--stickman-hat)';       // hat / accent

const NotebookDoodle = () => {
  const { t } = useLanguage();
  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (i) => {
      const delay = 1.5 + i * 0.4;
      return {
        pathLength: 1,
        opacity: 1,
        transition: {
          pathLength: { delay, type: "spring", duration: 1.5, bounce: 0 },
          opacity: { delay, duration: 0.01 }
        }
      };
    }
  };

  const ref = useRef(null);
  const isVisible = useInView(ref); 
  const isVisibleRef = useRef(isVisible);
  
  useEffect(() => {
    isVisibleRef.current = isVisible;
  }, [isVisible]);

  const armControls = useAnimation();
  const stickmanControls = useAnimation();
  const pencilControls = useAnimation();
  const underlineControls = useAnimation();

  useEffect(() => {
    let isMounted = true;
    
    const sequence = async () => {
      const waitIfHidden = async () => {
        while (!isVisibleRef.current && isMounted) {
          await new Promise(r => setTimeout(r, 400));
        }
      };

      await new Promise(resolve => setTimeout(resolve, 7500));
      if (!isMounted) return;
      await waitIfHidden();
      
      await armControls.start({ 
        rotate: [0, 25, -5, 20, 0], 
        transition: { duration: 1.5, ease: "easeInOut" } 
      });
      if (!isMounted) return;

      await new Promise(resolve => setTimeout(resolve, 500));
      if (!isMounted) return;
      await waitIfHidden();

      stickmanControls.start({ 
        x: "18%", y: "22%", scale: 0.9,
        transition: { duration: 1, ease: "easeInOut" } 
      });
      pencilControls.start({ opacity: 1, transition: { duration: 0.3 } });
      
      await armControls.start({ rotate: 120, transition: { duration: 1, ease: "easeInOut" } });
      if (!isMounted) return;

      underlineControls.start({
        pathLength: 1, opacity: 1,
        transition: { duration: 1.2, ease: "easeInOut" }
      });

      await armControls.start({ 
        rotate: [120, 115, 110, 105], 
        transition: { duration: 1.2, ease: "easeInOut" } 
      });
      if (!isMounted) return;

      pencilControls.start({ opacity: 0, transition: { duration: 0.3 } });
      
      stickmanControls.start({ 
        x: "0%", y: "0%", scale: 1,
        transition: { duration: 1, ease: "easeInOut" } 
      });
      await armControls.start({ rotate: 0, transition: { duration: 1, ease: "easeInOut" } });
      if (!isMounted) return;

      // Make the final animation loop aware of visibility
      const waveLoop = async () => {
        while (isMounted) {
            await waitIfHidden();
            if (!isMounted) return;
            await armControls.start({ 
                rotate: [0, 30, -5, 25, 0], 
                transition: { duration: 1.5, ease: "easeInOut" } 
            });
            await new Promise(resolve => setTimeout(resolve, 3000));
        }
      };
      
      waveLoop();
    };

    sequence();
    return () => { isMounted = false; };
  }, [armControls, stickmanControls, pencilControls, underlineControls]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.2 }}
      className="relative w-full max-w-sm mx-auto aspect-3/4 rounded-r-3xl rounded-l-md shadow-2xl border-l-12 border-gray-200 dark:border-slate-700 overflow-hidden -rotate-2 transition-colors duration-300"
      style={{ backgroundColor: 'var(--notebook-bg)' }}
    >
      {/* Notebook Lines */}
      <div className="absolute inset-0 flex flex-col pt-16">
        {[...Array(12)].map((_, i) => (
          <motion.div 
            key={i}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.5 + (i * 0.05), ease: "easeOut" }}
            className="w-full h-8 origin-left"
            style={{ borderBottom: '1px solid var(--notebook-line)' }}
          />
        ))}
      </div>

      {/* Red Margin Line */}
      <motion.div 
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
        className="absolute left-10 top-0 bottom-0 w-px origin-top"
        style={{ backgroundColor: 'var(--notebook-margin)' }}
      />

      {/* Notebook Binding Holes */}
      <div className="absolute left-[-6px] top-0 bottom-0 py-16 flex flex-col justify-between">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="w-3 h-3 rounded-full shadow-inner"
            style={{ backgroundColor: 'var(--notebook-hole)' }} />
        ))}
      </div>

      {/* SVG Container for Doodle */}
      <motion.svg 
        className="absolute inset-0 w-full h-full" 
        viewBox="0 0 300 400" 
        preserveAspectRatio="xMidYMid meet"
        initial={{ x: "0%", y: "0%" }}
        animate={stickmanControls}
      >
        {/* Head */}
        <motion.circle cx="150" cy="120" r="25" fill="none"
          stroke={S} strokeWidth="3.5" strokeLinecap="round"
          custom={1} variants={draw} initial="hidden" animate="visible"
          style={{ filter: 'drop-shadow(1px 1px 1px rgba(0,0,0,0.1))' }}
        />

        {/* Cap Dome */}
        <motion.path d="M130,105 A22,22 0 0,1 170,105 Z"
          fill="none" stroke={H} strokeWidth="3.5" strokeLinejoin="round"
          custom={2} variants={draw} initial="hidden" animate="visible"
        />
        {/* Cap Visor */}
        <motion.path d="M130,105 L110,108"
          fill="none" stroke={H} strokeWidth="3.5" strokeLinecap="round"
          custom={3} variants={draw} initial="hidden" animate="visible"
        />

        {/* Glasses Left */}
        <motion.circle cx="140" cy="122" r="6" fill="none"
          stroke={S} strokeWidth="2.5"
          custom={4} variants={draw} initial="hidden" animate="visible"
        />
        {/* Glasses Right */}
        <motion.circle cx="160" cy="122" r="6" fill="none"
          stroke={S} strokeWidth="2.5"
          custom={5} variants={draw} initial="hidden" animate="visible"
        />
        {/* Glasses Bridge */}
        <motion.path d="M146,122 L154,122" fill="none"
          stroke={S} strokeWidth="2.5"
          custom={6} variants={draw} initial="hidden" animate="visible"
        />
        
        {/* Body */}
        <motion.path d="M150,145 Q155,190 148,230" fill="none"
          stroke={S} strokeWidth="3.5" strokeLinecap="round"
          custom={7} variants={draw} initial="hidden" animate="visible"
        />

        {/* Left Arm */}
        <motion.path d="M150,170 Q120,180 110,210" fill="none"
          stroke={S} strokeWidth="3.5" strokeLinecap="round"
          custom={8} variants={draw} initial="hidden" animate="visible"
        />
        
        {/* Waving / Drawing Arm */}
        <motion.g animate={armControls} initial={{ rotate: 0 }}>
          <circle cx="150" cy="170" r="150" fill="transparent" stroke="none" />
          <motion.path d="M150,170 Q180,150 190,120" fill="none"
            stroke={S} strokeWidth="3.5" strokeLinecap="round"
            custom={9} variants={draw} initial="hidden" animate="visible"
          />
          {/* Pencil */}
          <motion.g animate={pencilControls} initial={{ opacity: 0 }}>
            <path d="M190,120 L195,110 L200,112 L192,122 Z" fill="#FBBF24" stroke={S} strokeLinejoin="round" strokeWidth="1.5" />
            <path d="M195,110 L197,105 L200,112 Z" fill={S} strokeLinejoin="round" />
          </motion.g>
        </motion.g>

        {/* Left Leg */}
        <motion.path d="M148,230 Q130,270 115,300" fill="none"
          stroke={S} strokeWidth="3.5" strokeLinecap="round"
          custom={10} variants={draw} initial="hidden" animate="visible"
        />
        {/* Right Leg */}
        <motion.path d="M148,230 Q170,270 185,295" fill="none"
          stroke={S} strokeWidth="3.5" strokeLinecap="round"
          custom={11} variants={draw} initial="hidden" animate="visible"
        />
      </motion.svg>

      {/* Handwritten Text */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
        animate={{ opacity: 1, scale: 1, rotate: -5 }}
        transition={{ duration: 0.6, delay: 7.5, type: 'spring' }}
        className="absolute bottom-20 right-8 font-semibold text-blue-600 dark:text-blue-400 text-lg md:text-xl flex gap-1.5 items-center whitespace-nowrap"
        style={{ 
          fontFamily: "'Caveat', 'Kalam', 'Segoe Print', 'Comic Sans MS', cursive",
          textShadow: '1px 1px 0px rgba(0,0,0,0.05)'
        }}
      >
        <span>{t.hero.notebook_greeting}</span>
        <span className="relative">
          {t.hero.name} 👋
          <svg className="absolute left-0 -bottom-1 w-full h-3 overflow-visible" viewBox="0 0 100 20" preserveAspectRatio="none">
            <motion.path
              d="M0,10 Q30,15 50,10 T100,8"
              fill="none" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={underlineControls}
            />
          </svg>
        </span>
      </motion.div>
    </motion.div>
  );
};

export default NotebookDoodle;
