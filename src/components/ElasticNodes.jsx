import { useEffect, useRef } from 'react';

const SKILLS = [
  'ReactJS', 'NextJS', 'VueJS', 'React Native', 'TypeScript',
  'Redux Toolkit', 'Node.js', 'NestJS', 'PostgreSQL', 'MongoDB'
];

export default function ElasticNodes() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = 0;
    let height = 0;
    let colWidth = 100; // dynamic fallback

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Node definition
    class Node {
      constructor(label, x, y) {
        this.label = label;
        this.x = x;
        this.y = y;
        this.homeX = x;
        this.homeY = y;
        this.vx = 0;
        this.vy = 0;
        
        this.width = 0;
        this.height = 32;
        this.hovered = false;
        
        // Grid coordinates to prevent cross-label lines
        this.row = 0;
        this.col = 0;
      }

      update(width, height, mouse) {
        if (prefersReducedMotion) {
          this.x = this.homeX;
          this.y = this.homeY;
          this.vx = 0;
          this.vy = 0;
          this.hovered = false;
          return;
        }

        // 1. Spring force to home anchor
        const kHome = 0.08;
        const fxHome = (this.homeX - this.x) * kHome;
        const fyHome = (this.homeY - this.y) * kHome;
        this.vx += fxHome;
        this.vy += fyHome;

        // 2. Gentle natural drift to keep it dynamic
        this.vx += (Math.random() - 0.5) * 0.04;
        this.vy += (Math.random() - 0.5) * 0.04;

        // 3. Mouse attraction
        if (mouse.active) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            const force = (130 - dist) * 0.05;
            this.vx += (dx / dist) * force;
            this.vy += (dy / dist) * force;
            this.hovered = dist < Math.max(this.width / 2, 40);
          } else {
            this.hovered = false;
          }
        } else {
          this.hovered = false;
        }

        // 4. Update position & apply damping
        this.x += this.vx;
        this.y += this.vy;
        this.vx *= 0.82;
        this.vy *= 0.82;

        // 5. Boundary clamping
        const padX = this.width / 2 + 6;
        const padY = this.height / 2 + 6;
        if (this.x < padX) { this.x = padX; this.vx = 0; }
        if (this.x > width - padX) { this.x = width - padX; this.vx = 0; }
        if (this.y < padY) { this.y = padY; this.vy = 0; }
        if (this.y > height - padY) { this.y = height - padY; this.vy = 0; }
      }

      resolveCollisions(allNodes) {
        for (let i = 0; i < allNodes.length; i++) {
          const other = allNodes[i];
          if (other === this) continue;

          const dx = this.x - other.x;
          const dy = this.y - other.y;
          const overlapX = (this.width + other.width) / 2 + 10 - Math.abs(dx);
          const overlapY = (this.height + other.height) / 2 + 8 - Math.abs(dy);

          if (overlapX > 0 && overlapY > 0) {
            // Push away on the axis of least penetration
            if (overlapX < overlapY) {
              const push = overlapX * 0.5;
              const dir = dx >= 0 ? 1 : -1;
              this.x += dir * push;
              other.x -= dir * push;
              this.vx *= 0.5;
              other.vx *= 0.5;
            } else {
              const push = overlapY * 0.5;
              const dir = dy >= 0 ? 1 : -1;
              this.y += dir * push;
              other.y -= dir * push;
              this.vy *= 0.5;
              other.vy *= 0.5;
            }
          }
        }
      }

      draw(ctx) {
        ctx.save();
        ctx.font = '13px "JetBrains Mono", monospace';
        
        // Measure text size dynamically so width matches label length
        const textWidth = ctx.measureText(this.label).width;
        this.width = textWidth + 24;

        if (this.hovered) {
          ctx.shadowBlur = 15;
          ctx.shadowColor = 'rgba(250, 204, 21, 0.4)';
        }

        // Draw pill background
        ctx.fillStyle = this.hovered ? 'rgba(250, 204, 21, 0.15)' : 'rgba(19, 19, 26, 0.85)';
        ctx.strokeStyle = this.hovered ? '#FACC15' : '#23232F';
        ctx.lineWidth = 1.5;

        const rx = this.x - this.width / 2;
        const ry = this.y - this.height / 2;
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(rx, ry, this.width, this.height, 8);
        } else {
          ctx.rect(rx, ry, this.width, this.height);
        }
        ctx.fill();
        ctx.stroke();

        // Draw text
        ctx.shadowBlur = 0;
        ctx.fillStyle = this.hovered ? '#FACC15' : '#E2E8F0';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.label, this.x, this.y + 1);

        ctx.restore();
      }
    }

    const nodes = [];

    // Resize handler to adjust layout and calculate home coordinates
    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Determine cols/rows based on width breakpoints
      let cols = 4;
      if (width < 450) cols = 2;
      else if (width < 750) cols = 3;
      else cols = 4;

      const rows = Math.ceil(SKILLS.length / cols);
      
      const paddingX = 40;
      const paddingY = 85; // Leave extra vertical space for HUD title
      const availWidth = width - paddingX * 2;
      const availHeight = height - paddingY - 30; // 30px bottom pad
      
      colWidth = availWidth / cols;
      const rowHeight = availHeight / rows;

      // Populate or update home anchors
      if (nodes.length === 0) {
        SKILLS.forEach((skill, idx) => {
          const col = idx % cols;
          const row = Math.floor(idx / cols);
          const hx = paddingX + colWidth * (col + 0.5);
          const hy = paddingY + rowHeight * (row + 0.5);

          // Add slight initial scatter
          const startX = hx + (Math.random() - 0.5) * 40;
          const startY = hy + (Math.random() - 0.5) * 40;

          const node = new Node(skill, startX, startY);
          node.homeX = hx;
          node.homeY = hy;
          node.row = row;
          node.col = col;
          nodes.push(node);
        });
      } else {
        nodes.forEach((node, idx) => {
          const col = idx % cols;
          const row = Math.floor(idx / cols);
          node.homeX = paddingX + colWidth * (col + 0.5);
          node.homeY = paddingY + rowHeight * (row + 0.5);
          node.row = row;
          node.col = col;
        });
      }
    };

    resize();

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(container);

    // Links mappings (all pairs)
    const links = [];
    for (let i = 0; i < SKILLS.length; i++) {
      for (let j = i + 1; j < SKILLS.length; j++) {
        links.push({
          a: i,
          b: j,
          offsetX: 0,
          offsetY: 0,
          vx: 0,
          vy: 0
        });
      }
    }

    const getProjection = (px, py, ax, ay, bx, by) => {
      const abx = bx - ax;
      const aby = by - ay;
      const apx = px - ax;
      const apy = py - ay;
      const ab2 = abx * abx + aby * aby;
      if (ab2 === 0) return { x: ax, y: ay, t: 0 };
      let t = (apx * abx + apy * aby) / ab2;
      t = Math.max(0, Math.min(1, t));
      return { x: ax + t * abx, y: ay + t * aby, t };
    };

    // Event listeners
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    let isIntersecting = true;

    // Main animation and physics update loop
    const animate = () => {
      if (!isIntersecting) {
        animationFrameId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const mouse = mouseRef.current;

      // 1. Update node physics
      nodes.forEach(node => node.update(width, height, mouse));

      // 2. Resolve overlaps (3 passes for physics relaxation)
      if (!prefersReducedMotion) {
        for (let pass = 0; pass < 3; pass++) {
          nodes.forEach(node => node.resolveCollisions(nodes));
        }
      }

      // 3. Draw links
      const maxDist = Math.max(145, colWidth * 1.35); // dynamic threshold based on column width
      links.forEach(link => {
        const nodeA = nodes[link.a];
        const nodeB = nodes[link.b];



        const dx = nodeB.x - nodeA.x;
        const dy = nodeB.y - nodeA.y;
        const dist = Math.hypot(dx, dy);

        if (dist < maxDist) {
          const midX = (nodeA.x + nodeB.x) / 2;
          const midY = (nodeA.y + nodeB.y) / 2;

          let targetOffsetX = 0;
          let targetOffsetY = 0;

          if (mouse.active && !prefersReducedMotion) {
            const proj = getProjection(mouse.x, mouse.y, nodeA.x, nodeA.y, nodeB.x, nodeB.y);
            const mDist = Math.hypot(mouse.x - proj.x, mouse.y - proj.y);
            const dPull = 50;

            if (mDist < dPull) {
              const intensity = (1 - mDist / dPull) * 0.75;
              targetOffsetX = (mouse.x - proj.x) * intensity;
              targetOffsetY = (mouse.y - proj.y) * intensity;
            }
          }

          if (prefersReducedMotion) {
            link.offsetX = 0;
            link.offsetY = 0;
          } else {
            const k = 0.06;
            const damping = 0.85;
            const ax = (targetOffsetX - link.offsetX) * k;
            const ay = (targetOffsetY - link.offsetY) * k;

            link.vx = (link.vx + ax) * damping;
            link.vy = (link.vy + ay) * damping;
            link.offsetX += link.vx;
            link.offsetY += link.vy;
          }

          const alpha = (1 - dist / maxDist) * 0.22;
          ctx.beginPath();
          ctx.moveTo(nodeA.x, nodeA.y);
          ctx.quadraticCurveTo(
            midX + link.offsetX,
            midY + link.offsetY,
            nodeB.x,
            nodeB.y
          );
          ctx.strokeStyle = `rgba(226, 232, 240, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        } else {
          link.offsetX *= 0.8;
          link.offsetY *= 0.8;
          link.vx = 0;
          link.vy = 0;
        }
      });

      // 4. Draw nodes
      nodes.forEach(node => node.draw(ctx));

      // Stop requesting animation frames if reduced motion is requested
      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    // IntersectionObserver to pause loop when off-screen
    const observer = new IntersectionObserver(([entry]) => {
      isIntersecting = entry.isIntersecting;
      if (isIntersecting) {
        if (!animationFrameId) {
          animate();
        }
      } else {
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      }
    }, { threshold: 0.01 });

    observer.observe(container);

    // If reduced motion is requested, just render once
    if (prefersReducedMotion) {
      animate();
    }

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      observer.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'absolute',
        inset: 0,
        backgroundColor: 'transparent',
        overflow: 'hidden',
        cursor: 'default'
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%'
        }}
      />
    </div>
  );
}
