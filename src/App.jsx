import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SpecularCard from './components/SpecularCard';
import ChromeBlob from './components/ChromeBlob';
import ElasticNodes from './components/ElasticNodes';
import ProjectCarousel from './components/ProjectCarousel';
import { Mail, FileText, Sparkles, Terminal, Briefcase, User, GraduationCap, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const GithubIcon = ({ size = 18, ...props }) => (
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

const LinkedinIcon = ({ size = 18, ...props }) => (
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
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const cardVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.6,
      ease: [0.25, 1, 0.5, 1]
    }
  })
};

function SignatureIntro({ delay = 0.2 }) {
  return (
    <div className="relative inline-block" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '360px', margin: '0 auto' }}>
      <motion.h1
        style={{
          fontFamily: "'Allura', cursive",
          fontSize: "clamp(3.5rem, 8vw, 5.5rem)",
          lineHeight: 1.1,
          background: "linear-gradient(135deg, #FACC15 0%, #E2E8F0 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: "drop-shadow(0 0 20px rgba(250,204,21,0.25))",
          margin: 0,
          textAlign: 'center',
          fontWeight: '400'
        }}
        initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
        animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
        transition={{ duration: 2, ease: [0.4, 0, 0.2, 1], delay: delay }}
      >
        Nhat Bao
      </motion.h1>

      {/* Underline for signature */}
      <motion.svg
        viewBox="0 0 400 40"
        className="w-full h-auto"
        style={{ marginTop: '-4px', maxWidth: '300px' }}
        fill="none"
      >
        <motion.path
          d="M10 20 Q200 35, 390 15"
          stroke="url(#metalGradient)"
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: delay + 1.2 }}
        />
        <defs>
          <linearGradient id="metalGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>
        </defs>
      </motion.svg>
    </div>
  );
}

const COMPANY_PROJECTS = [
  {
    title: "Gaming Admin Dashboard",
    tech: ["ReactJS", "Redux Toolkit", "Node.js", "MongoDB"],
    role: "Lead Frontend Developer",
    challenge: "Synchronizing high-frequency real-time gaming statistics without UI stuttering.",
    impact: "Reduced data latency by 40% and improved dashboard frame rate to a stable 60 FPS."
  },
  {
    title: "ERP Restaurant System",
    tech: ["ReactJS", "NestJS", "PostgreSQL"],
    role: "Full Stack Developer",
    challenge: "Constructing a dynamic table/grid with cell-level editing and real-time inventory updates.",
    impact: "Cut manual stock discrepancies by 25% and optimized query times for sales reports."
  },
  {
    title: "Client E-Commerce Platforms",
    tech: ["VueJS", "NextJS", "Node.js", "MongoDB"],
    role: "Senior Frontend Developer",
    challenge: "Migrating legacy frontend monoliths to modern SSR frameworks without impacting active user SEO rankings.",
    impact: "Boosted search engine visibility (LCP from 4.2s to 1.8s) and increased conversion rate by 15%."
  },
  {
    title: "VIYUME Flashcard & Board",
    tech: ["React Native", "Redux Toolkit", "SQLite"],
    role: "Mobile App Developer",
    challenge: "Local sync database synchronization when users go offline and return online.",
    impact: "Secured 99.9% data consistency for 10k+ active users learning offline."
  }
];

