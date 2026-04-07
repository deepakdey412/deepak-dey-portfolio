import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Work.module.css';

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
  const sectionRef = useRef(null);
  const numberRef = useRef(null);
  const projectRefs = useRef([]);
  const [displayNumber, setDisplayNumber] = useState('02');
  const [hoveredProject, setHoveredProject] = useState(null);

  const projects = [
    {
      id: 1,
      number: '001',
      name: 'ServiceHub360',
      description: 'Role-based booking platform connecting users with local service providers',
      stack: ['Java', 'Spring Boot', 'MySQL', 'Spring Security', 'JWT'],
      link: 'https://github.com/deepakdey',
      color: '#E63946',
    },
    {
      id: 2,
      number: '002',
      name: 'Finance Data Processing API',
      description: 'Secure REST API with RBAC, data validation, and structured exception handling',
      stack: ['Java', 'Spring Boot', 'Spring Security', 'JPA'],
      link: 'https://github.com/deepakdey',
      color: '#457B9D',
    },
    {
      id: 3,
      number: '003',
      name: 'StudyNest',
      description: 'Student-Tutor platform with BCrypt auth, role management, and Thymeleaf UI',
      stack: ['Java', 'Spring Boot', 'Thymeleaf', 'MySQL'],
      link: 'https://github.com/deepakdey',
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
          const currentNum = Math.floor(2 + progress * 1);
          setDisplayNumber(currentNum.toString().padStart(2, '0'));
        },
      }
    );

    // Animate each project row
    projectRefs.current.forEach((row, index) => {
      if (row) {
        gsap.fromTo(
          row,
          {
            clipPath: 'inset(0 100% 0 0)',
            opacity: 0,
          },
          {
            clipPath: 'inset(0 0% 0 0)',
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
            delay: index * 0.15,
          }
        );
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const addToProjectRefs = (el) => {
    if (el && !projectRefs.current.includes(el)) {
      projectRefs.current.push(el);
    }
  };

  return (
    <section id="work" className={styles.work} ref={sectionRef}>
      <div className={styles.container}>
        {/* Section Number */}
        <div className={styles.sectionNumber} ref={numberRef}>
          {displayNumber}
        </div>

        {/* Section Header */}
        <div className={styles.header}>
          <h2 className={styles.sectionLabel}>03 / WORK</h2>
        </div>

        {/* Projects List */}
        <div className={styles.projectsList}>
          {projects.map((project, index) => (
            <div key={project.id}>
              <motion.div
                ref={addToProjectRefs}
                className={styles.projectRow}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                data-magnetic
              >
                {/* Large Background Number */}
                <motion.div
                  className={styles.projectNumberBg}
                  animate={{
                    scale: hoveredProject === project.id ? 1.2 : 1,
                    opacity: hoveredProject === project.id ? 0.3 : 0.1,
                    color: hoveredProject === project.id ? 'var(--color-warm-red)' : 'var(--color-warm-gray)',
                  }}
                  transition={{ duration: 0.4, ease: [0.645, 0.045, 0.355, 1] }}
                >
                  {project.number}
                </motion.div>

                {/* Project Content */}
                <div className={styles.projectContent}>
                  {/* Left: Project Name */}
                  <div className={styles.projectLeft}>
                    <h3 className={styles.projectName}>{project.name}</h3>
                    <p className={styles.projectDescription}>{project.description}</p>
                  </div>

                  {/* Center: Tech Stack */}
                  <div className={styles.projectCenter}>
                    <div className={styles.techStack}>
                      {project.stack.join(' · ')}
                    </div>
                  </div>

                  {/* Right: View Link */}
                  <div className={styles.projectRight}>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.viewLink}
                      data-magnetic
                    >
                      View
                      <motion.span
                        className={styles.arrow}
                        animate={{
                          x: hoveredProject === project.id ? 8 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        →
                      </motion.span>
                    </a>
                  </div>
                </div>

                {/* Hover Preview Image */}
                {hoveredProject === project.id && (
                  <motion.div
                    className={styles.projectPreview}
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 100, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.645, 0.045, 0.355, 1] }}
                    style={{ backgroundColor: project.color }}
                  >
                    <div className={styles.previewContent}>
                      <div className={styles.previewPattern}></div>
                      <span className={styles.previewNumber}>{project.number}</span>
                    </div>
                  </motion.div>
                )}
              </motion.div>

              {/* Divider */}
              {index < projects.length - 1 && (
                <div className={styles.divider}></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
