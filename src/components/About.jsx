import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './About.module.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);
  const statsRef = useRef([]);
  const numberRef = useRef(null);
  const ruleRef = useRef(null);
  const [displayNumber, setDisplayNumber] = useState('00');

  useEffect(() => {
    const section = sectionRef.current;
    const leftCol = leftColRef.current;
    const rightCol = rightColRef.current;
    const stats = statsRef.current;
    const number = numberRef.current;
    const rule = ruleRef.current;

    // Create timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        end: 'top 30%',
        toggleActions: 'play none none reverse',
      },
    });

    // Animate section number count
    tl.to(
      {},
      {
        duration: 0.8,
        onUpdate: function () {
          const progress = this.progress();
          const currentNum = Math.floor(progress * 1);
          setDisplayNumber(currentNum.toString().padStart(2, '0'));
        },
      },
      0
    );

    // Animate horizontal rule
    tl.fromTo(
      rule,
      { scaleX: 0, transformOrigin: 'left' },
      { scaleX: 1, duration: 1, ease: 'power2.out' },
      0.2
    );

    // Slide in columns
    tl.fromTo(
      leftCol,
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      0.3
    );

    tl.fromTo(
      rightCol,
      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      0.3
    );

    // Stagger stats
    tl.fromTo(
      stats,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.15,
        ease: 'power2.out',
      },
      0.8
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const addToStatsRefs = (el) => {
    if (el && !statsRef.current.includes(el)) {
      statsRef.current.push(el);
    }
  };

  return (
    <section id="about" className={styles.about} ref={sectionRef}>
      <div className={styles.container}>
        {/* Section Number */}
        <div className={styles.sectionNumber} ref={numberRef}>
          {displayNumber}
        </div>

        {/* Section Header */}
        <div className={styles.header}>
          <h2 className={styles.sectionLabel}>ABOUT ME</h2>
          <div className={styles.rule} ref={ruleRef}></div>
        </div>

        {/* Two Column Layout */}
        <div className={styles.content}>
          {/* Left Column - Photo */}
          <div className={styles.leftCol} ref={leftColRef}>
            <div className={styles.photoContainer}>
              <div className={styles.photoPlaceholder}>
                <span className={styles.initials}>DD</span>
              </div>
            </div>
          </div>

          {/* Right Column - Text */}
          <div className={styles.rightCol} ref={rightColRef}>
            <div className={styles.textContent}>
              <p className={styles.paragraph}>
                I'm a Computer Science student who builds backend systems that
                actually work under pressure.
              </p>
              <p className={styles.paragraph}>
                My focus: Spring Boot APIs, secure authentication, and clean
                architecture — not just tutorials.
              </p>
              <p className={styles.paragraph}>
                Currently building real-world projects and sharing the journey
                publicly.
              </p>
            </div>

            {/* Stats */}
            <div className={styles.stats}>
              <div className={styles.stat} ref={addToStatsRefs}>
                3 Projects Built
              </div>
              <div className={styles.stat} ref={addToStatsRefs}>
                1 Year w/ Spring Boot
              </div>
              <div className={styles.stat} ref={addToStatsRefs}>
                Active on GitHub
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
