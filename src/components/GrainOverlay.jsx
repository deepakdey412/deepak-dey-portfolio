import { useEffect } from 'react';
import styles from './GrainOverlay.module.css';

const GrainOverlay = () => {
  useEffect(() => {
    // Create SVG noise filter programmatically for better control
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    svg.style.display = 'none';

    const filter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
    filter.setAttribute('id', 'grain-filter');

    const turbulence = document.createElementNS('http://www.w3.org/2000/svg', 'feTurbulence');
    turbulence.setAttribute('type', 'fractalNoise');
    turbulence.setAttribute('baseFrequency', '0.8');
    turbulence.setAttribute('numOctaves', '4');
    turbulence.setAttribute('stitchTiles', 'stitch');

    const colorMatrix = document.createElementNS('http://www.w3.org/2000/svg', 'feColorMatrix');
    colorMatrix.setAttribute('type', 'saturate');
    colorMatrix.setAttribute('values', '0');

    filter.appendChild(turbulence);
    filter.appendChild(colorMatrix);
    svg.appendChild(filter);
    document.body.appendChild(svg);

    return () => {
      document.body.removeChild(svg);
    };
  }, []);

  return <div className={styles.grainOverlay} />;
};

export default GrainOverlay;
