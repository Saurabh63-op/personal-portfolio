import { useEffect, useRef } from "react";

export function Particles() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let raf = 0;
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Warm champagne and soft golden colors for a cinematic noir feel
    const colors = [
      "rgba(229, 208, 179, 0.2)",
      "rgba(229, 208, 179, 0.4)",
      "rgba(191, 162, 131, 0.3)",
      "rgba(255, 255, 255, 0.15)",
    ];
    
    const N = Math.min(80, Math.floor((window.innerWidth * window.innerHeight) / 20000));
    const ps = Array.from({ length: N }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.15, // extremely slow drifting
      vy: -Math.random() * 0.2 - 0.05, // drifting upwards
      r: Math.random() * 1.0 + 0.3, // very tiny size
      c: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.5 + 0.1,
      fadeSpeed: 0.002 + Math.random() * 0.003,
      growing: Math.random() > 0.5,
    }));

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        p.x += p.vx;
        p.y += p.vy;

        // Reset particle if it drifts off top or sides
        if (p.y < 0) {
          p.y = canvas.height;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;

        // Organic pulse/shimmer
        if (p.growing) {
          p.alpha += p.fadeSpeed;
          if (p.alpha >= 0.7) p.growing = false;
        } else {
          p.alpha -= p.fadeSpeed;
          if (p.alpha <= 0.1) p.growing = true;
        }

        ctx.beginPath();
        ctx.fillStyle = p.c;
        ctx.globalAlpha = p.alpha;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1.0; // reset
      raf = requestAnimationFrame(tick);
    };

    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-0 opacity-80" />;
}

