import { useEffect, useRef } from 'react';

interface PixelTile {
  gx: number;
  gy: number;
  phase: number;
  tone: 'navy' | 'violet' | 'lavender' | 'ice';
  baseElevation: number;
}

/**
 * Interactive high-DPI HTML5 canvas creating a sculptural pixel-paving mosaic.
 * Subtle waves ripple continuously across the grid and lift smoothly toward the pointer.
 */
export function PixelHeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;

    // Curated architectural 8x8 pixel composition evoking "paving" stepping stones into impact
    const cols = 8;
    const rows = 8;
    const tiles: PixelTile[] = [];

    for (let gy = 0; gy < rows; gy++) {
      for (let gx = 0; gx < cols; gx++) {
        const distFromDiag = Math.abs(gx + gy - (cols - 1));
        const cornerWeight = (gx / (cols - 1)) * 0.6 + ((rows - 1 - gy) / (rows - 1)) * 0.4;
        let tone: PixelTile['tone'] = 'navy';

        // Intentional diagonal pixel rhythm forming a stepped rising path
        if ((gx === 6 && gy === 1) || (gx === 5 && gy === 2) || (gx === 7 && gy === 0)) {
          tone = 'ice';
        } else if (
          distFromDiag <= 1 &&
          gx + gy >= 4 &&
          (gx * 3 + gy * 5) % 4 !== 0
        ) {
          tone = 'violet';
        } else if (
          (gx >= 3 && gy <= 4 && (gx + gy) % 3 === 0) ||
          (gx === 2 && gy === 5) ||
          (gx === 4 && gy === 3)
        ) {
          tone = 'lavender';
        } else if (cornerWeight > 0.72 && (gx + gy) % 2 === 0) {
          tone = 'violet';
        }

        tiles.push({
          gx,
          gy,
          phase: gx * 0.55 + gy * 0.42,
          tone,
          baseElevation:
            tone === 'ice' ? 18 : tone === 'violet' ? 11 : tone === 'lavender' ? 7 : 0,
        });
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const drawRoundedTile = (
      x: number,
      y: number,
      size: number,
      radius: number,
      fill: string | CanvasGradient,
      stroke?: string,
    ) => {
      ctx.beginPath();
      ctx.roundRect(x, y, size, size, radius);
      ctx.fillStyle = fill;
      ctx.fill();
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const renderFrame = (time: number) => {
      const t = prefersReducedMotion ? 0 : time * 0.0012;
      ctx.clearRect(0, 0, width, height);

      // Soft ambient violet backlight pool behind the sculptural grid
      const glow = ctx.createRadialGradient(
        width * 0.62,
        height * 0.34,
        width * 0.04,
        width * 0.56,
        height * 0.44,
        Math.max(width, height) * 0.62,
      );
      glow.addColorStop(0, 'rgba(124, 58, 237, 0.34)');
      glow.addColorStop(0.5, 'rgba(67, 56, 202, 0.14)');
      glow.addColorStop(1, 'rgba(6, 10, 24, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const gridArea = Math.min(width, height) * 0.78;
      const gap = gridArea * 0.024;
      const tileSize = (gridArea - gap * (cols - 1)) / cols;
      const startX = (width - gridArea) / 2;
      const startY = (height - gridArea) / 2 + 8;

      // Subtle architectural outer crosshair guides
      ctx.strokeStyle = 'rgba(203, 213, 255, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(startX - 18, startY - 18, gridArea + 36, gridArea + 36, 18);
      ctx.stroke();

      // Corner pixel markers
      ctx.fillStyle = 'rgba(157, 107, 255, 0.55)';
      ctx.fillRect(startX - 21, startY - 21, 6, 6);
      ctx.fillRect(startX + gridArea + 15, startY + gridArea + 15, 6, 6);

      // Painter's order from back (top-left) to front (bottom-right)
      for (const tile of tiles) {
        const cx = startX + tile.gx * (tileSize + gap) + tileSize / 2;
        const cy = startY + tile.gy * (tileSize + gap) + tileSize / 2;

        // Smooth ripple motion
        const wave = Math.sin(t * 1.45 - tile.phase) * 0.5 + 0.5;
        let lift = tile.baseElevation + wave * (tile.tone === 'navy' ? 4 : 9);

        // Pointer magnetic elevation
        if (pointerRef.current.active) {
          const dx = cx - pointerRef.current.x;
          const dy = cy - pointerRef.current.y;
          const dist = Math.hypot(dx, dy);
          const influenceRadius = tileSize * 3.1;
          if (dist < influenceRadius) {
            const factor = 1 - dist / influenceRadius;
            lift += factor * factor * 20;
          }
        }

        const x = startX + tile.gx * (tileSize + gap) - lift * 0.14;
        const y = startY + tile.gy * (tileSize + gap) - lift * 0.58;
        const radius = Math.max(4, tileSize * 0.14);

        // Extruded depth plinth for elevated tiles
        if (lift > 3) {
          ctx.fillStyle =
            tile.tone === 'ice'
              ? 'rgba(124, 58, 237, 0.38)'
              : tile.tone === 'violet'
                ? 'rgba(76, 29, 149, 0.45)'
                : 'rgba(15, 23, 52, 0.65)';
          ctx.beginPath();
          ctx.roundRect(x + lift * 0.14, y + lift * 0.58 + 3, tileSize, tileSize, radius);
          ctx.fill();
        }

        // Top tile surface gradient
        const grad = ctx.createLinearGradient(x, y, x + tileSize, y + tileSize);
        let stroke = 'rgba(203, 213, 255, 0.08)';

        if (tile.tone === 'ice') {
          grad.addColorStop(0, '#FFFFFF');
          grad.addColorStop(1, '#DDD6FE');
          stroke = 'rgba(255, 255, 255, 0.7)';
        } else if (tile.tone === 'violet') {
          grad.addColorStop(0, '#9D6BFF');
          grad.addColorStop(1, '#6D28D9');
          stroke = 'rgba(216, 180, 254, 0.45)';
        } else if (tile.tone === 'lavender') {
          grad.addColorStop(0, 'rgba(124, 58, 237, 0.46)');
          grad.addColorStop(1, 'rgba(30, 27, 75, 0.85)');
          stroke = 'rgba(167, 139, 250, 0.28)';
        } else {
          grad.addColorStop(0, '#121B36');
          grad.addColorStop(1, '#0B1124');
          stroke = 'rgba(203, 213, 255, 0.08)';
        }

        drawRoundedTile(x, y, tileSize, radius, grad, stroke);

        // Subtle inner highlight square on hero accent pixels
        if (tile.tone === 'ice' || (tile.tone === 'violet' && lift > 16)) {
          const inset = tileSize * 0.24;
          ctx.strokeStyle =
            tile.tone === 'ice'
              ? 'rgba(109, 40, 217, 0.24)'
              : 'rgba(255, 255, 255, 0.25)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(
            x + inset,
            y + inset,
            tileSize - inset * 2,
            tileSize - inset * 2,
            Math.max(2, radius * 0.5),
          );
          ctx.stroke();
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <div className="relative w-full h-[360px] sm:h-[420px] lg:h-[520px] rounded-2xl bg-[#090F22]/70 border border-[rgba(203,213,255,0.1)] overflow-hidden">
      <canvas
        ref={canvasRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label="Interactive geometric pixel paving sculpture representing PixelPave"
        role="img"
        className="block w-full h-full cursor-crosshair"
      />
      <div className="pointer-events-none absolute bottom-5 left-6 right-6 flex items-center justify-between text-xs text-[#9AA8C7] font-mono tabular-nums">
        <span>PixelPave · Modular Grid</span>
        <span>Move pointer to lift tiles</span>
      </div>
    </div>
  );
}
