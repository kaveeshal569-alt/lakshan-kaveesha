/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, memo } from "react";
import katex from "katex";

interface LaTexRendererProps {
  math: string;
  block?: boolean;
  className?: string;
}

const LaTexRenderer = memo(function LaTexRenderer({ math, block = false, className = "" }: LaTexRendererProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      try {
        // Render latex formula safely using the installed katex library
        katex.render(math, containerRef.current, {
          displayMode: block,
          throwOnError: false,
          trust: true,
        });
      } catch (err) {
        console.error("KaTeX failed to render math string:", math, err);
        containerRef.current.textContent = math;
      }
    }
  }, [math, block]);

  return <span ref={containerRef} className={`inline-block max-w-full ${className}`} />;
});

export default LaTexRenderer;
