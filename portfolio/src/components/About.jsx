import { m as motion, useAnimation, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';
import profileImg from '../assets/images/perfil-photo-resized.webp';
import { useLanguage } from '../context/LanguageContext';

const About = () => {
  const { t } = useLanguage();
  const containerRef = useRef(null);
  
  // Track initial entry for entrance animations
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  // Track continuous visibility for pausing CPU intensive loops
  const isVisible = useInView(containerRef); 
  const isVisibleRef = useRef(isVisible);
  
  useEffect(() => {
    isVisibleRef.current = isVisible;
  }, [isVisible]);
  
  const bodyBobControls = useAnimation();     // Gentle body excitement bob

  useEffect(() => {
    let isMounted = true;
    
    const jumpSequence = async () => {
      // Don't start the loop until the component is first seen
      if (!isInView) return;
      
      while (isMounted) {
        // Wait if off-screen to save CPU
        while (!isVisibleRef.current && isMounted) {
          await new Promise(r => setTimeout(r, 500));
        }
        if (!isMounted) break;

        // Wait 4 seconds between jumps
        await new Promise(r => setTimeout(r, 4000));
        if (!isMounted || !isVisibleRef.current) continue;

        // Perform the jump animation
        await bodyBobControls.start({
          y: [0, -20, 0, -10, 0],
          transition: { duration: 0.6, times: [0, 0.3, 0.6, 0.8, 1], ease: "easeInOut" }
        });
      }
    };

    jumpSequence();
    return () => { isMounted = false; };
  }, [isInView, bodyBobControls]);

  return (
    <section id="about" className="py-24 relative bg-gray-50 dark:bg-slate-800/50 overflow-visible transition-colors duration-300">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {t.about.title}<span className="text-blue-600">.</span>
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center" ref={containerRef}>
          {/* Left Column: Photo + Stickman side by side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative justify-self-center md:justify-self-start mb-44 md:mb-0"
          >
            {/* The Photo — taped to the wall */}
            <div className="relative aspect-square w-full max-w-xs rounded-3xl overflow-visible border-4 border-white dark:border-slate-700 shadow-2xl bg-white dark:bg-slate-800 z-10 -rotate-2">
              {/* Tape strip */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-7 bg-yellow-200/70 shadow-sm rotate-1 z-30 backdrop-blur-sm rounded-sm"></div>
              <img
                src={profileImg}
                alt="Profile"
                loading="lazy"
                decoding="async"
                width="416"
                height="416"
                className="w-full h-full object-cover rounded-[1.25rem]"
              />
            </div>

            {/* Stickman — made much smaller on mobile and placed on the right, keeping original desktop layout */}
            <motion.div 
              className="absolute -bottom-44 right-12 w-20 h-28 drop-shadow-lg md:bottom-0 md:-right-48 md:w-44 md:h-56 z-40"
              animate={bodyBobControls}
            >
              {/* Handwritten annotation — sits above the stickman */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
                whileInView={{ opacity: 1, scale: 1, rotate: [-6, -2, -6] }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute -top-14 left-1/2 -translate-x-1/2 whitespace-nowrap text-blue-600 font-bold text-xl"
                style={{ fontFamily: "'Caveat', 'Kalam', 'Segoe Print', cursive" }}
              >
                {t.about.stickman_text}
              </motion.div>

              <svg 
                viewBox="0 0 100 160" 
                className="w-full h-full overflow-visible"
              >
                {/* Head */}
                <circle cx="50" cy="28" r="16" fill="none" stroke="var(--stickman-stroke)" strokeWidth="3" strokeLinecap="round" />
                
                {/* Cap dome */}
                <path d="M37,15 A14,14 0 0,1 63,15 Z" fill="none" stroke="var(--stickman-hat)" strokeWidth="3" strokeLinejoin="round" />
                {/* Cap visor (backwards) */}
                <path d="M37,15 L22,18" fill="none" stroke="var(--stickman-hat)" strokeWidth="3" strokeLinecap="round" />

                {/* Glasses */}
                <circle cx="43" cy="30" r="4.5" fill="none" stroke="var(--stickman-stroke)" strokeWidth="2" />
                <circle cx="57" cy="30" r="4.5" fill="none" stroke="var(--stickman-stroke)" strokeWidth="2" />
                <path d="M47.5,30 L52.5,30" fill="none" stroke="var(--stickman-stroke)" strokeWidth="2" />

                {/* Body */}
                <path d="M50,44 Q53,78 48,108" fill="none" stroke="var(--stickman-stroke)" strokeWidth="3" strokeLinecap="round" />

                {/* Left Arm — Pointing at the photo */}
                <path 
                  d="M50,60 Q35,38 20,18"
                  fill="none" stroke="var(--stickman-stroke)" strokeWidth="3" strokeLinecap="round"
                />

                {/* Right Arm (resting) */}
                <path d="M50,60 Q70,80 68,100" fill="none" stroke="var(--stickman-stroke)" strokeWidth="3" strokeLinecap="round" />

                {/* Left Leg */}
                <path d="M48,108 Q30,132 22,155" fill="none" stroke="var(--stickman-stroke)" strokeWidth="3" strokeLinecap="round" />
                {/* Right Leg */}
                <path d="M48,108 Q65,132 75,152" fill="none" stroke="var(--stickman-stroke)" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </motion.div>

          </motion.div>

          {/* Right Column: Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-gray-600 dark:text-slate-400 text-lg leading-relaxed font-medium">
              {t.about.p1}
            </p>
            <p className="text-gray-600 dark:text-slate-400 text-lg leading-relaxed">
              {t.about.p2}
            </p>
            <p className="text-gray-600 dark:text-slate-400 text-lg leading-relaxed">
              {t.about.p3}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
