import { useEffect, useRef } from 'react';

const TOTAL_FRAMES = 64;
const LERP_FACTOR = 0.26;
const DEADZONE_RATIO = 0.12;

function lerpAngle(current: number, target: number, t: number): number {
  let diff = target - current;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * t;
}

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

    // Preload center + 64 directional frames
    const centerImg = new Image();
    centerImg.src = '/frames/center.webp';

    const frames: HTMLImageElement[] = Array.from({ length: TOTAL_FRAMES }, (_, i) => {
      const img = new Image();
      const idx = String(i).padStart(2, '0');
      img.src = `/frames/frame_${idx}.webp`;
      return img;
    });

    let mouseX = window.innerWidth * 0.55;
    let mouseY = window.innerHeight * 0.35;
    let hasMoved = false;
    let currentAngle = 0;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawCover = (img: HTMLImageElement) => {
      if (!img.complete || img.naturalWidth === 0) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      ctx.clearRect(0, 0, vw, vh);

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const viewRatio = vw / vh;

      let drawW: number;
      let drawH: number;
      if (viewRatio > imgRatio) {
        drawW = vw;
        drawH = vw / imgRatio;
      } else {
        drawH = vh;
        drawW = vh * imgRatio;
      }

      // Position character centered / slightly right so bottom-left typography never crowds the face
      const offsetX = vw >= 768 ? (vw - drawW) * 0.5 + vw * 0.08 : (vw - drawW) * 0.5;
      const offsetY = (vh - drawH) * 0.35;

      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      hasMoved = true;
    };

    const render = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (reducedMotion || isTouch || !hasMoved) {
        drawCover(centerImg);
        if (!reducedMotion && !isTouch) {
          rafId = requestAnimationFrame(render);
        }
        return;
      }

      // Face center in viewport coordinates
      const faceCenterX = vw >= 768 ? vw * 0.58 : vw * 0.5;
      const faceCenterY = vh * 0.34;

      const dx = mouseX - faceCenterX;
      const dy = mouseY - faceCenterY;
      const dist = Math.hypot(dx, dy);
      const deadzone = Math.min(vw, vh) * DEADZONE_RATIO;

      if (dist < deadzone) {
        drawCover(centerImg);
      } else {
        const targetAngle = Math.atan2(dy, dx);
        currentAngle = lerpAngle(currentAngle, targetAngle, LERP_FACTOR);

        // Normalize to [0, 2π)
        let norm = currentAngle % (Math.PI * 2);
        if (norm < 0) norm += Math.PI * 2;

        const frameIndex = Math.round((norm / (Math.PI * 2)) * TOTAL_FRAMES) % TOTAL_FRAMES;
        const frame = frames[frameIndex];
        drawCover(frame && frame.complete ? frame : centerImg);
      }

      rafId = requestAnimationFrame(render);
    };

    resize();
    centerImg.onload = () => {
      if (reducedMotion || isTouch) drawCover(centerImg);
    };

    window.addEventListener('resize', resize);
    if (!reducedMotion && !isTouch) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D portrait of Frame Feature founder"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100vw',
        height: '100vh',
        display: 'block',
        backgroundColor: 'transparent',
      }}
    />
  );
}
