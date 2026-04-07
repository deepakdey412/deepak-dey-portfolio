import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Journey.module.css';

gsap.registerPlugin(ScrollTrigger);

const Journey = () => {
  const sectionRef = useRef(null);
  const numberRef = useRef(null);
  const lineRef = useRef(null);
  const milestoneRefs = useRef([]);
  const [displayNumber, setDisplayNumber] = useState('03');

  const milestones = [
    {
      phase: '01',
      title: 'FOUNDATIONS',
      description: 'Core Java: OOP, Collections, Exception Handling, Generics',
      isCurrent: false,
    },
    {
      phase: '02',
      title: 'SPRING BASICS',
      description: 'Dependency Injection, Bean Lifecycle, Spring Context',
      isCurrent: false,
    },
    {
      phase: '03',
      title: 'REST APIs',
      description: 'Controller → Service → Repository pattern, HTTP methods, DTOs',
      isCurrent: false,
    },
    {
      phase: '04',
      title: 'SECURITY LAYER',
      description: 'Spring Security, JWT tokens, BCrypt password hashing',
      isCurrent: false,
    },
    {
      phase: '05',
      title: 'REAL PROJECTS',
      description: 'Production-style backends: ServiceHub360, Finance API, StudyNest',
      isCurrent: false,
    },
    {
      phase: '06',
      title: 'NOW',
      description: 'Deepening: system design thinking, Docker exploration, consistency',
      isCurrent: true,
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    const milestones = milestoneRefs.current;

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
          const currentNum = Math.floor(3 + progress * 1);
          setDisplayNumber(currentNum.toString().padStart(2, '0'));
        },
      }
    );

    // Animate the vertical line drawing
    if (line) {
      gsap.fromTo(
        line,
        {
          scaleY: 0,
          transformOrigin: 'top',
        },
        {
          scaleY: 1,
          duration: 2,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'bottom 80%',
            scrub: 1,
          },
        }
      );
    }

    // Animate each milestone
    milestones.forEach((milestone, index) => {
      if (milestone) {
        gsap.fromTo(
          milestone,
          {
            x: 50,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: milestone,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
            delay: index * 0.1,
          }
        );
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const addToMilestoneRefs = (el) => {
    if (el && !milestoneRefs.current.includes(el)) {
      milestoneRefs.current.push(el);
    }
  };

  return (
    <section id="journey" className={styles.journey} ref={sectionRef}>
      <div className={styles.container}>
        {/* Section Number */}
        <div className={styles.sectionNumber} ref={numberRef}>
          {displayNumber}
        </div>

        {/* Section Header */}
        <div className={styles.header}>
          <h2 className={styles.sectionLabel}>04 / JOURNEY</h2>
          <p className={styles.subtitle}>My Spring Boot Journey</p>
        </div>

        {/* Timeline */}
        <div className={styles.timeline}>
          {/* Vertical Line */}
          <div className={styles.timelineLine} ref={lineRef}></div>

          {/* Milestones */}
          <div className={styles.milestones}>
            {milestones.map((milestone, index) => (
              <div
                key={index}
                ref={addToMilestoneRefs}
                className={`${styles.milestone} ${
                  milestone.isCurrent ? styles.current : ''
                }`}
              >
                {/* Phase Number Background */}
                <div className={styles.phaseNumberBg}>
                  {milestone.phase}
                </div>

                {/* Phase Label */}
                <div className={styles.phaseLabel}>
                  PHASE {milestone.phase}
                </div>

                {/* Content */}
                <div className={styles.milestoneContent}>
                  <h3 className={styles.milestoneTitle}>
                    {milestone.title}
                    {milestone.isCurrent && (
                      <span className={styles.currentBadge}>●</span>
                    )}
                  </h3>
                  <p className={styles.milestoneDescription}>
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
