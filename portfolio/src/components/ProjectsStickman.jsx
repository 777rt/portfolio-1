import { m as motion, useAnimation, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

const S = 'var(--stickman-stroke)';
const H = 'var(--stickman-hat)';

const SP = {
  snappy: { type: 'spring', stiffness: 480, damping: 26, mass: 0.7  },
  arm:    { type: 'spring', stiffness: 300, damping: 18, mass: 0.9  },
  loose:  { type: 'spring', stiffness: 190, damping: 13, mass: 1.1  },
  heavy:  { type: 'spring', stiffness: 110, damping: 20, mass: 1.5  },
  wobbly: { type: 'spring', stiffness: 220, damping:  9, mass: 0.85 },
  settle: { type: 'spring', stiffness: 140, damping: 22, mass: 1.2  },
  sign:   { type: 'spring', stiffness: 160, damping: 11, mass: 1.3  },
};

const jitter = (base, range) => base + (Math.random() - 0.5) * range;

const ProjectsStickman = () => {
  const { t }    = useLanguage();
  const ref      = useRef(null);
  
  const isInView = useInView(ref, { once: true, margin: '-20%' });
  const isVisible = useInView(ref); // continuous tracking
  const isVisibleRef = useRef(isVisible);
  
  useEffect(() => {
    isVisibleRef.current = isVisible;
  }, [isVisible]);
  
  const startedRef = useRef(false);

  // Animation controllers
  const body      = useAnimation();
  const head      = useAnimation();
  const arm       = useAnimation(); // right arm (action)
  const leftArm   = useAnimation();
  const leftLeg   = useAnimation();
  const rightLeg  = useAnimation();
  const hey       = useAnimation();
  const sign      = useAnimation();
  const signTxt   = useAnimation();
  const arrow     = useAnimation();
  const eyes      = useAnimation();

  useEffect(() => {
    if (!isInView || startedRef.current) return;
    startedRef.current = true;

    const anim = (ctrl, props) => ctrl.start(props);
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    let alive = true;

    const run = async () => {
      const waitIfHidden = async () => {
        while (!isVisibleRef.current && alive) {
          await wait(400); // Sleep and poll visibility
        }
      };

      // 0 — stickman is already drawn. Wait just a moment so user registers it.
      await wait(500);
      if (!alive) return;

      // 1 — ARRIVAL: Little "landing" bounce and look around
      anim(body, { y: [10, -2, 0], scaleY: [0.95, 1.05, 1], transition: { duration: 0.6, ...SP.loose }});
      anim(leftLeg, { rotate: [0, 8, 0], transition: { duration: 0.6, ...SP.loose } });
      anim(rightLeg, { rotate: [0, -8, 0], transition: { duration: 0.6, ...SP.loose } });
      await wait(400);
      if (!alive) return;
      
      // Look left
      anim(eyes, { x: -3, transition: { duration: 0.15 } }); 
      anim(head, { rotate: -6, transition: { duration: 0.2 } });
      await wait(500);
      if (!alive) return;
      
      // Look right
      anim(eyes, { x: 4, transition: { duration: 0.2 } }); 
      anim(head, { rotate: 8, transition: { duration: 0.25 } });
      await wait(600);
      if (!alive) return;

      // 2 — BOREDOM: Scratch back of head, shift weight
      anim(eyes, { x: 0, transition: { duration: 0.1 } });
      anim(head, { rotate: -15, transition: { duration: 0.3 } });
      anim(body, { rotate: -3, x: -2, y: 1, transition: { duration: 0.4 } });
      anim(leftLeg, { rotate: -4, transition: { duration: 0.4 } }); // Shift weight
      anim(rightLeg, { rotate: -4, transition: { duration: 0.4 } });
      await anim(leftArm, { rotate: -130, transition: { duration: 0.35, ...SP.loose } });
      if (!alive) return;

      // Scratching motion loops
      for(let i=0; i<3; i++) {
        anim(head, { rotate: i%2===0 ? -12:-16, transition: { duration: 0.15 } });
        await anim(leftArm, { rotate: [-130, -112, -130], transition: { duration: 0.25, ease: 'easeInOut' } });
        if (!alive) return;
      }

      // Arm comes down, recenter
      anim(leftArm, { rotate: 0, transition: { duration: 0.4, ...SP.heavy } });
      anim(body, { rotate: 0, x: 0, y: 0, transition: { duration: 0.4, ...SP.settle } });
      anim(leftLeg, { rotate: 0, transition: { duration: 0.4 } });
      anim(rightLeg, { rotate: 0, transition: { duration: 0.4 } });
      await wait(200);
      if (!alive) return;

      // 3 — STARTLED: "Oh! You're here!"
      // Double panic blink
      anim(eyes, { scaleY: [1, 0.1, 1, 0.1, 1], transition: { duration: 0.25 } });
      anim(eyes, { y: -2, transition: { duration: 0.1 } }); // eyes widen/go up
      
      // Startled hop
      anim(arm, { rotate: -25, transition: { duration: 0.2 } });
      anim(leftArm, { rotate: 25, transition: { duration: 0.2 } });
      anim(leftLeg, { rotate: -15, transition: { duration: 0.2 } }); // Legs fly out
      anim(rightLeg, { rotate: 15, transition: { duration: 0.2 } });
      await anim(body, { y: -10, scaleY: 1.15, scaleX: 0.85, transition: { duration: 0.15, ease: "easeOut" } });
      if (!alive) return;
      
      // Land and compress
      anim(leftLeg, { rotate: 5, transition: { duration: 0.15 } }); // Knees bend outward
      anim(rightLeg, { rotate: -5, transition: { duration: 0.15 } });
      anim(body, { y: 0, scaleY: 0.85, scaleX: 1.15, transition: { duration: 0.15, ease: "easeIn" } });
      anim(head, { rotate: 0, transition: { duration: 0.2 } });
      await wait(150);
      if (!alive) return;
      
      // Recover and wobble
      anim(eyes, { y: 0, transition: { duration: 0.2 } });
      anim(leftLeg, { rotate: 0, transition: SP.wobbly });
      anim(rightLeg, { rotate: 0, transition: SP.wobbly });
      anim(body, { scaleY: 1, scaleX: 1, transition: SP.wobbly });
      await wait(200);
      if (!alive) return;
      
      // 4 — ENTHUSIASTIC WAVE
      anim(leftArm, { rotate: 0, transition: SP.loose });
      await anim(arm, { rotate: -70, scale: 1.1, transition: { duration: 0.25, ease: 'easeOut' } });
      if (!alive) return;

      for (let w = 0; w < 4; w++) {
        anim(head, { rotate: w % 2 === 0 ? 5 : -5, transition: { duration: 0.2 } });
        anim(body, { y: w % 2 === 0 ? -3 : 0, rotate: w % 2 === 0 ? 1 : -1, transition: { duration: 0.2 } });
        await anim(arm, { rotate: [-70, -20, -70], transition: { duration: 0.3, ease: 'easeInOut' } });
        if (!alive) return;
      }
      
      // Settle down after wave
      anim(arm, { rotate: 0, scale: 1, transition: { duration: 0.4, ...SP.heavy } });
      anim(body, { x: 0, y: 0, rotate: 0, transition: SP.settle });
      anim(head, { rotate: 0, transition: SP.settle });
      await wait(350);
      if (!alive) return;

      // 3 — HEY! excited outburst with hop
      anim(body, { y: -7, transition: { duration: 0.15, ease: [0.33, 0, 0.66, 0] } });
      await wait(80);
      if (!alive) return;
      
      anim(body, { y: 0, transition: { ...SP.wobbly, mass: 1.0 } });
      await anim(hey, { opacity: 1, scale: 1, y: 0, transition: { ...SP.wobbly, stiffness: 340, damping: 9 } });
      if (!alive) return;
      
      anim(body,    { x: -4, rotate: -2, transition: SP.snappy });
      anim(leftArm, { rotate: -16,        transition: SP.snappy });
      anim(arm,     { rotate: 18,         transition: SP.snappy });
      anim(leftLeg, { rotate: 3,          transition: SP.snappy });
      
      await wait(750);
      if (!alive) return;
      
      anim(body,    { x: 0, rotate: 0, transition: SP.heavy });
      anim(leftArm, { rotate: 0,        transition: SP.heavy });
      anim(arm,     { rotate: 0,         transition: SP.heavy });
      anim(leftLeg, { rotate: 0,         transition: SP.settle });
      anim(hey,     { opacity: 0, scale: 0.65, y: -8, transition: { duration: 0.22, ease: [0.6, 0, 1, 0.5] } });
      
      await wait(340);
      if (!alive) return;

      // 4A — reach behind back for sign
      // Fluid anticipation: dip down slightly before reaching
      anim(body, { y: 2, scaleY: 0.95, transition: { duration: 0.15 } });
      await wait(80);
      if (!alive) return;

      anim(body, { x: 3, y: -2, rotate: 2, scaleY: 1.05, transition: { duration: 0.25, ease: [0.33, 0, 0.66, 0] } });
      anim(head, { rotate: 18, x: 2, transition: { duration: 0.25 } }); // Look back towards sign
      anim(eyes, { x: 4, transition: { duration: 0.2 } });
      anim(leftArm, { rotate: 10, transition: { duration: 0.2 } }); // Left arm counter-balances
      await wait(120);
      if (!alive) return;
      
      anim(arm, { rotate: -90, transition: { ...SP.arm, damping: 30 } });
      await anim(body, { x: -4, y: 0, rotate: -4, scaleY: 1, transition: SP.arm }); // Lean forward to pull it
      if (!alive) return;
      
      // slight fumble, trying to pull it out
      anim(head, { rotate: 22, transition: { duration: 0.2 } }); // Look harder
      await anim(arm, { rotate: [-90, -82, -90], transition: { duration: 0.38, ease: 'easeInOut' } });
      if (!alive) return;

      // 4B — sign swings out with momentum
      anim(head, { rotate: [-5, 0], x: 0, transition: { duration: 0.3 } }); // Head snaps back to front
      anim(eyes, { x: 0, transition: { duration: 0.3 } });
      anim(leftArm, { rotate: 0, transition: { duration: 0.3 } });

      anim(sign, { opacity: 1, scale: 1, y: 0, x: -15, rotate: -8, transition: { ...SP.wobbly, stiffness: 180 } });
      anim(arm,  { rotate: -5, transition: SP.loose }); // Arm rests more to the right, away from face
      // Powerful lean back to counter the heavy sign
      await anim(body, { x: [-4, 6, -1, 0], rotate: [-4, 3, -1, 0], transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } });
      if (!alive) return;
      
      anim(sign,     { rotate: -8, transition: SP.sign });
      anim(rightLeg, { rotate: -3, transition: SP.settle });
      
      await wait(280);
      if (!alive) return;
      
      await anim(signTxt, { opacity: 1, transition: { duration: 0.38, ease: 'easeOut' } });
      if (!alive) return;

      // 4C — proud hop + sign bobs (exaggerated squash and stretch)
      anim(leftLeg, { rotate: [0, -8, 0], transition: { duration: 0.45 } }); // Jump with legs
      anim(rightLeg, { rotate: [0, 8, 0], transition: { duration: 0.45 } });
      anim(body, { 
        y: [0, -12, 0], 
        scaleY: [1, 1.12, 0.92, 1],
        scaleX: [1, 0.9, 1.08, 1],
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } 
      });
      anim(head, { rotate: [0, 5, 0],  transition: { duration: 0.45 } });
      anim(sign, { rotate: [-8, -12, -7], transition: { duration: 0.55 } });
      
      await wait(550);
      if (!alive) return;

      // 5A — anticipation before pointing (tiny upswing)
      anim(arm,  { rotate: -38, transition: { duration: 0.20, ease: [0.33, 0, 0.66, 0] } });
      anim(head, { rotate: -4,  transition: { duration: 0.20 } });
      
      await wait(200);
      if (!alive) return;

      // 5B — arm sweeps down to point, and he LOOKS DOWN where he is pointing
      anim(head, { rotate: 20, transition: { duration: 0.25, ease: 'easeOut' } }); 
      anim(eyes, { y: 2, transition: { duration: 0.2 } }); // Eyes trace down
      await anim(arm, { rotate: 78, transition: { ...SP.loose, stiffness: 140, damping: 10 } });
      if (!alive) return;
      
      // Settle down into point with weight shift, overlapping action on body parts
      anim(body,     { x: 5, y: 1.5, rotate: 2.5, transition: SP.heavy });
      anim(leftArm,  { rotate: 12,        transition: SP.heavy });
      anim(leftLeg,  { rotate: 1.5,       transition: SP.settle });
      anim(rightLeg, { rotate: 3,         transition: SP.settle });
      anim(head,     { rotate: 15,        transition: SP.snappy }); // Settle look down
      
      await wait(320);
      if (!alive) return;

      // arrow bounces in
      await anim(arrow, { opacity: 1, y: 0, transition: { ...SP.wobbly, stiffness: 380, damping: 16 } });
      if (!alive) return;

      // ── IDLE: independent loops for each body part ─────────────────────
      const armBase  = 78;
      const headBase = 5;
      const signBase = -8;
      const bodyBaseX = 5;
      const bodyBaseR = 2.5;
      const lArmBase = 12;

      const breathBody = async () => {
        while (alive) {
          await waitIfHidden();
          if (!alive) return;
          await anim(body, { 
            y: [0, jitter(-2.5, 1), 0, jitter(-1.2, 0.7), 0], 
            scaleY: [1, 1.015, 1, 1.01, 1],
            scaleX: [1, 0.99, 1, 0.995, 1],
            x: bodyBaseX, 
            transition: { duration: jitter(3.4, 0.8), ease: 'easeInOut' } 
          });
          await wait(jitter(400, 250));
        }
      };
      const lookAround = async () => {
        await wait(jitter(600, 300));
        while (alive) {
          await waitIfHidden();
          if (!alive) return;
          for (const r of [jitter(8,3), jitter(-5,3), headBase, headBase]) {
            if (!alive) return;
            await anim(head, { rotate: r, transition: { duration: jitter(0.8, 0.3), ease: 'easeInOut' } });
            await wait(jitter(700, 400));
          }
          await wait(jitter(2000, 800));
        }
      };
      const holdArm = async () => {
        await wait(jitter(200, 150));
        while (alive) {
          await waitIfHidden();
          if (!alive) return;
          await anim(arm, { rotate: [armBase, jitter(armBase+4,2), jitter(armBase-3,2), armBase], transition: { duration: jitter(2.5, 0.6), ease: 'easeInOut' } });
          await wait(jitter(600, 400));
        }
      };
      const swaySign = async () => {
        await wait(jitter(800, 400));
        while (alive) {
          await waitIfHidden();
          if (!alive) return;
          await anim(sign, { rotate: [signBase, jitter(signBase-2.5,1.5), jitter(signBase+2,1), signBase], transition: { duration: jitter(3.0, 0.7), ease: 'easeInOut' } });
          await wait(jitter(500, 350));
        }
      };
      const shiftWeight = async () => {
        await wait(jitter(3000, 1200));
        while (alive) {
          await waitIfHidden();
          if (!alive) return;
          anim(leftLeg,  { rotate: -4, transition: { duration: jitter(0.7, 0.2), ease: [0.33, 0, 0.66, 0] } });
          anim(rightLeg, { rotate: -2, transition: { duration: jitter(0.7, 0.2), ease: [0.33, 0, 0.66, 0] } });
          await anim(body, { x: jitter(3, 1.5), rotate: jitter(1.5, 0.7), transition: { duration: jitter(0.8, 0.2), ease: [0.33, 0, 0.66, 0] } });
          if (!alive) return;
          await wait(jitter(1200, 500));
          if (!alive) return;
          anim(leftLeg,  { rotate: 0,          transition: { duration: jitter(0.6, 0.2), ease: [0.33, 0, 0.66, 0] } });
          anim(rightLeg, { rotate: 2,          transition: { duration: jitter(0.6, 0.2), ease: [0.33, 0, 0.66, 0] } });
          await anim(body, { x: bodyBaseX, rotate: bodyBaseR, transition: { duration: jitter(0.7, 0.2), ease: [0.33, 0, 0.66, 0] } });
          if (!alive) return;
          await wait(jitter(4000, 1500));
        }
      };
      const driftLeftArm = async () => {
        await wait(jitter(1000, 500));
        while (alive) {
          await waitIfHidden();
          if (!alive) return;
          await anim(leftArm, { rotate: [lArmBase, jitter(lArmBase+5,3), lArmBase], transition: { duration: jitter(3.8, 0.8), ease: 'easeInOut' } });
          await wait(jitter(800, 400));
        }
      };
      
      const blinkEyes = async () => {
        await wait(2000);
        while (alive) {
          await waitIfHidden();
          if (!alive) return;
          // Quick blink down to a tiny line and back
          await anim(eyes, { scaleY: 0.1, transition: { duration: 0.05 } });
          await anim(eyes, { scaleY: 1, transition: { duration: 0.05 } });
          
          // Occasional double blink
          if (Math.random() > 0.7) {
            await wait(120);
            await anim(eyes, { scaleY: 0.1, transition: { duration: 0.05 } });
            await anim(eyes, { scaleY: 1, transition: { duration: 0.05 } });
          }
          await wait(jitter(4500, 2500));
        }
      };

      breathBody();
      lookAround();
      holdArm();
      swaySign();
      shiftWeight();
      driftLeftArm();
      blinkEyes();
    };

    run();
    return () => { alive = false; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView]);

  const heyLabel  = t.projects?.stickman_hey  ?? '¡Hey!';
  const signLabel = t.projects?.stickman_sign ?? 'CHECK MY\nPROJECT';

  return (
    <div
      ref={ref}
      className="relative flex justify-center items-end mb-8 md:mb-14 h-56 md:h-64 select-none pointer-events-none scale-90 sm:scale-100 origin-bottom"
      style={{ overflow: 'visible' }}
    >
      {/* Body wrapper */}
      <motion.div
        className="relative w-36 h-52"
        style={{ overflow: 'visible' }}
        animate={body}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Speech bubble */}
        <motion.div
          initial={{ opacity: 0, scale: 0.35, y: 14 }}
          animate={hey}
          className="absolute -top-12 -left-16 z-20 bg-white dark:bg-slate-700 border-2 border-gray-800 dark:border-slate-400 rounded-2xl px-3 py-1.5 shadow-md"
          style={{ fontFamily: "'Caveat','Kalam','Segoe Print',cursive", fontSize: '1.15rem', color: 'var(--stickman-stroke)', whiteSpace: 'nowrap', overflow: 'visible' }}
        >
          {heyLabel}
          <span className="absolute bottom-[-9px] right-6 w-0 h-0"
            style={{ borderLeft:'6px solid transparent', borderRight:'6px solid transparent', borderTop:'9px solid var(--stickman-stroke)' }} />
          <span className="absolute bottom-[-6px] right-[23px] w-0 h-0"
            style={{ borderLeft:'5px solid transparent', borderRight:'5px solid transparent', borderTop:'8px solid white' }} />
        </motion.div>

        {/* Sign */}
        <motion.div
          initial={{ opacity: 0, scale: 0.25, y: 40, x: 20, rotate: 25 }}
          animate={sign}
          className="absolute -top-10 z-10 w-[9.5rem]"
          style={{ transformOrigin: 'bottom right', right: '65%', overflow: 'visible' }}
        >
          <div
            className="relative border-[2.5px] border-gray-800 dark:border-slate-400 rounded-lg px-3 py-3 shadow-xl bg-amber-50 dark:bg-slate-800"
            style={{ fontFamily: "'Caveat','Kalam','Segoe Print',cursive" }}
          >
            {/* Stick positioned completely to the right side of the sign */}
            <div className="absolute left-[82%] -translate-x-1/2 top-full w-[3.5px] h-10 bg-gray-700 dark:bg-slate-400"
              style={{ borderRadius: '0 0 3px 3px' }} />
            <motion.p
              initial={{ opacity: 0 }}
              animate={signTxt}
              className="text-center text-gray-900 dark:text-white font-bold leading-snug whitespace-pre-line"
              style={{ fontSize: '0.80rem', letterSpacing: '0.025em' }}
            >
              {signLabel}
            </motion.p>
          </div>
        </motion.div>

        {/* SVG Stickman - DRAWING ANIMATION REMOVED */}
        <motion.svg
          viewBox="0 0 100 200"
          className="w-full h-full"
          style={{ overflow: 'visible' }}
        >
          {/* HEAD + cap + glasses */}
          <motion.g style={{ originX: 0.5, originY: 0.13 }} animate={head} initial={{ rotate: 0 }}>
            <rect x="0" y="0" width="100" height="200" fill="transparent" pointerEvents="none" />
            <circle cx="50" cy="26" r="16" fill="none" stroke={S} strokeWidth="3" strokeLinecap="round" />
            <path d="M37,13 A14,14 0 0,1 63,13 Z" fill="none" stroke={H} strokeWidth="3" strokeLinejoin="round" />
            <path d="M37,13 L22,16" fill="none" stroke={H} strokeWidth="3" strokeLinecap="round" />
            {/* Blinking eyes wrapper */}
            <motion.g animate={eyes} style={{ originX: 0.5, originY: 0.14 }}>
              <rect x="0" y="0" width="100" height="200" fill="transparent" pointerEvents="none" />
              <circle cx="43" cy="28" r="4.5" fill="none" stroke={S} strokeWidth="2" />
              <circle cx="57" cy="28" r="4.5" fill="none" stroke={S} strokeWidth="2" />
              <path d="M47.5,28 L52.5,28" fill="none" stroke={S} strokeWidth="2" />
            </motion.g>
          </motion.g>

          {/* SPINE */}
          <path d="M50,42 Q53,80 48,112" fill="none" stroke={S} strokeWidth="3" strokeLinecap="round" />

          {/* LEFT ARM */}
          <motion.g style={{ originX: 0.5, originY: 0.3 }} animate={leftArm} initial={{ rotate: 0 }}>
            <rect x="0" y="0" width="100" height="200" fill="transparent" pointerEvents="none" />
            <path d="M50,60 Q32,72 22,90" fill="none" stroke={S} strokeWidth="3" strokeLinecap="round" />
          </motion.g>

          {/* RIGHT ARM — knocking / holding sign / pointing */}
          <motion.g style={{ originX: 0.5, originY: 0.3 }} animate={arm} initial={{ rotate: 0 }}>
            <rect x="0" y="0" width="100" height="200" fill="transparent" pointerEvents="none" />
            <path d="M50,60 Q68,52 78,36" fill="none" stroke={S} strokeWidth="3" strokeLinecap="round" />
          </motion.g>

          {/* LEFT LEG */}
          <motion.g style={{ originX: 0.48, originY: 0.56 }} animate={leftLeg} initial={{ rotate: 0 }}>
            <rect x="0" y="0" width="100" height="200" fill="transparent" pointerEvents="none" />
            <path d="M48,112 Q30,136 22,160" fill="none" stroke={S} strokeWidth="3" strokeLinecap="round" />
          </motion.g>

          {/* RIGHT LEG */}
          <motion.g style={{ originX: 0.48, originY: 0.56 }} animate={rightLeg} initial={{ rotate: 0 }}>
            <rect x="0" y="0" width="100" height="200" fill="transparent" pointerEvents="none" />
            <path d="M48,112 Q65,136 76,156" fill="none" stroke={S} strokeWidth="3" strokeLinecap="round" />
          </motion.g>
        </motion.svg>
      </motion.div>

      {/* Down arrow */}
      <motion.div
        className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-9 h-12 flex justify-center items-center"
        initial={{ opacity: 0, y: -12 }}
        animate={arrow}
      >
        <svg
          style={{ overflow: 'visible' }}
          viewBox="0 0 30 46"
          className="w-full h-full"
        >
          <path
            d="M15,2 L15,30 M7,23 L15,36 L23,23"
            fill="none" stroke={S} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </div>
  );
};

export default ProjectsStickman;
