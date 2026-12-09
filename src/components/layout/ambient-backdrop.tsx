import type { CSSProperties } from "react";

/** SVG stop colors read theme tokens (presentation attributes can't use var()). */
const stop = (token: string, opacity?: number): CSSProperties => ({
  stopColor: `var(${token})`,
  ...(opacity === undefined ? {} : { stopOpacity: opacity }),
});

/**
 * The "room" behind the glass, mirroring the Avanti Hub app:
 *  • Glass (light): a warm, heavily blurred interior — pure CSS gradients.
 *  • Dark glass: an obsidian sphere with brushed-silver ribbons.
 *
 * Fixed behind everything and `display:none` unless <html data-glass="on">,
 * so the flat Light/Dark themes pay nothing for it. Server-rendered, static,
 * decorative only.
 */
export function AmbientBackdrop() {
  return (
    <div aria-hidden="true" className="ambient-backdrop">
      <div className="ambient-warm" />

      <div className="ambient-obsidian">
        <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" focusable="false">
          <defs>
            <radialGradient id="amb-sphere" cx=".34" cy=".3" r=".75">
              <stop offset="0" style={stop("--rib-sphere-1")} />
              <stop offset=".45" style={stop("--rib-sphere-2")} />
              <stop offset="1" style={stop("--rib-sphere-3")} />
            </radialGradient>
            <radialGradient id="amb-sphere-2" cx=".6" cy=".25" r=".8">
              <stop offset="0" style={stop("--rib-sphere-4")} />
              <stop offset="1" style={stop("--rib-sphere-5")} />
            </radialGradient>
            <linearGradient id="amb-ribbon" x1="0" y1="0" x2="1" y2=".25">
              <stop offset="0" style={stop("--rib-1")} />
              <stop offset=".3" style={stop("--rib-2")} />
              <stop offset=".55" style={stop("--rib-3")} />
              <stop offset=".78" style={stop("--rib-4")} />
              <stop offset="1" style={stop("--rib-5")} />
            </linearGradient>
            <linearGradient id="amb-ribbon-2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" style={stop("--rib-6")} />
              <stop offset=".5" style={stop("--rib-7")} />
              <stop offset="1" style={stop("--rib-8")} />
            </linearGradient>
            <linearGradient id="amb-edge" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" style={stop("--rib-edge", 0)} />
              <stop offset=".45" style={stop("--rib-edge", 0.45)} />
              <stop offset=".75" style={stop("--rib-edge", 0.18)} />
              <stop offset="1" style={stop("--rib-edge", 0)} />
            </linearGradient>
            <filter id="amb-soft" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>

          {/* Sphere, top right */}
          <circle cx="1470" cy="150" r="430" fill="url(#amb-sphere)" />
          <circle
            cx="1470"
            cy="150"
            r="430"
            fill="none"
            strokeWidth="1.5"
            style={{ stroke: "var(--rib-edge)", strokeOpacity: 0.07 }}
          />

          {/* Upper ribbon */}
          <path
            filter="url(#amb-soft)"
            fill="url(#amb-ribbon)"
            opacity=".92"
            d="M-120,600 C260,400 620,660 980,480 S1480,240 1760,320 L1760,500 C1500,420 1300,640 1000,660 S360,620 -120,800 Z"
          />
          <path
            fill="none"
            stroke="url(#amb-edge)"
            strokeWidth="2"
            d="M-120,600 C260,400 620,660 980,480 S1480,240 1760,320"
          />

          {/* Lower ribbon + small sphere, bottom left */}
          <path
            filter="url(#amb-soft)"
            fill="url(#amb-ribbon-2)"
            opacity=".9"
            d="M-120,900 C320,760 700,920 1100,790 S1500,700 1760,730 L1760,820 C1460,800 1220,890 1000,915 S420,920 -120,1010 Z"
          />
          <path
            fill="none"
            stroke="url(#amb-edge)"
            strokeWidth="1.5"
            opacity=".7"
            d="M-120,900 C320,760 700,920 1100,790 S1500,700 1760,730"
          />
          <circle cx="90" cy="1010" r="250" fill="url(#amb-sphere-2)" />
        </svg>

        {/* Faint electric-blue ambience drifting behind the glass */}
        <div className="ambient-glow animate-mesh-drift [--drift-duration:38s]" />
      </div>
    </div>
  );
}
