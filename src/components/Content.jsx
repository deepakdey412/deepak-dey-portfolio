import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Content.module.css';

gsap.registerPlugin(ScrollTrigger);

const Content = () => {
  const sectionRef = useRef(null);
  const numberRef = useRef(null);
  const [displayNumber, setDisplayNumber] = useState('04');

  const posts = [
    {
      id: 1,
      topic: 'How JWT Authentication works in Spring Boot',
      tag: 'SECURITY',
      color: '#E63946',
    },
    {
      id: 2,
      topic: 'Controller → Service → Repository: why this pattern matters',
      tag: 'ARCHITECTURE',
      color: '#457B9D',
    },
    {
      id: 3,
      topic: 'My first real-world API: lessons learned',
      tag: 'EXPERIENCE',
      color: '#F4A261',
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
          const currentNum = Math.floor(4 + progress * 1);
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
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.645, 0.045, 0.355, 1],
      },
    },
  };

  const postVariants = {
    hidden: {
      opacity: 0,
      rotateY: -90,
    },
    visible: (index) => ({
      opacity: 1,
      rotateY: 0,
      transition: {
        duration: 0.8,
        delay: index * 0.2,
        ease: [0.645, 0.045, 0.355, 1],
      },
    }),
  };

  const headline = 'BUILDING IN PUBLIC';
  const words = headline.split(' ');

  return (
    <section id="content" className={styles.content} ref={sectionRef}>
      <div className={styles.container}>
        {/* Section Number */}
        <div className={styles.sectionNumber} ref={numberRef}>
          {displayNumber}
        </div>

        {/* Section Header */}
        <div className={styles.header}>
          <h2 className={styles.sectionLabel}>05 / CONTENT</h2>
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
            {words.map((word, index) => (
              <motion.span key={index} variants={wordVariants}>
                {word}
              </motion.span>
            ))}
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            I document my Spring Boot journey on Instagram — one concept at a time.
          </motion.p>

          {/* Posts Grid */}
          <div className={styles.postsGrid}>
            {posts.map((post, index) => (
              <motion.div
                key={post.id}
                className={`${styles.post} ${styles[`post${post.id}`]}`}
                custom={index}
                variants={postVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                whileHover={{
                  y: -8,
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
                }}
                transition={{ duration: 0.3 }}
                data-magnetic
              >
                <div className={styles.postContent}>
                  <div className={styles.postTag} style={{ backgroundColor: post.color }}>
                    {post.tag}
                  </div>
                  <p className={styles.postTopic}>{post.topic}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Instagram CTA */}
          <motion.div
            className={styles.instagramCta}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className={styles.handle}>@deepak.dev</div>
            <a
              href="https://instagram.com/deepak.dev"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.followLink}
              data-magnetic
            >
              Follow the Journey
              <motion.span
                className={styles.arrow}
                whileHover={{ x: 8 }}
                transition={{ duration: 0.3 }}
              >
                →
              </motion.span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Content;
