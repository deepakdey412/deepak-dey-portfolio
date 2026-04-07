import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Contact.module.css';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);
  const numberRef = useRef(null);
  const [displayNumber, setDisplayNumber] = useState('06');

  const contactLinks = [
    {
      label: 'EMAIL',
      value: 'deepak@email.com',
      href: 'mailto:deepak@email.com',
    },
    {
      label: 'LINKEDIN',
      value: 'linkedin.com/in/deepak',
      href: 'https://linkedin.com/in/deepak',
    },
    {
      label: 'GITHUB',
      value: 'github.com/deepakdey',
      href: 'https://github.com/deepakdey',
    },
    {
      label: 'INSTAGRAM',
      value: '@deepak.dev',
      href: 'https://instagram.com/deepak.dev',
    },
  ];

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
          const currentNum = Math.floor(6 + progress * 1);
          setDisplayNumber(currentNum.toString().padStart(2, '0'));
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  // Animation variants
  const headlineVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.645, 0.045, 0.355, 1],
      },
    },
  };

  const rowVariants = {
    hidden: {
      clipPath: 'inset(0 100% 0 0)',
      opacity: 0,
    },
    visible: (index) => ({
      clipPath: 'inset(0 0% 0 0)',
      opacity: 1,
      transition: {
        duration: 0.8,
        delay: index * 0.1 + 0.5,
        ease: [0.645, 0.045, 0.355, 1],
      },
    }),
  };

  const headline = "LET'S TALK.";
  const letters = headline.split('');

  return (
    <section id="contact" className={styles.contact} ref={sectionRef}>
      <div className={styles.container}>
        {/* Section Number */}
        <div className={styles.sectionNumber} ref={numberRef}>
          {displayNumber}
        </div>

        {/* Section Header */}
        <div className={styles.header}>
          <h2 className={styles.sectionLabel}>07 / CONTACT</h2>
        </div>

        {/* Main Content */}
        <div className={styles.mainContent}>
          {/* Headline */}
          <motion.h2
            className={styles.headline}
            variants={headlineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {letters.map((letter, index) => (
              <motion.span
                key={index}
                variants={letterVariants}
                style={{ display: 'inline-block' }}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            ))}
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            Available for internships, collaborations, and interesting problems.
          </motion.p>

          {/* Contact Links */}
          <div className={styles.contactList}>
            {contactLinks.map((link, index) => (
              <motion.div
                key={index}
                className={styles.contactRow}
                custom={index}
                variants={rowVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                <div className={styles.contactLabel}>{link.label}</div>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLink}
                  data-magnetic
                >
                  <span className={styles.contactValue}>{link.value}</span>
                  <motion.span
                    className={styles.arrow}
                    whileHover={{ x: 8 }}
                    transition={{ duration: 0.3 }}
                  >
                    →
                  </motion.span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
