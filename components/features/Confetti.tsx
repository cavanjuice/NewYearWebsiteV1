"use client";

import { useEffect, useRef } from "react";


class Particle {
  x: number;
  y: number;
  speedX: number;
  speedY: number;
  color: string;
  size: number;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  colors: string[];

  constructor(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, colors: string[]) {
    this.canvas = canvas;
    this.ctx = ctx;
    this.colors = colors;
    this.x = canvas.width / 2;
    this.y = canvas.height / 2;
    this.speedX = (Math.random() - 0.5) * 15;
    this.speedY = (Math.random() - 0.5) * 15;
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.size = Math.random() * 5 + 2;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.size *= 0.95; // Shrink
  }

  draw() {
    this.ctx.fillStyle = this.color;
    this.ctx.beginPath();
    this.ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    this.ctx.fill();
  }
}

export function Confetti() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Particle[] = [];
    const colors = ["#D4AF37", "#F5E6BE", "#FFFFFF"]; // Gold, Champagne, White

    

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.size *= 0.95; // Shrink
      }

      draw() {
        ctx!.fillStyle = this.color;
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    // Create explosion
    for (let i = 0; i < 100; i++) {
      particles.push(new Particle(canvas, ctx, colors));
    }

    function animate() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        // Remove tiny particles
        if (particles[i].size <= 0.2) {
            particles.splice(i, 1);
            i--;
        }
      }
      if (particles.length > 0) {
        requestAnimationFrame(animate);
      }
    }

    animate();

    // Cleanup
    const handleResize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);

  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 z-[100] pointer-events-none"
    />
  );
}
