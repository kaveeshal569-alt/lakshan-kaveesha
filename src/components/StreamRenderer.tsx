/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { memo } from "react";
import LaTexRenderer from "./LaTexRenderer";

interface StreamRendererProps {
  text: string;
}

const StreamRenderer = memo(function StreamRenderer({ text }: StreamRendererProps) {
  if (!text) return null;

  const tokens: Array<{ type: "text" | "math-block" | "math-inline"; content: string }> = [];
  let remaining = text;
  
  while (remaining.length > 0) {
    const blockStartIdx = remaining.search(/\$\$|\\\[/);
    const inlineStartIdx = remaining.search(/\$|\\\(/);
    
    let isBlock = false;
    let startIdx = -1;
    let closeDelim = "";
    let openDelimLen = 0;
    
    if (blockStartIdx !== -1 && (inlineStartIdx === -1 || blockStartIdx < inlineStartIdx)) {
      startIdx = blockStartIdx;
      isBlock = true;
      const matchedDelim = remaining.slice(startIdx, startIdx + 2);
      closeDelim = matchedDelim === "$$" ? "$$" : "\\\]";
      openDelimLen = 2;
    } else if (inlineStartIdx !== -1) {
      startIdx = inlineStartIdx;
      isBlock = false;
      const matchedDelim = remaining.slice(startIdx, startIdx + 2);
      if (matchedDelim === "\\(") {
        closeDelim = "\\)";
        openDelimLen = 2;
      } else {
        closeDelim = "$";
        openDelimLen = 1;
      }
    }
    
    if (startIdx === -1) {
      tokens.push({ type: "text", content: remaining });
      break;
    }
    
    if (startIdx > 0) {
      tokens.push({ type: "text", content: remaining.slice(0, startIdx) });
    }
    
    remaining = remaining.slice(startIdx + openDelimLen);
    
    const endIdx = remaining.indexOf(closeDelim);
    if (endIdx === -1) {
      tokens.push({
        type: isBlock ? "math-block" : "math-inline",
        content: remaining
      });
      break;
    } else {
      tokens.push({
        type: isBlock ? "math-block" : "math-inline",
        content: remaining.slice(0, endIdx)
      });
      remaining = remaining.slice(endIdx + closeDelim.length);
    }
  }

  return (
    <div className="space-y-4 font-sans text-xs sm:text-sm leading-relaxed max-w-full overflow-x-auto text-slate-800 dark:text-slate-100">
      {tokens.map((token, index) => {
        if (token.type === "math-block") {
          return (
            <div 
              key={index} 
              className="my-4 py-4 px-5 bg-[#FAF7F0] dark:bg-zinc-900 border-2 border-double border-[#D9A441] rounded-2xl text-center overflow-x-auto shadow-inner relative group"
            >
              {/* Subtle visual design element */}
              <div className="absolute top-1.5 left-3 text-[8px] font-mono tracking-widest text-[#D9A441] opacity-70">MATHEMATICAL STATEMENT</div>
              <LaTexRenderer math={token.content} block={true} className="text-[#0F4C5C] dark:text-amber-400 font-mono font-bold text-sm sm:text-base" />
            </div>
          );
        } else if (token.type === "math-inline") {
          return (
            <span 
              key={index} 
              className="mx-1 px-2 py-0.5 rounded-lg bg-[#0F4C5C]/5 dark:bg-amber-500/10 border border-[#0F4C5C]/15 dark:border-amber-500/20 font-mono text-xs font-semibold text-[#0F4C5C] dark:text-[#FFE082] inline-block align-middle shadow-sm"
            >
              <LaTexRenderer math={token.content} block={false} />
            </span>
          );
        } else {
          // Detect special Socratic blocks within natural text to render them beautifully
          const textVal = token.content;
          
          if (textVal.includes("Lecturer's Sidebar Note") || textVal.includes("Lecturer’s Sidebar Note")) {
            const separator = textVal.includes("Lecturer's Sidebar Note:") ? "Lecturer's Sidebar Note:" : 
                              textVal.includes("Lecturer's Sidebar Note") ? "Lecturer's Sidebar Note" :
                              textVal.includes("Lecturer’s Sidebar Note:") ? "Lecturer’s Sidebar Note:" : "Lecturer’s Sidebar Note";
            
            const parts = textVal.split(separator);
            return (
              <div key={index} className="space-y-3">
                {parts[0] && <p className="whitespace-pre-wrap">{parts[0]}</p>}
                <div className="my-3 p-4 bg-amber-50/50 dark:bg-amber-950/20 border-l-4 border-[#D9A441] rounded-r-xl shadow-xs space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest font-extrabold text-[#D9A441] dark:text-amber-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D9A441]" />
                    Lecturer's Sidebar Note
                  </div>
                  <div className="italic text-xs text-slate-600 dark:text-slate-300 font-display pl-2">
                    {parts[1]}
                  </div>
                </div>
              </div>
            );
          }

          if (textVal.includes("Intuition:") || textVal.includes("Intuition")) {
            const parts = textVal.split(/Intuition:?/);
            return (
              <div key={index} className="space-y-3">
                {parts[0] && <p className="whitespace-pre-wrap">{parts[0]}</p>}
                <div className="my-3 p-4 bg-emerald-50/40 dark:bg-emerald-950/10 border-l-4 border-emerald-500 rounded-r-xl shadow-xs space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest font-extrabold text-emerald-600 dark:text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Conceptual Intuition
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 pl-2">
                    {parts[1]}
                  </div>
                </div>
              </div>
            );
          }

          return <span key={index} className="whitespace-pre-wrap leading-relaxed inline">{textVal}</span>;
        }
      })}
    </div>
  );
});

export default StreamRenderer;
