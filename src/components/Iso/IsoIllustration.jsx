import React from "react";

/**
 * Reusable animated isometric technical schematics for the POT™ Academy.
 * Palette: Deep Navy (#040327), Brand Teal (#0a8bb7), Cyan (#5fdcef),
 * Mint (#7CB59A), Terracotta (#DF7C64).
 */
export default function IsoIllustration({ variant }) {
  switch (variant) {
    /* HERO: Isometric 360° Architecture Contrast (Ticket Trap vs. Empirical Stack Truth) */
    case "hero-360":
      return (
        <svg viewBox="0 0 860 320" className="iso-hero-svg" role="img" aria-label="Isometric comparison showing Ticket Checking versus Product Owner in Test 360° Full-Stack Exploration">
          <defs>
            <linearGradient id="heroBgGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="55%" stopColor="#f0f9ff" />
              <stop offset="100%" stopColor="#e0f2fe" />
            </linearGradient>
            <linearGradient id="beam360" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5fdcef" stopOpacity="0.05" />
              <stop offset="50%" stopColor="#0a8bb7" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#5fdcef" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* Architectural Blueprint Frame */}
          <rect x="2" y="2" width="856" height="316" rx="16" fill="url(#heroBgGrad)" stroke="#cbe7f0" strokeWidth="1.5" />

          {/* Subtle Isometric Grid Lines */}
          <g stroke="#e2e8f0" strokeWidth="1" opacity="0.7">
            <line x1="60" y1="260" x2="360" y2="90" />
            <line x1="160" y1="290" x2="460" y2="120" />
            <line x1="440" y1="280" x2="780" y2="90" />
            <line x1="540" y1="300" x2="830" y2="135" />
          </g>

          {/* ================= LEFT ZONE: LEGACY TICKET CHECKING ================= */}
          <g>
            {/* Zone Pill */}
            <rect x="44" y="26" width="215" height="26" rx="13" fill="#fff1f2" stroke="#fecdd3" />
            <circle cx="60" cy="39" r="4" fill="#DF7C64" />
            <text x="72" y="43" fill="#9f1239" fontSize="11" fontWeight="700" letterSpacing="0.06em">
              ISOLATED TICKET CHECKING
            </text>

            {/* Uninspected Hidden DB & API Below (Dimmed & Fractured) */}
            <g opacity="0.55">
              <polygon points="185,220 265,245 185,270 105,245" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />
              <text x="163" y="249" fill="#64748b" fontSize="10" fontWeight="700">DB (BLIND)</text>
              {/* Broken Wire */}
              <line x1="185" y1="182" x2="185" y2="202" stroke="#DF7C64" strokeWidth="2" />
              <line x1="179" y1="205" x2="191" y2="213" stroke="#DF7C64" strokeWidth="2" />
              <line x1="191" y1="205" x2="179" y2="213" stroke="#DF7C64" strokeWidth="2" />
            </g>

            {/* Surface UI Card Only */}
            <polygon points="185,112 275,142 185,172 95,142" fill="#ffffff" stroke="#64748b" strokeWidth="1.6" />
            <polygon points="95,142 185,172 185,182 95,152" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.6" />
            <polygon points="275,142 185,172 185,182 275,152" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.6" />
            <text x="155" y="146" fill="#334155" fontSize="11" fontWeight="700">JIRA AC UI</text>

            {/* Floating Rubber Stamp Badge */}
            <g className="iso-float-slow">
              <rect x="215" y="76" width="88" height="28" rx="6" fill="#ffffff" stroke="#DF7C64" strokeWidth="1.6" />
              <text x="228" y="94" fill="#be123c" fontSize="11" fontWeight="800">PASS / FAIL</text>
            </g>

            <text x="46" y="294" fill="#64748b" fontSize="12" fontWeight="600">
              Confirms surface bullets; blind to silent data corruption.
            </text>
          </g>

          {/* Center Architectural Divider */}
          <line x1="368" y1="28" x2="368" y2="292" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="5 5" />
          <circle cx="368" cy="160" r="16" fill="#040327" />
          <polyline points="364,154 372,160 364,166" fill="none" stroke="#5fdcef" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

          {/* ================= RIGHT ZONE: POT™ TESTING 360° ================= */}
          <g>
            {/* Zone Pill */}
            <rect x="404" y="26" width="265" height="26" rx="13" fill="#040327" />
            <circle cx="420" cy="39" r="4" fill="#5fdcef" className="iso-pulse-1" />
            <text x="432" y="43" fill="#ffffff" fontSize="11" fontWeight="700" letterSpacing="0.06em">
              POT™ TESTING 360° RUNTIME TRUTH
            </text>

            {/* 3-Tier Live Stack: Database (Bottom) */}
            <polygon points="545,212 645,242 545,272 445,242" fill="#e0f2fe" stroke="#0a8bb7" strokeWidth="1.8" />
            <polygon points="445,242 545,272 545,282 445,252" fill="#bae6fd" stroke="#0a8bb7" strokeWidth="1.8" />
            <polygon points="645,242 545,272 545,282 645,252" fill="#7dd3fc" stroke="#0a8bb7" strokeWidth="1.8" />
            <text x="515" y="246" fill="#040327" fontSize="11" fontWeight="800">SQL / DB STATE</text>

            {/* 3-Tier Live Stack: API & Network Seam (Middle) */}
            <polygon points="545,152 645,182 545,212 445,182" fill="#f0fdfa" stroke="#0a8bb7" strokeWidth="1.8" />
            <polygon points="445,182 545,212 545,221 445,191" fill="#ccfbf1" stroke="#0a8bb7" strokeWidth="1.8" />
            <polygon points="645,182 545,212 545,221 645,191" fill="#99f6e4" stroke="#0a8bb7" strokeWidth="1.8" />
            <text x="512" y="186" fill="#040327" fontSize="11" fontWeight="800">API & PAYLOADS</text>

            {/* 3-Tier Live Stack: UI & Session Layer (Top) */}
            <polygon points="545,92 645,122 545,152 445,122" fill="#ffffff" stroke="#040327" strokeWidth="1.8" />
            <polygon points="445,122 545,152 545,161 445,131" fill="#e2e8f0" stroke="#040327" strokeWidth="1.8" />
            <polygon points="645,122 545,152 545,161 645,131" fill="#cbd5e1" stroke="#040327" strokeWidth="1.8" />
            <text x="514" y="126" fill="#040327" fontSize="11" fontWeight="800">UI & DOM FLOW</text>

            {/* Vertical 360° Telemetry Spine */}
            <line x1="545" y1="122" x2="545" y2="242" stroke="#0a8bb7" strokeWidth="2" strokeDasharray="4 4" className="iso-flow-line" />
            <circle cx="545" cy="122" r="5" fill="#0a8bb7" className="iso-pulse-1" />
            <circle cx="545" cy="182" r="5" fill="#0a8bb7" className="iso-pulse-2" />
            <circle cx="545" cy="242" r="5" fill="#0a8bb7" className="iso-pulse-3" />

            {/* Moving Scanner Plane across all 3 layers */}
            <polygon points="545,86 655,119 545,152 435,119" fill="url(#beam360)" className="iso-hero-scanner" />

            {/* Live Check Case Output Artifact Card (Right) */}
            <g className="iso-float-fast">
              <rect x="676" y="102" width="152" height="112" rx="10" fill="#040327" stroke="#0a8bb7" strokeWidth="1.5" />
              <circle cx="692" cy="118" r="4" fill="#7CB59A" />
              <text x="703" y="122" fill="#5fdcef" fontSize="10" fontWeight="700">LIVING CHECK CASE</text>
              <line x1="690" y1="133" x2="812" y2="133" stroke="#1e293b" strokeWidth="1" />
              <text x="690" y="150" fill="#e2e8f0" fontSize="10" fontFamily="monospace">1. Click Save</text>
              <text x="690" y="167" fill="#5fdcef" fontSize="10" fontFamily="monospace">=&gt; UI Toast OK</text>
              <text x="690" y="183" fill="#7CB59A" fontSize="10" fontFamily="monospace">=&gt; POST 200 OK</text>
              <text x="690" y="199" fill="#fde047" fontSize="10" fontFamily="monospace">=&gt; DB row = 1</text>
            </g>

            {/* Connector from Stack to Check Case */}
            <line x1="645" y1="160" x2="676" y2="160" stroke="#0a8bb7" strokeWidth="2" strokeDasharray="3 3" className="iso-flow-line" />

            <text x="404" y="294" fill="#040327" fontSize="12" fontWeight="600">
              Explores UI, API, and SQL together to author durable product truth.
            </text>
          </g>
        </svg>
      );

    /* 1. Whole Product Stack (UI -> API -> DB) */
    case "whole-product":
      return (
        <svg viewBox="0 0 280 150" className="iso-svg" aria-hidden="true">
          <defs>
            <linearGradient id="isoScanGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5fdcef" stopOpacity="0" />
              <stop offset="50%" stopColor="#0a8bb7" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#5fdcef" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points="140,95 215,115 140,135 65,115" fill="#e0f2fe" stroke="#0a8bb7" strokeWidth="1.5" />
          <polygon points="65,115 140,135 140,143 65,123" fill="#bae6fd" stroke="#0a8bb7" strokeWidth="1.5" />
          <polygon points="215,115 140,135 140,143 215,123" fill="#7dd3fc" stroke="#0a8bb7" strokeWidth="1.5" />

          <polygon points="140,62 215,82 140,102 65,82" fill="#f0fdfa" stroke="#0a8bb7" strokeWidth="1.5" />
          <polygon points="65,82 140,102 140,109 65,89" fill="#ccfbf1" stroke="#0a8bb7" strokeWidth="1.5" />
          <polygon points="215,82 140,102 140,109 215,89" fill="#99f6e4" stroke="#0a8bb7" strokeWidth="1.5" />

          <polygon points="140,28 215,48 140,68 65,48" fill="#ffffff" stroke="#040327" strokeWidth="1.6" />
          <polygon points="65,48 140,68 140,75 65,55" fill="#e2e8f0" stroke="#040327" strokeWidth="1.6" />
          <polygon points="215,48 140,68 140,75 215,55" fill="#cbd5e1" stroke="#040327" strokeWidth="1.6" />

          <circle cx="140" cy="48" r="4" fill="#0a8bb7" className="iso-pulse-1" />
          <circle cx="140" cy="82" r="4" fill="#0a8bb7" className="iso-pulse-2" />
          <circle cx="140" cy="115" r="4" fill="#0a8bb7" className="iso-pulse-3" />
          <line x1="140" y1="48" x2="140" y2="115" stroke="#0a8bb7" strokeWidth="1.5" strokeDasharray="3 3" className="iso-flow-line" />
          <polygon points="140,25 220,46 140,67 60,46" fill="url(#isoScanGrad)" className="iso-scanner" />
        </svg>
      );

    /* 2. Living Blueprints vs. Rotting Tests */
    case "living-blueprint":
      return (
        <svg viewBox="0 0 280 150" className="iso-svg" aria-hidden="true">
          <polygon points="140,26 230,68 140,126 50,68" fill="#f0f9ff" stroke="#0a8bb7" strokeWidth="1.6" />
          <polygon points="50,68 140,126 140,134 50,76" fill="#bae6fd" stroke="#0a8bb7" strokeWidth="1.6" />
          <polygon points="230,68 140,126 140,134 230,76" fill="#7dd3fc" stroke="#0a8bb7" strokeWidth="1.6" />
          <line x1="95" y1="47" x2="185" y2="97" stroke="#bae6fd" strokeWidth="1" />
          <line x1="185" y1="47" x2="95" y2="97" stroke="#bae6fd" strokeWidth="1" />
          <polyline
            points="92,68 122,54 152,72 184,58"
            fill="none"
            stroke="#040327"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="iso-draw-path"
          />
          <g className="iso-float-slow">
            <circle cx="92" cy="68" r="5" fill="#7CB59A" stroke="#040327" strokeWidth="1.4" />
            <circle cx="122" cy="54" r="5" fill="#5fdcef" stroke="#040327" strokeWidth="1.4" />
            <circle cx="152" cy="72" r="5" fill="#7CB59A" stroke="#040327" strokeWidth="1.4" />
            <circle cx="184" cy="58" r="6" fill="#0a8bb7" stroke="#040327" strokeWidth="1.4" />
          </g>
          <g className="iso-float-fast">
            <rect x="166" y="24" width="38" height="20" rx="4" fill="#ffffff" stroke="#0a8bb7" strokeWidth="1.5" />
            <polyline points="177,34 183,39 194,29" fill="none" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );

    /* 3. Advisory Reality vs. Gatekeeping */
    case "advisory-bridge":
      return (
        <svg viewBox="0 0 280 150" className="iso-svg" aria-hidden="true">
          <polygon points="75,55 125,75 75,95 25,75" fill="#ffffff" stroke="#040327" strokeWidth="1.5" />
          <polygon points="25,75 75,95 75,105 25,85" fill="#cbd5e1" stroke="#040327" strokeWidth="1.5" />
          <polygon points="125,75 75,95 75,105 125,85" fill="#94a3b8" stroke="#040327" strokeWidth="1.5" />

          <polygon points="205,55 255,75 205,95 155,75" fill="#ffffff" stroke="#040327" strokeWidth="1.5" />
          <polygon points="155,75 205,95 205,105 155,85" fill="#cbd5e1" stroke="#040327" strokeWidth="1.5" />
          <polygon points="255,75 205,95 205,105 255,85" fill="#94a3b8" stroke="#040327" strokeWidth="1.5" />

          <polygon points="140,62 175,75 140,88 105,75" fill="#e0f2fe" stroke="#0a8bb7" strokeWidth="1.5" />
          <circle cx="85" cy="75" r="4.5" fill="#0a8bb7" className="iso-packet-lr" />
          <circle cx="195" cy="75" r="4.5" fill="#7CB59A" className="iso-packet-rl" />

          <g className="iso-float-slow">
            <rect x="116" y="20" width="48" height="30" rx="4" fill="#040327" />
            <line x1="124" y1="30" x2="148" y2="30" stroke="#5fdcef" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="124" y1="38" x2="156" y2="38" stroke="#7CB59A" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </svg>
      );

    /* Compact Isometric Track Badges */
    case "track-foundations":
      return (
        <svg viewBox="0 0 64 64" className="iso-badge-svg" aria-hidden="true">
          <polygon points="32,10 54,22 32,34 10,22" fill="#e0f2fe" stroke="#0a8bb7" strokeWidth="2" />
          <polygon points="10,22 32,34 32,52 10,40" fill="#bae6fd" stroke="#0a8bb7" strokeWidth="2" />
          <polygon points="54,22 32,34 32,52 54,40" fill="#7dd3fc" stroke="#0a8bb7" strokeWidth="2" />
          <circle cx="32" cy="22" r="4" fill="#040327" className="iso-pulse-1" />
        </svg>
      );

    case "track-governance":
      return (
        <svg viewBox="0 0 64 64" className="iso-badge-svg" aria-hidden="true">
          <polygon points="32,8 52,18 52,36 32,54 12,36 12,18" fill="#f0fdfa" stroke="#0a8bb7" strokeWidth="2" />
          <polyline points="23,31 30,38 42,24" fill="none" stroke="#040327" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="iso-draw-path" />
        </svg>
      );

    case "track-checkcase":
      return (
        <svg viewBox="0 0 64 64" className="iso-badge-svg" aria-hidden="true">
          <g className="iso-float-slow">
            <polygon points="32,10 50,20 32,30 14,20" fill="#ffffff" stroke="#040327" strokeWidth="1.8" />
            <polygon points="14,20 32,30 32,48 14,38" fill="#e0f2fe" stroke="#040327" strokeWidth="1.8" />
            <polygon points="50,20 32,30 32,48 50,38" fill="#bae6fd" stroke="#040327" strokeWidth="1.8" />
          </g>
          <circle cx="32" cy="10" r="3.5" fill="#0a8bb7" className="iso-pulse-2" />
        </svg>
      );

    case "track-360":
      return (
        <svg viewBox="0 0 64 64" className="iso-badge-svg" aria-hidden="true">
          <ellipse cx="32" cy="32" rx="22" ry="11" fill="none" stroke="#0a8bb7" strokeWidth="2" />
          <ellipse cx="32" cy="32" rx="22" ry="11" fill="none" stroke="#5fdcef" strokeWidth="2" transform="rotate(60 32 32)" />
          <ellipse cx="32" cy="32" rx="22" ry="11" fill="none" stroke="#040327" strokeWidth="1.6" transform="rotate(-60 32 32)" />
          <circle cx="32" cy="32" r="4.5" fill="#0a8bb7" className="iso-pulse-1" />
        </svg>
      );

    case "track-reporting":
      return (
        <svg viewBox="0 0 64 64" className="iso-badge-svg" aria-hidden="true">
          <polygon points="32,12 52,22 32,32 12,22" fill="#fff1f2" stroke="#DF7C64" strokeWidth="2" />
          <line x1="20" y1="38" x2="44" y2="38" stroke="#040327" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="20" y1="46" x2="36" y2="46" stroke="#0a8bb7" strokeWidth="2.2" strokeLinecap="round" className="iso-draw-path" />
        </svg>
      );

    case "track-toolkits":
      return (
        <svg viewBox="0 0 64 64" className="iso-badge-svg" aria-hidden="true">
          <rect x="10" y="14" width="44" height="36" rx="6" fill="#040327" />
          <polyline points="20,27 27,32 20,37" fill="none" stroke="#5fdcef" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="31" y1="37" x2="43" y2="37" stroke="#7CB59A" strokeWidth="2.4" strokeLinecap="round" className="iso-blink" />
        </svg>
      );

    /* Consulting Tier 1: Anveshana (4-Week Intensive Diagnostic Lens) */
    case "anveshana-audit":
      return (
        <svg viewBox="0 0 280 150" className="iso-svg" aria-hidden="true">
          {/* Isometric System Platform */}
          <polygon points="140,34 226,74 140,124 54,74" fill="#f0f9ff" stroke="#0a8bb7" strokeWidth="1.6" />
          <polygon points="54,74 140,124 140,132 54,82" fill="#bae6fd" stroke="#0a8bb7" strokeWidth="1.6" />
          <polygon points="226,74 140,124 140,132 226,82" fill="#7dd3fc" stroke="#0a8bb7" strokeWidth="1.6" />

          {/* Internal Module Nodes */}
          <circle cx="112" cy="74" r="5" fill="#040327" />
          <circle cx="140" cy="60" r="5" fill="#0a8bb7" className="iso-pulse-1" />
          <circle cx="168" cy="74" r="5" fill="#7CB59A" className="iso-pulse-2" />
          <circle cx="140" cy="92" r="5" fill="#DF7C64" className="iso-pulse-3" />
          <line x1="112" y1="74" x2="140" y2="60" stroke="#0a8bb7" strokeWidth="1.5" />
          <line x1="140" y1="60" x2="168" y2="74" stroke="#0a8bb7" strokeWidth="1.5" />
          <line x1="112" y1="74" x2="140" y2="92" stroke="#0a8bb7" strokeWidth="1.5" />
          <line x1="168" y1="74" x2="140" y2="92" stroke="#0a8bb7" strokeWidth="1.5" />

          {/* Floating Diagnostic Loupe / 28-Day Sprint Badge */}
          <g className="iso-float-slow">
            <circle cx="140" cy="74" r="24" fill="none" stroke="#040327" strokeWidth="2.2" strokeDasharray="6 4" />
            <rect x="178" y="24" width="54" height="22" rx="6" fill="#040327" />
            <text x="186" y="39" fill="#5fdcef" fontSize="10" fontWeight="700">28 DAYS</text>
          </g>
        </svg>
      );

    /* Consulting Tier 2: Anupalana (Continuous Stewardship Orbit) */
    case "anupalana-retainer":
      return (
        <svg viewBox="0 0 280 150" className="iso-svg" aria-hidden="true">
          {/* Multi-Service Isometric Base */}
          <polygon points="140,42 220,78 140,118 60,78" fill="#f0fdfa" stroke="#0a8bb7" strokeWidth="1.6" />
          <polygon points="60,78 140,118 140,126 60,86" fill="#ccfbf1" stroke="#0a8bb7" strokeWidth="1.6" />
          <polygon points="220,78 140,118 140,126 220,86" fill="#99f6e4" stroke="#0a8bb7" strokeWidth="1.6" />

          {/* Continuous Orbit Ring */}
          <ellipse cx="140" cy="78" rx="66" ry="28" fill="none" stroke="#040327" strokeWidth="1.6" strokeDasharray="5 4" className="iso-flow-line" />

          {/* Orbiting Release Nodes */}
          <circle cx="84" cy="66" r="5.5" fill="#0a8bb7" className="iso-pulse-1" />
          <circle cx="196" cy="90" r="5.5" fill="#7CB59A" className="iso-pulse-2" />

          {/* Central Living Shield */}
          <g className="iso-float-fast">
            <polygon points="140,26 164,38 164,62 140,82 116,62 116,38" fill="#ffffff" stroke="#040327" strokeWidth="2" />
            <polyline points="130,53 137,60 151,45" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );

    default:
      return null;
  }


}

