import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface HeartParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  swaySpeed: number;
  swayAmp: number;
  swayOffset: number;
  rotation: number;
  rotSpeed: number;
  opacity: number;
  pulseSpeed: number;
  pulseOffset: number;
  variant: number;
  isOutline: boolean;
}

export const NeonParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  // Keep themeRef in sync with current active theme
  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Respect user's reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    // Generate balanced density of small romantic hearts
    const heartCount = Math.min(48, Math.max(22, Math.floor(width / 32)));
    const hearts: HeartParticle[] = [];

    const createHeart = (initialY?: number): HeartParticle => {
      return {
        x: Math.random() * width,
        y: initialY !== undefined ? initialY : Math.random() * (height + 40),
        size: Math.random() * 5 + 4, // Delicate small sizes: 4px to 9px (plus occasional larger 10-12px)
        speedY: -(Math.random() * 0.45 + 0.22), // Gentle upward floating speed
        swaySpeed: Math.random() * 0.02 + 0.012,
        swayAmp: Math.random() * 0.7 + 0.3,
        swayOffset: Math.random() * Math.PI * 2,
        rotation: (Math.random() - 0.5) * 0.25,
        rotSpeed: (Math.random() - 0.5) * 0.008,
        opacity: Math.random() * 0.35 + 0.22,
        pulseSpeed: Math.random() * 0.02 + 0.015,
        pulseOffset: Math.random() * Math.PI * 2,
        variant: Math.floor(Math.random() * 4),
        isOutline: Math.random() < 0.22, // 22% delicate outline hearts for depth
      };
    };

    for (let i = 0; i < heartCount; i++) {
      hearts.push(createHeart());
    }

    // Helper: Draw mathematically clean heart path
    const drawHeart = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rotation: number,
      isOutline: boolean
    ) => {
      c.save();
      c.translate(x, y);
      if (rotation !== 0) {
        c.rotate(rotation);
      }
      c.beginPath();
      const topIndent = size * 0.2;
      c.moveTo(0, topIndent);
      // Left lobe
      c.bezierCurveTo(-size * 0.55, -size * 0.45, -size * 1.05, size * 0.15, 0, size);
      // Right lobe
      c.bezierCurveTo(size * 1.05, size * 0.15, size * 0.55, -size * 0.45, 0, topIndent);
      c.closePath();

      if (isOutline) {
        c.lineWidth = 1.1;
        c.stroke();
      } else {
        c.fill();
      }
      c.restore();
    };

    let tick = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      tick++;

      const isDark = themeRef.current === 'dark';

      hearts.forEach((h) => {
        // Move upward
        h.y += h.speedY;
        // Natural gentle swaying side-to-side
        h.x += Math.sin(tick * h.swaySpeed + h.swayOffset) * h.swayAmp;
        h.rotation += h.rotSpeed;

        // Subtle breathing opacity pulse
        const pulse = Math.sin(tick * h.pulseSpeed + h.pulseOffset) * 0.12;
        const currentAlpha = Math.max(0.1, Math.min(0.85, h.opacity + pulse));

        // Color and shadow matching background mode
        if (isDark) {
          // ==========================================
          // DARK MODE (Black / Midnight Luxury)
          // Luminous glowing neon pinks with ambient halo
          // ==========================================
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'rgba(255, 46, 147, 0.75)';

          let colorStr = '';
          switch (h.variant) {
            case 0:
              colorStr = `rgba(255, 46, 147, ${currentAlpha})`; // Hot Glowing Pink
              break;
            case 1:
              colorStr = `rgba(255, 79, 163, ${currentAlpha * 0.95})`; // Luminous Rose
              break;
            case 2:
              colorStr = `rgba(255, 140, 190, ${currentAlpha * 0.8})`; // Soft Ambient Pink
              break;
            default:
              colorStr = `rgba(255, 20, 147, ${currentAlpha * 0.9})`; // Deep Romance Pink
          }

          ctx.fillStyle = colorStr;
          ctx.strokeStyle = colorStr;
        } else {
          // ==========================================
          // LIGHT MODE (Pure White / Airy Luxury)
          // Crisp, delicate romantic blush and berry pinks
          // with clean, subtle drop-glow (no muddy blur)
          // ==========================================
          ctx.shadowBlur = 4;
          ctx.shadowColor = 'rgba(255, 46, 147, 0.28)';

          let colorStr = '';
          switch (h.variant) {
            case 0:
              colorStr = `rgba(255, 46, 147, ${currentAlpha * 0.75})`; // Vibrant Hot Pink
              break;
            case 1:
              colorStr = `rgba(255, 80, 150, ${currentAlpha * 0.7})`; // Soft Coral Rose
              break;
            case 2:
              colorStr = `rgba(235, 75, 135, ${currentAlpha * 0.65})`; // Elegant Blush
              break;
            default:
              colorStr = `rgba(220, 38, 110, ${currentAlpha * 0.6})`; // Editorial Berry Pink
          }

          ctx.fillStyle = colorStr;
          ctx.strokeStyle = colorStr;
        }

        // Draw the heart
        drawHeart(ctx, h.x, h.y, h.size, h.rotation, h.isOutline);

        // Respawn gracefully when floating past the top
        if (h.y < -25) {
          h.y = height + Math.random() * 20 + 10;
          h.x = Math.random() * width;
          h.size = Math.random() * 5 + 4;
          h.speedY = -(Math.random() * 0.45 + 0.22);
          h.opacity = Math.random() * 0.35 + 0.22;
        }

        // Wrap around horizontally if swayed outside bounds
        if (h.x < -20) h.x = width + 20;
        if (h.x > width + 20) h.x = -20;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[1] opacity-80 dark:opacity-75 transition-opacity duration-300"
      aria-hidden="true"
    />
  );
};
