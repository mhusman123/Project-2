import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  type: 'petal' | 'heart' | 'sparkle';
  color: string;
}

export const FloatingPetals: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    const colors = [
      'rgba(245, 214, 217, 0.45)', // blush 200
      'rgba(217, 139, 160, 0.35)', // blush 400
      'rgba(201, 162, 126, 0.3)',  // rose gold
      'rgba(255, 240, 243, 0.6)',  // light cream rose
    ];

    const particleCount = Math.min(Math.floor(width / 35), 35);
    const particles: Particle[] = [];

    const createParticle = (initialRandomY = false): Particle => {
      const types: ('petal' | 'heart' | 'sparkle')[] = ['petal', 'petal', 'heart', 'sparkle'];
      return {
        x: Math.random() * width,
        y: initialRandomY ? Math.random() * height : -20,
        size: Math.random() * 12 + 6,
        speedY: Math.random() * 0.7 + 0.3,
        speedX: (Math.random() - 0.5) * 0.6,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        opacity: Math.random() * 0.5 + 0.2,
        type: types[Math.floor(Math.random() * types.length)],
        color: colors[Math.floor(Math.random() * colors.length)]
      };
    };

    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle(true));
    }

    const drawPetal = (x: number, y: number, size: number, angle: number, color: string, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = color;
      ctx.globalAlpha = opacity;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(size / 2, -size / 2, size, 0, 0, size);
      ctx.bezierCurveTo(-size, 0, -size / 2, -size / 2, 0, 0);
      ctx.fill();
      ctx.restore();
    };

    const drawHeart = (x: number, y: number, size: number, angle: number, color: string, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = color;
      ctx.globalAlpha = opacity;
      const s = size * 0.5;
      ctx.beginPath();
      ctx.moveTo(0, s / 3);
      ctx.bezierCurveTo(-s, -s / 2, -s * 1.5, s / 3, 0, s * 1.3);
      ctx.bezierCurveTo(s * 1.5, s / 3, s, -s / 2, 0, s / 3);
      ctx.fill();
      ctx.restore();
    };

    const drawSparkle = (x: number, y: number, size: number, angle: number, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = 'rgba(201, 162, 126, 0.7)';
      ctx.globalAlpha = opacity;
      const s = size * 0.35;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        ctx.lineTo(0, -s * 2);
        ctx.lineTo(s * 0.4, -s * 0.4);
        ctx.rotate(Math.PI / 2);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p, idx) => {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.y * 0.01) * 0.3;
        p.rotation += p.rotationSpeed;

        if (p.type === 'petal') {
          drawPetal(p.x, p.y, p.size, p.rotation, p.color, p.opacity);
        } else if (p.type === 'heart') {
          drawHeart(p.x, p.y, p.size, p.rotation, p.color, p.opacity);
        } else {
          drawSparkle(p.x, p.y, p.size, p.rotation, p.opacity);
        }

        // Reset if went out of bounds
        if (p.y > height + 20 || p.x < -20 || p.x > width + 20) {
          particles[idx] = createParticle(false);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-80"
      aria-hidden="true"
    />
  );
};
