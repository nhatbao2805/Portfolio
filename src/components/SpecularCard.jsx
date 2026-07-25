import { useRef } from 'react';
import { motion } from 'framer-motion';

export default function SpecularCard({ children, className = '', ...props }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`bento-cell ${className}`}
      {...props}
    >
      <div className="specular-glow" />

      {/* Metallic shimmer sweep overlay */}
      <motion.div
        className="metallic-sweep"
        initial={{ left: '-150%' }}
        animate={{ left: '150%' }}
        transition={{
          duration: 1.6,
          ease: [0.25, 1, 0.5, 1],
          delay: 0.3
        }}
      />

      <div style={{
        position: 'relative',
        zIndex: 3,
        height: 'fit-content',
        display: 'flex',
        flexDirection: 'column',
        // justifyContent: 'space-between', 
        // flexGrow: 1 
      }}>
        {children}
      </div>
    </div>
  );
}
