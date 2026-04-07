import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import styles from './Cursor.module.css';

const Cursor = () => {
  const cursorDot = useRef(null);
  const cursorRing = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 200 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    // Magnetic effect on interactive elements
    const handleMouseEnter = (e) => {
      const target = e.target;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.hasAttribute('data-magnetic')) {
        setIsHovering(true);
        
        const rect = target.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const handleMagneticMove = (e) => {
          const deltaX = e.clientX - centerX;
          const deltaY = e.clientY - centerY;
          const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
          
          if (distance < 100) {
            const strength = 0.3;
            cursorX.set(centerX + deltaX * strength);
            cursorY.set(centerY + deltaY * strength);
          }
        };
        
        target.addEventListener('mousemove', handleMagneticMove);
        target.addEventListener('mouseleave', () => {
          target.removeEventListener('mousemove', handleMagneticMove);
          setIsHovering(false);
        }, { once: true });
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    // Add listeners to all interactive elements
    const interactiveElements = document.querySelectorAll('a, button, [data-magnetic]');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
    });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
      });
    };
  }, [cursorX, cursorY]);

  return (
    <>
      <motion.div
        ref={cursorDot}
        className={`${styles.cursorDot} ${isClicking ? styles.clicking : ''}`}
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
        }}
      />
      <motion.div
        ref={cursorRing}
        className={`${styles.cursorRing} ${isHovering ? styles.hovering : ''} ${isClicking ? styles.clicking : ''}`}
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
        }}
      />
    </>
  );
};

export default Cursor;
