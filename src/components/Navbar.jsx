import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'work', label: 'Work' },
    { id: 'skills', label: 'Stack' },
    { id: 'journey', label: 'Journey' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    // Handle scroll for navbar background
    const handleScroll = () => {
      const heroSection = document.getElementById('hero');
      if (heroSection) {
        const heroBottom = heroSection.offsetHeight;
        setIsScrolled(window.scrollY > heroBottom - 100);
      }
    };

    // IntersectionObserver for active section
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const handleNavClick = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.nav
      className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay: 2.5, ease: [0.645, 0.045, 0.355, 1] }}
    >
      <div className={styles.container}>
        {/* Logo */}
        <button
          className={styles.logo}
          onClick={() => handleNavClick('hero')}
          data-magnetic
        >
          DD
        </button>

        {/* Nav Links */}
        <div className={styles.navLinks}>
          {navLinks.map((link) => (
            <button
              key={link.id}
              className={`${styles.navLink} ${
                activeSection === link.id ? styles.active : ''
              }`}
              onClick={() => handleNavClick(link.id)}
              data-magnetic
            >
              {link.label}
              {activeSection === link.id && (
                <motion.div
                  className={styles.activeIndicator}
                  layoutId="activeIndicator"
                  transition={{ duration: 0.3, ease: [0.645, 0.045, 0.355, 1] }}
                />
              )}
            </button>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className={styles.cta}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('contact');
          }}
          data-magnetic
        >
          Get in Touch
        </a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
