import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Skills.module.css';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const sectionRef = useRef(null);
  const numberRef = useRef(null);
  const [displayNumber, setDisplayNumber] = useState('01');

  useEffect(() => {
    const section = sectionRef.current;
    const number = numberRef.current;

    // Animate section number count
    gsap.to(
      {},
      {
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          end: 'top 30%',
          toggleActions: 'play none none reverse',
        },
        duration: 0.8,
        onUpdate: function () {
          const progress = this.progress();
          const currentNum = Math.floor(1 + progress * 1);
          setDisplayNumber(currentNum.toString().padStart(2, '0'));
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  // Marquee data
  const techRow1 = [
    'JAVA', 'SPRING BOOT', 'SPRING SECURITY', 'JPA', 'HIBERNATE',
    'MYSQL', 'JWT', 'REST API', 'MAVEN', 'GIT'
  ];

  const techRow2 = [
    'POSTMAN', 'H2 DATABASE', 'BCRYPT', 'RBAC', 'MICROSERVICES',
    'DOCKER', 'LINUX', 'GITHUB', 'JUNIT', 'MOCKITO'
  ];

  // Table data
  const stackTable = [
    { label: 'BACKEND', value: 'Java · Spring Boot · Spring Security · JPA' },
    { label: 'DATABASE', value: 'MySQL · H2' },
    { label: 'AUTH', value: 'JWT · BCrypt · RBAC' },
    { label: 'TOOLING', value: 'Postman · Git · GitHub · Maven' },
  ];

  // Animation variants for table rows
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const rowVariants = {
    hidden: { 
      clipPath: 'inset(0 0 100% 0)',
      opacity: 0,
    },
    visible: {
      clipPath: 'inset(0 0 0% 0)',
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.645, 0.045, 0.355, 1],
      },
    },
  };

  return (
    <section id="skills" className={styles.skills} ref={sectionRef}>
      <div className={styles.container}>
        {/* Section Number */}
        <div className={styles.sectionNumber} ref={numberRef}>
          {displayNumber}
        </div>

        {/* Section Header */}
        <div className={styles.header}>
          <h2 className={styles.sectionLabel}>02 / STACK</h2>
        </div>

        {/* Marquee Section */}
        <div className={styles.marqueeSection}>
          {/* Row 1 - Scrolls Left */}
          <div className={styles.marqueeRow}>
            <div className={`${styles.marqueeContent} ${styles.scrollLeft}`}>
              {[...techRow1, ...techRow1, ...techRow1].map((tech, index) => (
                <span key={index} className={styles.marqueeItem}>
                  {tech}
                  <span className={styles.separator}>×</span>
                </span>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className={styles.marqueeDivider}></div>

          {/* Row 2 - Scrolls Right */}
          <div className={styles.marqueeRow}>
            <div className={`${styles.marqueeContent} ${styles.scrollRight}`}>
              {[...techRow2, ...techRow2, ...techRow2].map((tech, index) => (
                <span key={index} className={styles.marqueeItem}>
                  {tech}
                  <span className={styles.separator}>×</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stack Table */}
        <motion.div 
          className={styles.stackTable}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {stackTable.map((row, index) => (
            <motion.div 
              key={index} 
              className={styles.tableRow}
              variants={rowVariants}
            >
              <div className={styles.tableLabel}>{row.label}</div>
              <div className={styles.tableValue}>{row.value}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
