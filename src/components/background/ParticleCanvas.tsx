import React, { useEffect, useRef } from 'react';

interface ParticleCanvasProps {
  type: 'none' | 'rain' | 'snow' | 'drizzle' | 'haze';
  intensity: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  length?: number;
  opacity: number;
  angle?: number; // For snow oscillation
}

export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({ type, intensity }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      let count = 0;
      if (type === 'rain') count = Math.round(120 * intensity);
      else if (type === 'drizzle') count = Math.round(50 * intensity);
      else if (type === 'snow') count = Math.round(80 * intensity);
      else if (type === 'haze') count = Math.round(30 * intensity);

      for (let i = 0; i < count; i++) {
        particles.push(createParticle(true));
      }
    };

    const createParticle = (randomY = false): Particle => {
      const w = canvas.width;
      const h = canvas.height;
      const py = randomY ? Math.random() * h : -20;

      if (type === 'rain') {
        return {
          x: Math.random() * (w + 200) - 100,
          y: py,
          vx: -1.5 - Math.random() * 1.5,
          vy: 8 + Math.random() * 4,
          size: 1 + Math.random() * 1.5,
          length: 12 + Math.random() * 10,
          opacity: 0.15 + Math.random() * 0.2,
        };
      } else if (type === 'drizzle') {
        return {
          x: Math.random() * (w + 100) - 50,
          y: py,
          vx: -0.8 - Math.random() * 0.5,
          vy: 4 + Math.random() * 2,
          size: 0.8 + Math.random() * 0.8,
          length: 6 + Math.random() * 5,
          opacity: 0.1 + Math.random() * 0.15,
        };
      } else if (type === 'snow') {
        return {
          x: Math.random() * w,
          y: py,
          vx: (Math.random() - 0.5) * 0.5,
          vy: 1.0 + Math.random() * 0.8,
          size: 2 + Math.random() * 3,
          opacity: 0.3 + Math.random() * 0.4,
          angle: Math.random() * Math.PI * 2,
        };
      } else { // haze
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: 0.1 + Math.random() * 0.2,
          vy: (Math.random() - 0.5) * 0.1,
          size: 15 + Math.random() * 25,
          opacity: 0.02 + Math.random() * 0.05,
        };
      }
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (type === 'none') return;

      const w = canvas.width;
      const h = canvas.height;

      particles.forEach((p, i) => {
        // Update positions
        if (type === 'snow') {
          p.angle = (p.angle || 0) + 0.01;
          p.x += p.vx + Math.sin(p.angle) * 0.4;
          p.y += p.vy;
        } else {
          p.x += p.vx;
          p.y += p.vy;
        }

        // Reset if offscreen
        if (p.y > h || p.x < -100 || p.x > w + 100) {
          particles[i] = createParticle(false);
          return;
        }

        // Render
        ctx.beginPath();
        if (type === 'rain' || type === 'drizzle') {
          ctx.strokeStyle = `rgba(255, 255, 255, ${p.opacity})`;
          ctx.lineWidth = p.size;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 1.5, p.y + (p.length || 10));
          ctx.stroke();
        } else if (type === 'snow') {
          ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (type === 'haze') {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          grad.addColorStop(0, `rgba(255, 255, 255, ${p.opacity})`);
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = grad;
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    draw(0);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [type, intensity]);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-[1]" />;
};