const PERSONAL_PROJECTS = [
  {
    title: "E-Commerce Microservices",
    description: "Highly scalable ecommerce backend built with Node.js, RabbitMQ, and Redis.",
    tech: ["Node.js", "RabbitMQ", "Redis", "PostgreSQL", "Docker"],
    github: "https://github.com/nhatbao2805/Backend-Ecomerce",
    demo: "#"
  },
  {
    title: "Headless CMS Web App",
    description: "Custom lightweight content management system with real-time editing workspace.",
    tech: ["ReactJS", "Express", "PostgreSQL"],
    github: "https://github.com/nhatbao2805/CMS",
    demo: "#"
  },
  {
    title: "Cyberpunk Landing Page",
    description: "Cyberpunk-inspired interactive web page with complex physics animations.",
    tech: ["HTML5", "CSS3", "GSAP", "WebGL"],
    github: "https://github.com/nhatbao2805/Landingpage",
    demo: "#"
  }
];

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Wait 3.0 seconds for cursive signature drawing to complete, or 100ms if reduced motion is requested
    const timer = setTimeout(() => {
      setLoading(false);
    }, prefersReducedMotion ? 100 : 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (loading) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    // Update ScrollTrigger on Lenis scroll
    lenis.on('scroll', ScrollTrigger.update);

    // Frame updates
    const updatePhysics = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updatePhysics);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(updatePhysics);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [loading]);

  return (
    <>
      {/* FULLSCREEN PRELOADER SCREEN */}
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ 
              opacity: 0, 
              y: -40,
              transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } 
            }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              backgroundColor: 'var(--bg-primary)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '20px'
            }}
          >
            <div style={{ width: '100%', maxWidth: '520px', position: 'relative', display: 'flex', justifyContent: 'center' }}>
              <SignatureIntro delay={0.2} />

              {/* Flare overlay */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.0, delay: 2.5, ease: "easeInOut" }}
              />
            </div>
            
            {/* HUD loading message */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              style={{ 
                marginTop: '28px', 
                fontSize: '0.8rem', 
                color: 'var(--text-secondary)', 
                letterSpacing: '4px', 
                fontFamily: 'var(--font-mono)' 
              }}
            >
              INITIALIZING ENVIRONMENT
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PORTFOLIO CONTENT (Fades in once loading finishes) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{ 
          backgroundColor: 'var(--bg-primary)', 
          minHeight: '100vh', 
          display: 'flex', 
          flexDirection: 'column' 
        }}
      >
        {/* Header / Brand Nav */}
        <header style={{ 
          maxWidth: '1200px', 
          width: '100%', 
          margin: '0 auto', 
          padding: '30px 20px 10px', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center' 
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--accent-neon)', boxShadow: '0 0 10px var(--accent-neon)' }} />
            <span className="font-mono" style={{ fontWeight: 700, letterSpacing: '2px', fontSize: '1rem' }}>BAO.DEV</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div className="font-mono text-gold hide-mobile" style={{ fontSize: '0.85rem' }}>
              FE DEVELOPER // PORTFOLIO 2026
            </div>
            <a
              href="/CV_Nhat_Bao.pdf"
              download="CV_Nhat_Bao.pdf"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(250, 204, 21, 0.1)',
                border: '1px solid var(--accent-neon)',
                borderRadius: '8px',
                padding: '6px 14px',
                color: 'var(--accent-neon)',
                textDecoration: 'none',
                fontSize: '0.8rem',
                fontWeight: 600,
                fontFamily: 'var(--font-mono)'
              }}
              className="hover-btn-accent"
            >
              <FileText size={14} /> DOWNLOAD CV
            </a>
          </div>
        </header>

        {/* Main Bento Container */}
        <main className="bento-container">
          
          {/* HERO CARD - Static Signature + intro (Spans 2 columns, 2 rows) */}
          <motion.div
            custom={0}
            initial="hidden"
            whileInView={loading ? "hidden" : "visible"}
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariant}
            className="col-span-2 row-span-2"
          >
            <SpecularCard style={{ height: '100%', justifyContent: 'space-between', padding: '35px' }}>
              {/* Static SVG Signature */}
              <div style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '150px' }}>
                <SignatureIntro delay={0.2} />
              </div>

              {/* Intro text */}
              <div style={{ marginTop: '20px' }}>
                <span className="font-mono text-gold" style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                  <Sparkles size={14} /> HELLO WORLD // CREATIVE DEVELOPER
                </span>
                <h1 style={{ margin: 0, fontSize: '2rem' }}>
                  Hi, I'm <span className="text-accent">Nhat Bao</span>.
                </h1>
                <p style={{ marginTop: '12px', fontSize: '1rem', color: 'var(--text-secondary)' }}>
                  Frontend Developer shaping high-fidelity interactive interfaces. Merging minimalist aesthetics with physical spring forces, WebGL liquid simulation, and robust architectures.
                </p>
                <div style={{ marginTop: '20px' }}>
                  <a
                    href="/CV_Nhat_Bao.pdf"
                    download="CV_Nhat_Bao.pdf"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: 'var(--accent-neon)',
                      color: 'var(--bg-primary)',
                      padding: '10px 20px',
                      borderRadius: '10px',
                      fontWeight: 700,
                      textDecoration: 'none',
                      fontSize: '0.85rem',
                      fontFamily: 'var(--font-mono)'
                    }}
                    className="hero-download-btn"
                  >
                    <FileText size={15} /> DOWNLOAD CV
                  </a>
                </div>
              </div>
            </SpecularCard>
          </motion.div>

          {/* ABOUT / BIO CARD (Spans 1 column, 1 row) */}
          <motion.div
            custom={1}
            initial="hidden"
            whileInView={loading ? "hidden" : "visible"}
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariant}
            className="col-span-1 row-span-1"
          >
            <SpecularCard style={{ padding: '24px', justifyContent: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <User size={18} className="text-accent" />
                  <h3 style={{ fontSize: '1.1rem', margin: 0 }}>About Me</h3>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  Frontend Developer with <strong>2+ years of experience</strong> building interactive systems. Specialized in <strong>ReactJS, VueJS, and React Native</strong> across gaming admin dashboard, ERP, and e-commerce domains.
                </p>
              </div>
            </SpecularCard>
          </motion.div>

          {/* WEBGL 3D SHOWCASE - Liquid metal interactive canvas (Spans 1 column, 1 row) - SHRUNK ACCENT CELL */}
          <motion.div
            custom={2}
            initial="hidden"
            whileInView={loading ? "hidden" : "visible"}
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariant}
            className="col-span-1 row-span-1"
            style={{ position: 'relative', minHeight: '180px' }}
          >
            <SpecularCard style={{ height: '100%', padding: '0px', overflow: 'hidden' }}>
              <ChromeBlob />
              {/* Visual HUD overlay for WebGL showcase */}
              <div style={{
                position: 'absolute',
                bottom: '12px',
                left: '12px',
                right: '12px',
                zIndex: 10,
                pointerEvents: 'none',
                background: 'linear-gradient(transparent, rgba(10,10,12,0.95) 80%)',
                padding: '10px 12px',
                borderRadius: '8px',
                border: '1px solid rgba(35, 35, 47, 0.4)',
                backdropFilter: 'blur(4px)'
              }}>
                <span className="font-mono text-accent" style={{ fontSize: '0.65rem', display: 'block', letterSpacing: '0.5px' }}>
                  WEBGL SHADER
                </span>
                <h4 style={{ fontSize: '0.85rem', margin: '2px 0 0', color: '#fff', fontWeight: 600 }}>
                  Chrome Projection
                </h4>
              </div>
            </SpecularCard>
          </motion.div>

          {/* WORK PRINCIPLES CARD (Spans 1 column, 1 row) */}
          <motion.div
            custom={3}
            initial="hidden"
            whileInView={loading ? "hidden" : "visible"}
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariant}
            className="col-span-1 row-span-1"
          >
            <SpecularCard style={{ padding: '24px', justifyContent: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Terminal size={18} className="text-accent" />
                  <h3 style={{ fontSize: '1.1rem', margin: 0 }}>Code Philosophy</h3>
                </div>
                <ul style={{ paddingLeft: '18px', margin: 0, color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.6', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <li><strong>Minimalism:</strong> Strict clean architectures, minimal dependencies.</li>
                  <li><strong>WebGL & shaders:</strong> Direct GPU pipeline access for fluid motions.</li>
                  <li><strong>Clean markup:</strong> Semantic structure built for accessibility.</li>
                </ul>
              </div>
            </SpecularCard>
          </motion.div>

          {/* STATUS CARD - Open for roles (Spans 1 column, 1 row) */}
          <motion.div
            custom={4}
            initial="hidden"
            whileInView={loading ? "hidden" : "visible"}
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariant}
            className="col-span-1 row-span-1"
          >
            <SpecularCard style={{ padding: '24px', justifyContent: 'space-between' }}>
              <div>
                <span className="font-mono text-gold" style={{ fontSize: '0.75rem', display: 'block' }}>AVAILABILITY // 2026</span>
                <h2 style={{ fontSize: '1.4rem', marginTop: '10px', color: '#fff', marginBottom: '4px' }}>Open to Work</h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  Actively looking for Frontend / Creative UI positions. Based in Vietnam, remote ready.
                </p>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px' }}>
                <div style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  backgroundColor: '#22c55e',
                  boxShadow: '0 0 10px #22c55e',
                  animation: 'pulse 1.5s infinite alternate'
                }} />
                <span className="font-mono" style={{ fontSize: '0.75rem', color: '#22c55e' }}>ONLINE & ACTIVE</span>
              </div>
            </SpecularCard>
          </motion.div>

          {/* EXPERIENCE TIMELINE (Spans 2 columns, 2 rows) */}
          <motion.div
            custom={5}
            initial="hidden"
            whileInView={loading ? "hidden" : "visible"}
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariant}
            className="col-span-2 row-span-2"
          >
            <SpecularCard style={{ padding: '30px', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
                <Briefcase size={20} className="text-accent" />
                <h2 style={{ fontSize: '1.4rem', margin: 0 }}>Experience Timeline</h2>
              </div>
              
              <div className="timeline-container" style={{ display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative', paddingLeft: '20px' }}>
                
                {/* TIMELINE ITEMS */}
                <div className="timeline-item" style={{ position: 'relative' }}>
                  {/* Active Bullet */}
                  <div style={{ position: 'absolute', left: '-20px', top: '5px', width: '14px', height: '14px', borderRadius: '50%', border: '3px solid var(--accent-neon)', backgroundColor: 'var(--bg-card)', zIndex: 2 }} />
                  {/* Line segment connecting Betech to H2/VIYUME (both active) */}
                  <div style={{ position: 'absolute', left: '-14px', top: '19px', bottom: '-7px', width: '2px', backgroundColor: 'var(--accent-neon)', zIndex: 1 }} />
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
                    <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>Betech Digital Solution</h4>
                    <span className="font-mono text-gold" style={{ fontSize: '0.75rem' }}>Aug 2024–Present</span>
                  </div>
                  <span className="font-mono text-accent" style={{ fontSize: '0.75rem', display: 'block', marginTop: '2px' }}>Frontend Developer</span>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                    Developed responsive corporate solutions and customized headless CMS layouts, accelerating content delivery by 50%.
                  </p>
                </div>

                <div className="timeline-item" style={{ position: 'relative' }}>
                  {/* Active Bullet */}
                  <div style={{ position: 'absolute', left: '-20px', top: '5px', width: '14px', height: '14px', borderRadius: '50%', border: '3px solid var(--accent-neon)', backgroundColor: 'var(--bg-card)', zIndex: 2 }} />
                  {/* Line segment connecting H2/VIYUME (active) to MindX (inactive) - fades to gray */}
                  <div style={{ position: 'absolute', left: '-14px', top: '19px', bottom: '-7px', width: '2px', background: 'linear-gradient(to bottom, var(--accent-neon), var(--border-color))', zIndex: 1 }} />
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
                    <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>H2 / VIYUME</h4>
                    <span className="font-mono text-gold" style={{ fontSize: '0.75rem' }}>Jul 2023–Present</span>
                  </div>
                  <span className="font-mono text-accent" style={{ fontSize: '0.75rem', display: 'block', marginTop: '2px' }}>Frontend / Mobile Developer</span>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                    Engineered cross-platform mobile apps and high-performance web dashboards, boosting user engagement by 35%.
                  </p>
                </div>

                <div className="timeline-item" style={{ position: 'relative' }}>
                  {/* Inactive Bullet */}
                  <div style={{ position: 'absolute', left: '-20px', top: '5px', width: '14px', height: '14px', borderRadius: '50%', border: '3px solid var(--border-color)', backgroundColor: 'var(--bg-card)', zIndex: 2 }} />
                  {/* Line segment connecting MindX (inactive) to Angel (inactive) - solid gray */}
                  <div style={{ position: 'absolute', left: '-14px', top: '19px', bottom: '-7px', width: '2px', backgroundColor: 'var(--border-color)', zIndex: 1 }} />
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
                    <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>MindX Technology School</h4>
                    <span className="font-mono text-gold" style={{ fontSize: '0.75rem' }}>Apr–Jun 2023</span>
                  </div>
                  <span className="font-mono text-accent" style={{ fontSize: '0.75rem', display: 'block', marginTop: '2px' }}>Frontend Mentor / Instructor</span>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                    Guided 50+ students in mastering ReactJS and modern CSS layouts, achieving a 90% graduation rate.
                  </p>
                </div>

                <div className="timeline-item" style={{ position: 'relative' }}>
                  {/* Inactive Bullet - Last item, no connecting line segment below */}
                  <div style={{ position: 'absolute', left: '-20px', top: '5px', width: '14px', height: '14px', borderRadius: '50%', border: '3px solid var(--border-color)', backgroundColor: 'var(--bg-card)', zIndex: 2 }} />
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
                    <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>Angel Technology</h4>
                    <span className="font-mono text-gold" style={{ fontSize: '0.75rem' }}>Apr–Jun 2023</span>
                  </div>
                  <span className="font-mono text-accent" style={{ fontSize: '0.75rem', display: 'block', marginTop: '2px' }}>Junior Frontend Engineer</span>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                    Optimized client landing page assets and polished interactive animations, improving page speed scores by 20 points.
                  </p>
                </div>
              </div>
            </SpecularCard>
          </motion.div>

          {/* ELASTIC SKILL NODES - Canvas spring physics (Spans 2 columns, 1 row) */}
          <motion.div
            custom={6}
            initial="hidden"
            whileInView={loading ? "hidden" : "visible"}
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariant}
            className="col-span-2 row-span-1"
            style={{ position: 'relative', minHeight: '300px' }}
          >
            <SpecularCard style={{ height: '100%', padding: '0px', overflow: 'hidden' }}>
              <ElasticNodes />
              {/* HUD Overlay for skill nodes */}
              <div style={{
                position: 'absolute',
                top: '24px',
                left: '24px',
                zIndex: 10,
                pointerEvents: 'none'
              }}>
                <span className="font-mono text-gold" style={{ fontSize: '0.75rem', display: 'block' }}>
                  INTERACTIVE SIMULATION
                </span>
                <h3 style={{ fontSize: '1.2rem', margin: '4px 0 0' }}>
                  Elastic Node Link Grid
                </h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  Hover & pull connection threads with mouse pointer (collision active)
                </p>
              </div>
            </SpecularCard>
          </motion.div>

          {/* COMPANY PROJECTS CAROUSEL (Spans 2 columns, 1 row) */}
          <motion.div
            custom={7}
            initial="hidden"
            whileInView={loading ? "hidden" : "visible"}
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariant}
            className="col-span-2 row-span-1"
          >
            <SpecularCard style={{ padding: '24px 30px 30px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <div>
                  <h2 style={{ fontSize: '1.35rem', margin: 0 }}>Company Projects</h2>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Drag track horizontally to inspect professional deliverables</p>
                </div>
                <span className="font-mono text-accent" style={{ fontSize: '0.75rem' }}>DRAG SHIFT →</span>
              </div>
              <ProjectCarousel projects={COMPANY_PROJECTS} />
            </SpecularCard>
          </motion.div>

          {/* PERSONAL PROJECTS CAROUSEL (Spans 2 columns, 1 row) */}
          <motion.div
            custom={8}
            initial="hidden"
            whileInView={loading ? "hidden" : "visible"}
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariant}
            className="col-span-2 row-span-1"
          >
            <SpecularCard style={{ padding: '24px 30px 30px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <div>
                  <h2 style={{ fontSize: '1.35rem', margin: 0 }}>Personal & Side Projects</h2>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Drag track horizontally to view custom sandbox apps</p>
                </div>
                <span className="font-mono text-accent" style={{ fontSize: '0.75rem' }}>DRAG SHIFT →</span>
              </div>
              <ProjectCarousel projects={PERSONAL_PROJECTS} />
            </SpecularCard>
          </motion.div>

          {/* CONTACT / CONNECT CARD - Quick links (Spans 2 columns, 1 row) */}
          <motion.div
            custom={9}
            initial="hidden"
            whileInView={loading ? "hidden" : "visible"}
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariant}
            className="col-span-2 row-span-1"
          >
            <SpecularCard style={{ padding: '24px 30px' }}>
              <div>
                <span className="font-mono text-accent" style={{ fontSize: '0.75rem', display: 'block' }}>GET IN TOUCH</span>
                <h2 style={{ fontSize: '1.4rem', marginTop: '6px', marginBottom: '20px' }}>Let's Build Something Premium</h2>
              </div>
              
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(2, 1fr)', 
                gap: '12px',
                width: '100%'
              }}>
                <a
                  href="https://github.com/nhatbao2805"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: 'rgba(35, 35, 47, 0.5)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '12px 16px',
                    color: 'var(--text-primary)',
                    textDecoration: 'none',
                    fontSize: '0.9rem'
                  }}
                  className="hover-card-link"
                >
                  <GithubIcon size={18} className="text-accent" /> GitHub
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: 'rgba(35, 35, 47, 0.5)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '12px 16px',
                    color: 'var(--text-primary)',
                    textDecoration: 'none',
                    fontSize: '0.9rem'
                  }}
                  className="hover-card-link"
                >
                  <LinkedinIcon size={18} className="text-accent" /> LinkedIn
                </a>
                <a
                  href="mailto:nhatbao2805@gmail.com"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: 'rgba(35, 35, 47, 0.5)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '12px 16px',
                    color: 'var(--text-primary)',
                    textDecoration: 'none',
                    fontSize: '0.9rem'
                  }}
                  className="hover-card-link"
                >
                  <Mail size={18} className="text-accent" /> Email Me
                </a>
                <a
                  href="tel:+84901234567"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: 'rgba(35, 35, 47, 0.5)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '12px 16px',
                    color: 'var(--text-primary)',
                    textDecoration: 'none',
                    fontSize: '0.9rem'
                  }}
                  className="hover-card-link"
                >
                  <Phone size={18} className="text-accent" /> Call Me
                </a>
                <a
                  href="/CV_Nhat_Bao.pdf"
                  download="CV_Nhat_Bao.pdf"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: 'rgba(250, 204, 21, 0.1)',
                    border: '1px solid var(--accent-neon)',
                    borderRadius: '12px',
                    padding: '12px 16px',
                    color: 'var(--accent-neon)',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    gridColumn: 'span 2',
                    justifyContent: 'center'
                  }}
                  className="hover-card-link"
                >
                  <FileText size={18} /> Download CV (PDF)
                </a>
              </div>
            </SpecularCard>
          </motion.div>

        </main>

        {/* Footer */}
        <footer style={{ 
          maxWidth: '1200px', 
          width: '100%', 
          margin: 'auto auto 40px', 
          padding: '30px 20px', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px',
          borderTop: '1px solid var(--border-color)',
          fontSize: '0.8rem',
          color: 'var(--text-secondary)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <GraduationCap size={18} className="text-accent" />
            <div style={{ textAlign: 'left' }}>
              <span className="font-mono text-accent" style={{ fontSize: '0.65rem', display: 'block', fontWeight: 700 }}>EDUCATION</span>
              <strong>UIT</strong> — Bachelor of Computer Science, 2019–Present <span style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>(on hold, returning 2027)</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
            <div>
              © 2026 NHAT BAO. ALL RIGHTS RESERVED.
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <a href="#privacy" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>PRIVACY</a>
              <span>//</span>
              <a href="#terms" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>TERMS</a>
            </div>
          </div>
        </footer>

        {/* Injected CSS keyframes for neon status pulsing */}
        <style>{`
          @keyframes pulse {
            0% { transform: scale(0.9); opacity: 0.7; }
            100% { transform: scale(1.15); opacity: 1; }
          }
          .hover-card-link:hover {
            background: rgba(250, 204, 21, 0.08) !important;
            border-color: var(--accent-neon) !important;
            transform: translateY(-2px);
          }
          .hover-btn-accent:hover {
            background: var(--accent-neon) !important;
            color: var(--bg-primary) !important;
            box-shadow: 0 0 12px var(--accent-neon);
          }
          .hero-download-btn:hover {
            box-shadow: 0 0 15px var(--accent-neon);
            transform: translateY(-2px);
          }
          @media (max-width: 640px) {
            .hide-mobile {
              display: none !important;
            }
          }
        `}</style>
      </motion.div>
    </>
  );
}
