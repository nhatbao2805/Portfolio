import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import SpecularCard from './SpecularCard';
import { ExternalLink } from 'lucide-react';

const GithubIcon = ({ size = 16, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function ProjectCarousel({ projects = [] }) {
  const carouselRef = useRef(null);
  const trackRef = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!carouselRef.current || !trackRef.current) return;
    const updateWidth = () => {
      setWidth(Math.max(0, trackRef.current.scrollWidth - carouselRef.current.offsetWidth));
    };
    const timer = setTimeout(updateWidth, 100);
    window.addEventListener('resize', updateWidth);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateWidth);
    };
  }, [projects]); // Re-calculate when projects list changes

  return (
    <div ref={carouselRef} style={{ overflow: 'hidden', cursor: 'grab', width: '100%', height: '100%' }}>
      <motion.div
        ref={trackRef}
        drag="x"
        dragConstraints={{ right: 0, left: -width }}
        whileTap={{ cursor: 'grabbing' }}
        style={{ display: 'flex', gap: '16px', width: 'max-content', padding: '4px' }}
      >
        {projects.map((project, index) => (
          <div
            key={index}
            style={{
              width: '320px',
              height: '280px',
              userSelect: 'none',
              pointerEvents: 'auto'
            }}
          >
            <SpecularCard style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
                <span className="font-mono text-accent" style={{ fontSize: '0.8rem', display: 'block' }}>
                  {project.tech.join(' // ')}
                </span>
                <h3 style={{ marginTop: '8px', fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '8px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {project.title}
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', overflowY: 'auto', flexGrow: 1, paddingRight: '4px' }}>
                  {project.role && (
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong style={{ color: 'var(--accent-gold)' }}>Role:</strong> {project.role}
                    </p>
                  )}
                  {project.challenge && (
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong style={{ color: '#ef4444' }}>Challenge:</strong> {project.challenge}
                    </p>
                  )}
                  {project.impact && (
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-primary)' }}>
                      <strong style={{ color: '#22c55e' }}>Impact:</strong> {project.impact}
                    </p>
                  )}
                  {project.description && (
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                      {project.description}
                    </p>
                  )}
                </div>
              </div>

              {(project.github || project.demo) && (
                <div style={{ display: 'flex', gap: '16px', zIndex: 10, marginTop: '12px' }}>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.8rem' }}
                      onPointerDown={(e) => e.stopPropagation()} // Stop drag propagation
                    >
                      <GithubIcon size={14} /> GitHub
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-neon)', textDecoration: 'none', fontSize: '0.8rem' }}
                      onPointerDown={(e) => e.stopPropagation()} // Stop drag propagation
                    >
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}
                </div>
              )}
            </SpecularCard>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
