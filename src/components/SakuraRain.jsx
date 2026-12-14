import { useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";

const LIGHT_PALETTES = [
  { base: "#FFE4F0", tip: "#F472B6", stroke: "rgba(219, 39, 119, 0.20)" },
  { base: "#FFD6E8", tip: "#FB7185", stroke: "rgba(225, 29, 72, 0.16)" },
  { base: "#FCE7F3", tip: "#EC4899", stroke: "rgba(190, 24, 93, 0.18)" },
  { base: "#F5D0FE", tip: "#E879F9", stroke: "rgba(162, 28, 175, 0.14)" },
];

const DARK_PALETTES = [
  { base: "#FFF1F5", tip: "#F9A8D4", stroke: "rgba(251, 207, 232, 0.34)" },
  { base: "#FCE7F3", tip: "#F472B6", stroke: "rgba(249, 168, 212, 0.28)" },
  { base: "#FFE4E6", tip: "#FDA4AF", stroke: "rgba(253, 164, 175, 0.26)" },
  { base: "#FAE8FF", tip: "#F0ABFC", stroke: "rgba(240, 171, 252, 0.24)" },
];

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function getViewportProfile(width, height, reducedMotion) {
  const isCompact = width < 640;
  const sizeScale = clamp(0.68 + (width - 360) / 2000, 0.68, 1);
  const driftScale = clamp(width / 960, 0.42, 1);
  const fallScale = clamp(0.78 + (width - 360) / 2800, 0.78, 1);
  const opacityScale = isCompact ? 0.9 : 1;

  const baseCount = isCompact
    ? clamp(Math.round((width * height) / 17000), 18, 26)
    : clamp(Math.round((width * height) / 38000), 22, 46);

  const targetCount = reducedMotion
    ? Math.max(8, Math.round(baseCount * 0.45))
    : baseCount;

  return {
    isCompact,
    sizeScale,
    driftScale,
    fallScale,
    opacityScale,
    targetCount,
  };
}

function createPetal(width, height, profile, randomY = false) {
  const depth = 0.35 + Math.random() * 0.65;
  const size = (6.5 + depth * 8.5 + Math.random() * 1.5) * profile.sizeScale;

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -size * 2 - Math.random() * 48,
    size,
    depth,
    vy: (30 + depth * 46 + Math.random() * 16) * profile.fallScale,
    vx: (10 + depth * 18 + Math.random() * 12) * profile.driftScale,
    breezeVx: 0,
    breezeVy: 0,
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 1.0 + Math.random() * 1.3,
    swayAmp: (12 + depth * 22) * profile.driftScale,
    angle: Math.random() * Math.PI * 2,
    spinSpeed: (Math.random() - 0.5) * 1.4,
    flipPhase: Math.random() * Math.PI * 2,
    flipSpeed: 1.2 + Math.random() * 1.6,
    opacity: (0.38 + depth * 0.46) * profile.opacityScale,
    paletteIndex: Math.floor(Math.random() * LIGHT_PALETTES.length),
  };
}

function drawPetal(ctx, petal, palettes) {
  const s = petal.size;
  const palette = palettes[petal.paletteIndex];
  const scaleY = Math.cos(petal.flipPhase);
  const scaleX = 0.86 + 0.14 * Math.sin(petal.flipPhase * 0.7);

  ctx.save();
  ctx.translate(petal.x, petal.y);
  ctx.rotate(petal.angle);
  ctx.scale(scaleX, scaleY);

  const grad = ctx.createLinearGradient(0, s * 0.65, 0, -s * 0.6);
  grad.addColorStop(0, palette.base);
  grad.addColorStop(1, palette.tip);

  ctx.beginPath();
  ctx.moveTo(0, s * 0.65);
  ctx.bezierCurveTo(-s * 0.62, s * 0.25, -s * 0.68, -s * 0.32, -s * 0.26, -s * 0.56);
  ctx.quadraticCurveTo(-s * 0.1, -s * 0.64, 0, -s * 0.34);
  ctx.quadraticCurveTo(s * 0.1, -s * 0.64, s * 0.26, -s * 0.56);
  ctx.bezierCurveTo(s * 0.68, -s * 0.32, s * 0.62, s * 0.25, 0, s * 0.65);
  ctx.closePath();

  ctx.fillStyle = grad;
  ctx.fill();

  ctx.lineWidth = 0.7;
  ctx.strokeStyle = palette.stroke;
  ctx.stroke();

  if (petal.depth > 0.62) {
    ctx.beginPath();
    ctx.moveTo(0, s * 0.45);
    ctx.quadraticCurveTo(s * 0.04, s * 0.05, 0, -s * 0.22);
    ctx.lineWidth = 0.55;
    ctx.strokeStyle = palette.stroke;
    ctx.stroke();
  }

  ctx.restore();
}

