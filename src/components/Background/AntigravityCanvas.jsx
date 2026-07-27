import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Particle } from './particlePhysics';

export const AntigravityCanvas = () => {
  const canvasRef = useRef(null);
  const location = useLocation();

  if (location.pathname === '/real-estate-ops') {
    return null;
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    
    // Smooth lerped cursor target
    let mouse = {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.35,
      targetX: window.innerWidth * 0.5,
      targetY: window.innerHeight * 0.35,
      active: false
    };

    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);

      // Higher density for rich sprinkle field effect
      const count = Math.floor((width * height) / 2200);
      const total = Math.min(Math.max(count, 350), 750);
      particles = Array.from({ length: total }, (_, i) => new Particle(i, total, width, height));
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.targetX = window.innerWidth * 0.5;
      mouse.targetY = window.innerHeight * 0.35;
    };

    handleResize();

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    const render = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      // Smooth cursor lerp (smoothly follow mouse position)
      mouse.x += (mouse.targetX - mouse.x) * 0.1;
      mouse.y += (mouse.targetY - mouse.y) * 0.1;

      ctx.clearRect(0, 0, width, height);

      // Update & draw all sprinkles
      for (let i = 0; i < particles.length; i++) {
        particles[i].update(mouse.x, mouse.y, mouse.active, width, height);
        particles[i].draw(ctx);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    />
  );
};

export default AntigravityCanvas;
