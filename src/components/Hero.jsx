import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import styles from './Hero.module.css';

const Hero = () => {
  const outlineTextRef = useRef(null);

  useEffect(() => {
    // GSAP animation for outlined text stroke draw
    if (outlineTextRef.current) {
      gsap.fromTo(
        outlineTextRef.current,
        {
          '--stroke-progress': 0,
        },
        {
          '--stroke-progress': 1,
          duration: 2,
          delay: 0.8,
          ease: 'power2.inOut',
        }
      );
    }
  }, []);

  // Framer Motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const lineVariants = {
    hidden: { 
      y: 100, 
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.645, 0.045, 0.355, 1],
      },
    },
  };

  const fadeInVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        delay: 0.8,
      },
    },
  };

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.4,
      },
    },
  };

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.container}>
        {/* Top Bar */}
        <motion.div 
          className={styles.topBar}
          variants={navVariants}
          initial="hidden"
          animate="visible"
        >
          <div className={styles.label}>PORTFOLIO — 2025</div>
          <nav className={styles.nav}>
            <a href="#about" data-magnetic>About</a>
            <span className={styles.divider}>/</span>
            <a href="#work" data-magnetic>Work</a>
            <span className={styles.divider}>/</span>
            <a href="#journey" data-magnetic>Journey</a>
            <span className={styles.divider}>/</span>
            <a href="#contact" data-magnetic>Contact</a>
          </nav>
        </motion.div>

        {/* Main Headline */}
        <motion.div 
          className={styles.headline}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className={styles.lineWrapper}>
            <motion.h1 
              className={`${styles.line} ${styles.lineFilled}`}
              variants={lineVariants}
            >
              DEEPAK
            </motion.h1>
          </div>

          <div className={styles.lineWrapper}>
            <motion.h1 
              ref={outlineTextRef}
              className={`${styles.line} ${styles.lineOutlined}`}
              variants={lineVariants}
            >
              JAVA BACKEND
            </motion.h1>
          </div>

          <div className={styles.lineWrapper}>
            <motion.h1 
              className={`${styles.line} ${styles.lineFilled}`}
              variants={lineVariants}
            >
              DEVELOPER<span className={styles.period}>.</span>
            </motion.h1>
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p 
          className={styles.tagline}
          variants={fadeInVariants}
          initial="hidden"
          animate="visible"
        >
          Building scalable systems. One API at a time.
        </motion.p>

        {/* Bottom Bar */}
        <motion.div 
          className={styles.bottomBar}
          variants={fadeInVariants}
          initial="hidden"
          animate="visible"
        >
          <div className={styles.location}>
            📍 Pune, India  ·  Open to Internships
          </div>

          <div className={styles.ctaRow}>
            <a href="#work" className={styles.cta} data-magnetic>
              View Projects <span className={styles.arrow}>→</span>
            </a>
            <a 
              href="/resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.cta}
              data-magnetic
            >
              Resume <span className={styles.arrow}>↗</span>
            </a>
            <a 
              href="https://github.com/deepakdey" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.cta}
              data-magnetic
            >
              GitHub <span className={styles.arrow}>↗</span>
            </a>
          </div>
        </motion.div>

        {/* Vertical Scroll Indicator */}
        <motion.div 
          className={styles.scrollIndicator}
          variants={fadeInVariants}
          initial="hidden"
          animate="visible"
        >
          <span>SCROLL DOWN</span>
          <span className={styles.scrollArrow}>↓</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
