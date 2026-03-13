import { m as motion, useInView } from 'framer-motion';
import { useState, useRef } from 'react';
import { 
  SiAngular, SiTailwindcss, SiJavascript, SiNodedotjs, 
  SiTypescript, SiExpress, SiPython, SiMysql
} from 'react-icons/si';
import { useLanguage } from '../context/LanguageContext';

// ──────────────────────────────────────────────────────────────────────────────
// PROPORTIONS (head radius r=20, diameter=40px):
//   Trunk   = ~95px  (2.4× head)
//   Arms    = ~50px  (1.25× head)
//   Legs    = ~75px  (1.9× head, going DOWN off the card corner)
//
// Layout (ViewBox "0 0 220 130"):
//   Head center : (28,  36)   r=20
//   Shoulder    : (47,  44)   connects neck to body
//   Body end    : (140, 52)   trunk = 93px ✓
//   Prop arm    : shoulder → up → under head  (~50px bezier)
//   Top arm     : shoulder → down             (~48px bezier)
//   Legs        : hip(140,52) → down          (~75px each)
//
// Stickman div  : position absolute, top:-56px, right:-10px
//   → hip/legs sit right at top-right corner of the card ✓
// ──────────────────────────────────────────────────────────────────────────────
const LyingStickman = ({ isAwake, wakeText }) => (
  <div
    className="pointer-events-none select-none"
    style={{ width: 220, height: 130, position: 'relative' }}
  >
    {/* ─── Zzz ─────────────────────────────────────────── */}
    {!isAwake && (
      <div style={{ position: 'absolute', top: 2, left: 12 }}>
        {[
          { ch: 'z', fs: 9,  delay: 0   },
          { ch: 'z', fs: 13, delay: 0.8 },
          { ch: 'Z', fs: 17, delay: 1.6 },
        ].map((z, i) => (
          <motion.span
            key={i}
            className="font-bold text-blue-400"
            style={{
              position: 'absolute',
              fontSize: z.fs,
              left: i * 9,
              bottom: 0,
              fontFamily: "'Caveat', cursive",
              lineHeight: 1,
            }}
            animate={{ y: [0, -14, -30], opacity: [0, 1, 0], x: [0, i * 3, i * 7] }}
            transition={{ duration: 2.4, delay: z.delay, repeat: Infinity, ease: 'easeOut' }}
          >
            {z.ch}
          </motion.span>
        ))}
      </div>
    )}

    {/* ─── Wake-up text ─────────────────────────────────── */}
    {isAwake && (
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.8, rotate: -4 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        style={{
          position: 'absolute', top: -28, left: 20,
          fontSize: 15, fontFamily: "'Caveat', 'Kalam', cursive",
          color: '#2563EB', fontWeight: 700, whiteSpace: 'nowrap',
        }}
      >
        {wakeText}
      </motion.div>
    )}

    {/* ─── SVG ──────────────────────────────────────────── */}
    <svg viewBox="0 0 220 130" style={{ width: '100%', height: '100%', overflow: 'visible' }}>

      {/* LEFT ARM — grips the left/front edge of the card going DOWN */}
      {isAwake ? (
        /* Awake: arm loosens, lifts slightly */
        <motion.path
          d="M47,44 Q40,30 36,18"
          fill="none" stroke="var(--stickman-stroke)" strokeWidth="3" strokeLinecap="round"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      ) : (
        /* Sleeping: grips down over the left edge */
        <path d="M47,44 Q44,62 46,82"
          fill="none" stroke="var(--stickman-stroke)" strokeWidth="3" strokeLinecap="round" />
      )}

      {/* BODY — trunk + corner drape */}
      <path d="M47,44 Q95,46 145,50 Q162,54 165,72"
        fill="none" stroke="var(--stickman-stroke)" strokeWidth="3" strokeLinecap="round" />

      {/* LEGS — hang from the corner drape point (165,72) going DOWN */}
      {/* Front leg */}
      <path d="M165,72 Q161,102 158,130"
        fill="none" stroke="var(--stickman-stroke)" strokeWidth="3" strokeLinecap="round" />
      <path d="M165,72 Q173,102 178,128"
        fill="none" stroke="var(--stickman-stroke)" strokeWidth="3" strokeLinecap="round" />

      {/* HEAD GROUP — lifts 9px when awake */}
      <motion.g
        animate={{ y: isAwake ? -9 : 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {/* Head circle — white fill covers body line behind it */}
        <circle cx="28" cy="36" r="20" style={{ fill: 'var(--notebook-bg)', stroke: 'var(--stickman-stroke)' }} strokeWidth="3" />

        {/* Cap dome (arc above head from our perspective) */}
        <path d="M12,24 A16,16 0 0,1 44,24 Z"
          style={{ fill: 'var(--notebook-bg)', stroke: 'var(--stickman-hat)' }} strokeWidth="2.5" strokeLinejoin="round" />
        {/* Cap visor — backwards, extends LEFT */}
        <path d="M12,24 L2,27"
          fill="none" stroke="var(--stickman-hat)" strokeWidth="2.5" strokeLinecap="round" />

        {/* Glasses */}
        <circle cx="22" cy="37" r="5" style={{ fill: 'var(--notebook-bg)', stroke: 'var(--stickman-stroke)' }} strokeWidth="2" />
        <circle cx="34" cy="37" r="5" style={{ fill: 'var(--notebook-bg)', stroke: 'var(--stickman-stroke)' }} strokeWidth="2" />
        <path d="M27,37 L29,37" stroke="var(--stickman-stroke)" strokeWidth="2" strokeLinecap="round" />

        {/* Eyes */}
        {isAwake ? (
          <>
            <circle cx="22" cy="37" r="2" fill="var(--stickman-stroke)" />
            <circle cx="34" cy="37" r="2" fill="var(--stickman-stroke)" />
          </>
        ) : (
          <>
            {/* Closed eyes — relaxed upward arcs */}
            <path d="M18.5,37 Q22,33.5 25.5,37" stroke="var(--stickman-stroke)" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            <path d="M30.5,37 Q34,33.5 37.5,37" stroke="var(--stickman-stroke)" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          </>
        )}
      </motion.g>
    </svg>
  </div>
);

// ─── Main Skills section ────────────────────────────────────────────────────

const Skills = () => {
  const { t } = useLanguage();
  const [isBackendHovered, setIsBackendHovered] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const frontendSkills = [
    { name: 'Angular',      icon: <SiAngular      className="text-red-600"    /> },
    { name: 'TypeScript',   icon: <SiTypescript   className="text-blue-600"   /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss  className="text-sky-500"    /> },
    { name: 'JavaScript',   icon: <SiJavascript   className="text-yellow-500" /> },
  ];
  const backendSkills = [
    { name: 'Node.js',    icon: <SiNodedotjs className="text-green-600"  /> },
    { name: 'Express.js', icon: <SiExpress   className="text-gray-600 dark:text-slate-400"  /> },
    { name: 'Python',     icon: <SiPython    className="text-blue-500"   /> },
    { name: 'MySQL',      icon: <SiMysql     className="text-orange-500" /> },
  ];

  return (
    <section id="skills" className="py-24 bg-white dark:bg-slate-900 overflow-visible transition-colors duration-300" ref={sectionRef}>
      <div className="container mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {t.skills.title}<span className="text-blue-600">.</span>
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">

          {/* Frontend card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="p-8 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-5 text-center">{t.skills.frontend}</h3>
            <div className="grid grid-cols-2 gap-3">
              {frontendSkills.map((s) => (
                <motion.div key={s.name} whileHover={{ scale: 1.04 }}
                  className="flex items-center gap-3 p-3 bg-white dark:bg-slate-700 rounded-xl border border-gray-100 dark:border-slate-600 shadow-sm hover:border-blue-300 transition-colors cursor-default">
                  <span className="text-2xl shrink-0">{s.icon}</span>
                  <span className="text-gray-700 dark:text-slate-300 font-medium text-sm">{s.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Backend card — stickman lies on its top-right corner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="relative overflow-visible"
            onMouseEnter={() => setIsBackendHovered(true)}
            onMouseLeave={() => setIsBackendHovered(false)}
          >
            {/* Stickman: pinned to the top-right corner by its hip, so scaling doesn't break alignment */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="absolute z-10 pointer-events-none scale-[0.6] sm:scale-75 md:scale-100"
              style={{ top: -44, right: -60, transformOrigin: '165px 50px' }}
            >
              <LyingStickman isAwake={isBackendHovered} wakeText={t.skills.wake_text} />
            </motion.div>

            <div className="p-8 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl shadow-sm hover:shadow-md transition-shadow h-full">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-5 text-center">{t.skills.backend}</h3>
              <div className="grid grid-cols-2 gap-3">
                {backendSkills.map((s) => (
                  <motion.div key={s.name} whileHover={{ scale: 1.04 }}
                    className="flex items-center gap-3 p-3 bg-white dark:bg-slate-700 rounded-xl border border-gray-100 dark:border-slate-600 shadow-sm hover:border-blue-300 transition-colors cursor-default">
                    <span className="text-2xl shrink-0">{s.icon}</span>
                    <span className="text-gray-700 dark:text-slate-300 font-medium text-sm">{s.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
