import { motion } from 'framer-motion';
import styles from './Loader.module.css';

const Loader = ({ onComplete }) => {
  return (
    <motion.div
      className={styles.loader}
      initial={{ y: 0 }}
      animate={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.8, delay: 1.5, ease: [0.645, 0.045, 0.355, 1] }}
      onAnimationComplete={onComplete}
    >
      <motion.div
        className={styles.loaderContent}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.2 }}
        transition={{ duration: 0.6, ease: [0.645, 0.045, 0.355, 1] }}
      >
        <motion.h1
          className={styles.loaderText}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          DEEPAK
        </motion.h1>
        <motion.div
          className={styles.loaderLine}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.645, 0.045, 0.355, 1] }}
        />
      </motion.div>
    </motion.div>
  );
};

export default Loader;
