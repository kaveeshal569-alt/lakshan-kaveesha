/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface LuminaLogoProps {
  className?: string;
  size?: number | string;
  showText?: boolean;
}

export default function LuminaLogo({ className = "", size = 200, showText = true }: LuminaLogoProps) {
  return (
    <div className={`flex flex-col items-center text-center select-none ${className}`} style={{ width: size }}>
      <svg
        viewBox="0 0 500 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-[0_10px_20px_rgba(15,76,92,0.12)] filter"
      >
        {/* Soft Golden/Teal ambient back glow */}
        <circle cx="250" cy="210" r="140" fill="url(#teal-gold-radial)" opacity="0.1" />

        {/* Outer Split Circle Ring */}
        {/* Left deep academic teal semi-ring */}
        <path
          d="M 230 75 A 135 135 0 1 0 230 345"
          stroke="#0F4C5C"
          strokeWidth="10"
          strokeLinecap="round"
          className="animate-[pulse_4s_infinite]"
        />
        {/* Right rich golden semi-ring */}
        <path
          d="M 270 75 A 135 135 0 1 1 270 345"
          stroke="#D9A441"
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* Star sparkles at upper right of gold semi-ring */}
        <g transform="translate(325, 75)">
          <path
            d="M 0 -20 Q 0 0 20 0 Q 0 0 0 20 Q 0 0 -20 0 Q 0 0 0 -20 Z"
            fill="#D9A441"
            className="animate-[pulse_2s_infinite]"
          />
        </g>
        <g transform="translate(365, 160)">
          <path
            d="M 0 -8 Q 0 0 8 0 Q 0 0 0 8 Q 0 0 -8 0 Q 0 0 0 -8 Z"
            fill="#D9A441"
            opacity="0.8"
          />
        </g>

        {/* Center Canvas Background - Soft paper glow */}
        <circle cx="250" cy="210" r="115" fill="#FFFDF8" stroke="#E8E2D4" strokeWidth="1" />

        {/* Math Elements inside circle */}
        {/* Radical symbol √x with elegant stroke weight */}
        <text
          x="145"
          y="200"
          fontFamily="Lora, Georgia, serif"
          fontSize="36"
          fontWeight="bold"
          fill="#0F4C5C"
          letterSpacing="-2"
        >
          √x
        </text>

        {/* Exponent x² element */}
        <text
          x="275"
          y="155"
          fontFamily="Lora, Georgia, serif"
          fontSize="38"
          fontWeight="medium"
          fill="#0F4C5C"
          className="opacity-90"
        >
          x²
        </text>

        {/* Equals symbol = */}
        <text
          x="295"
          y="205"
          fontFamily="Inter, sans-serif"
          fontSize="34"
          fontWeight="bold"
          fill="#0F4C5C"
          className="opacity-80"
        >
          =
        </text>

        {/* Centered Large Serif "L" block */}
        <text
          x="192"
          y="245"
          fontFamily="Lora, Georgia, serif"
          fontSize="145"
          fontWeight="700"
          fill="#0F4C5C"
          style={{ transformOrigin: "250px 210px" }}
        >
          L
        </text>

        {/* Open Book symbol beneath the circle container */}
        <g transform="translate(250, 275)">
          {/* Base Golden pages cover shadows */}
          <path
            d="M -160 20 C -70 -15 -20 -10 0 12 C 20 -10 70 -15 160 20 L 140 38 C 65 5 20 8 0 28 C -20 8 -65 5 -140 38 Z"
            fill="#D9A441"
          />

          {/* Active Book pages layers representing textbook search */}
          <path
            d="M -165 14 C -75 -20 -20 -15 0 7 C 20 -15 75 -20 165 14 L 145 32 C 70 0 20 3 0 23 C -20 3 -70 0 -145 32 Z"
            fill="#0F4C5C"
          />

          {/* Inner white pages curves for pristine realism */}
          <path
            d="M -160 11 C -75 -18 -22 -12 0 5 C 22 -12 75 -18 160 11 L 145 25 C 70 0 20 3 0 18 C -20 3 -70 0 -145 25 Z"
            fill="#FFFDF8"
            opacity="0.85"
          />

          {/* Book center marker */}
          <line x1="0" y1="5" x2="0" y2="25" stroke="#D9A441" strokeWidth="2.5" />
        </g>

        {/* Gradients declarations */}
        <defs>
          <radialGradient id="teal-gold-radial" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D9A441" stopOpacity="1" />
            <stop offset="100%" stopColor="#0F4C5C" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>

      {/* Typography footer brand names under SVG */}
      {showText && (
        <div className="mt-4 tracking-normal">
          <h2
            className="font-display font-bold text-3xl sm:text-4xl text-[#0F4C5C]"
            style={{ letterSpacing: "5px" }}
          >
            LUMINA
          </h2>
          <div className="flex items-center justify-center gap-4 mt-1.5">
            <div className="h-[1px] w-12 bg-[#D9A441]/50" />
            <span
              className="text-xs font-sans font-bold uppercase text-[#0F4C5C]"
              style={{ letterSpacing: "3px" }}
            >
              MATH SOLVER
            </span>
            <div className="h-[1px] w-12 bg-[#D9A441]/50" />
          </div>
          <p className="text-[11px] font-display italic text-[#D9A441] mt-1.5 font-medium">
            Solve • Learn • Understand
          </p>
        </div>
      )}
    </div>
  );
}
