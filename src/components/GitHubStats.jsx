import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './GitHubStats.module.css';

gsap.registerPlugin(ScrollTrigger);

const GitHubStats = () => {
  const sectionRef = useRef(null);
  const numberRef = useRef(null);
  const [displayNumber, setDisplayNumber] = useState('05');

  const githubUsername = 'deepakdey'; // Replace with actual username

  useEffect(() => {
    const section = sectionRef.current;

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
          const currentNum = Math.floor(5 + progress * 1);
          setDisplayNumber(currentNum.toString().padStart(2, '0'));
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const statVariants = {
    hidden: { 
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.645, 0.045, 0.355, 1],
      },
    },
  };

  return (
    <section id="github" className={styles.github} ref={sectionRef}>
      <div className={styles.container}>
        {/* Section Number */}
        <div className={styles.sectionNumber} ref={numberRef}>
          {displayNumber}
        </div>

        {/* Section Header */}
        <div className={styles.header}>
          <h2 className={styles.sectionLabel}>06 / ACTIVITY</h2>
        </div>

        {/* Stats Grid */}
        <motion.div
          className={styles.statsGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* GitHub Stats Card */}
          <motion.div className={styles.statCell} variants={statVariants}>
            <div className={styles.statLabel}>OVERVIEW</div>
            <img
              src={`https://github-readme-stats.vercel.app/api?username=${githubUsername}&show_icons=true&theme=default&hide_border=true&bg_color=F5F2ED&title_color=0D0D0D&text_color=0D0D0D&icon_color=E63946`}
              alt="GitHub Stats"
              className={styles.statImage}
            />
          </motion.div>

          {/* Top Languages */}
          <motion.div className={styles.statCell} variants={statVariants}>
            <div className={styles.statLabel}>LANGUAGES</div>
            <img
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${githubUsername}&layout=compact&theme=default&hide_border=true&bg_color=F5F2ED&title_color=0D0D0D&text_color=0D0D0D`}
              alt="Top Languages"
              className={styles.statImage}
            />
          </motion.div>

          {/* GitHub Streak */}
          <motion.div className={styles.statCell} variants={statVariants}>
            <div className={styles.statLabel}>STREAK</div>
            <img
              src={`https://github-readme-streak-stats.herokuapp.com/?user=${githubUsername}&theme=default&hide_border=true&background=F5F2ED&ring=E63946&fire=E63946&currStreakLabel=0D0D0D&sideLabels=0D0D0D&currStreakNum=0D0D0D&sideNums=0D0D0D&dates=0D0D0D`}
              alt="GitHub Streak"
              className={styles.statImage}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default GitHubStats;