function SakuraRain({ enabled = true }) {
  const canvasRef = useRef(null);
  const { darkMode } = useTheme();
  const darkModeRef = useRef(darkMode);

  useEffect(() => {
    darkModeRef.current = darkMode;
  }, [darkMode]);

  useEffect(() => {
    if (!enabled) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let profile = null;

    const measureCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const nextWidth = Math.max(
        1,
        Math.round(rect.width || document.documentElement.clientWidth || window.innerWidth)
      );
      const nextHeight = Math.max(
        1,
        Math.round(rect.height || document.documentElement.clientHeight || window.innerHeight)
      );
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

      const prevWidth = width;
      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;

      const backingWidth = Math.floor(width * dpr);
      const backingHeight = Math.floor(height * dpr);
      if (canvas.width !== backingWidth || canvas.height !== backingHeight) {
        canvas.width = backingWidth;
        canvas.height = backingHeight;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      profile = getViewportProfile(width, height, reducedMotion);

      return prevWidth;
    };

    measureCanvas();

    let petals = Array.from({ length: profile.targetCount }, () =>
      createPetal(width, height, profile, true)
    );
    let lastProfileWidth = width;
    let lastIsCompact = profile.isCompact;

    const handleResize = () => {
      const prevWidth = measureCanvas();
      const crossedBreakpoint = profile.isCompact !== lastIsCompact;
      const cumulativeWidthShift =
        lastProfileWidth > 0 && Math.abs(width - lastProfileWidth) / lastProfileWidth > 0.12;

      if (crossedBreakpoint || cumulativeWidthShift) {
        lastProfileWidth = width;
        lastIsCompact = profile.isCompact;
        petals = Array.from({ length: profile.targetCount }, () =>
          createPetal(width, height, profile, true)
        );
        return;
      }

      if (prevWidth > 0 && prevWidth !== width) {
        const ratio = width / prevWidth;
        for (let i = 0; i < petals.length; i++) {
          petals[i].x *= ratio;
        }
      }

      if (petals.length < profile.targetCount) {
        while (petals.length < profile.targetCount) {
          petals.push(createPetal(width, height, profile, true));
        }
      } else if (petals.length > profile.targetCount) {
        petals.length = profile.targetCount;
      }
    };

    const handleMotionChange = (e) => {
      reducedMotion = e.matches;
      profile = getViewportProfile(width, height, reducedMotion);
      petals = Array.from({ length: profile.targetCount }, () =>
        createPetal(width, height, profile, true)
      );
    };

    // Subtle localized air current (safe for both mouse and touch)
    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      lastX: null,
      lastY: null,
      touchActive: false,
    };

    const resetPointerTrack = () => {
      pointer.lastX = null;
      pointer.lastY = null;
      pointer.touchActive = false;
    };

    const handlePointerDown = (e) => {
      if (e.pointerType !== "mouse") {
        pointer.touchActive = true;
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.lastX = e.clientX;
        pointer.lastY = e.clientY;
      }
    };

    const handlePointerMove = (e) => {
      if (reducedMotion) return;
      if (e.pointerType !== "mouse" && !pointer.touchActive) return;

      if (pointer.lastX !== null && pointer.lastY !== null) {
        pointer.vx = clamp((e.clientX - pointer.lastX) * 1.4, -45, 45);
        pointer.vy = clamp((e.clientY - pointer.lastY) * 1.4, -45, 45);
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.lastX = e.clientX;
      pointer.lastY = e.clientY;
    };

    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        lastTime = performance.now();
      }
    };

    const render = (now) => {
      rafId = requestAnimationFrame(render);
      if (document.hidden) return;

      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(rawDt, 0.05);
      const speedScale = reducedMotion ? 0.55 : 1;
      elapsed += dt * speedScale;

      ctx.clearRect(0, 0, width, height);

      const globalWind =
        (Math.sin(elapsed * 0.35) * 16 + Math.sin(elapsed * 0.14 + 1.3) * 12 + 14) *
        profile.driftScale *
        speedScale;

      const palettes = darkModeRef.current ? DARK_PALETTES : LIGHT_PALETTES;
      const pointerSpeedSq = pointer.vx * pointer.vx + pointer.vy * pointer.vy;
      const wakeRadiusSq = profile.isCompact ? 4900 : 8100;

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];

        if (pointerSpeedSq > 4) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < wakeRadiusSq) {
            const influence = (1 - distSq / wakeRadiusSq) * 0.16 * p.depth;
            p.breezeVx = clamp(p.breezeVx + pointer.vx * influence, -50, 50);
            p.breezeVy = clamp(p.breezeVy + pointer.vy * influence, -32, 32);
          }
        }

        p.breezeVx *= Math.pow(0.2, dt);
        p.breezeVy *= Math.pow(0.2, dt);

        p.swayPhase += p.swaySpeed * dt * speedScale;
        p.angle += p.spinSpeed * dt * speedScale;
        p.flipPhase += p.flipSpeed * dt * speedScale;

        const swayOffset = Math.sin(p.swayPhase) * p.swayAmp;
        p.x += (p.vx * speedScale + globalWind * p.depth + swayOffset + p.breezeVx) * dt;
        p.y += (p.vy * speedScale + p.breezeVy) * dt;

        const margin = p.size * 3;
        if (p.x > width + margin) {
          p.x = -margin;
        } else if (p.x < -margin) {
          p.x = width + margin;
        }

        if (p.y > height + margin) {
          petals[i] = createPetal(width, height, profile, false);
          continue;
        }

        const topFade = clamp((p.y + p.size) / 48, 0, 1);
        const bottomFade = clamp((height - p.y + p.size) / 64, 0, 1);
        ctx.globalAlpha = p.opacity * topFade * bottomFade;
        drawPetal(ctx, p, palettes);
      }

      ctx.globalAlpha = 1;
      const pointerDecay = Math.pow(0.001, dt);
      pointer.vx *= pointerDecay;
      pointer.vy *= pointerDecay;
    };

    rafId = requestAnimationFrame(render);

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(handleResize) : null;
    if (resizeObserver) resizeObserver.observe(canvas);

    window.addEventListener("resize", handleResize);
    window.visualViewport?.addEventListener("resize", handleResize);
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", resetPointerTrack, { passive: true });
    window.addEventListener("pointercancel", resetPointerTrack, { passive: true });
    document.documentElement.addEventListener("mouseleave", resetPointerTrack);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", handleResize);
      window.visualViewport?.removeEventListener("resize", handleResize);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", resetPointerTrack);
      window.removeEventListener("pointercancel", resetPointerTrack);
      document.documentElement.removeEventListener("mouseleave", resetPointerTrack);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full z-30 pointer-events-none select-none"
    />
  );
}

export default SakuraRain;
