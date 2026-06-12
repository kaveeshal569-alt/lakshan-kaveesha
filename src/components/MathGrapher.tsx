/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, memo } from "react";
import { 
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ReferenceLine, ScatterChart, Scatter, Label
} from "recharts";
import { GraphConfig, GraphPoint } from "../types";
import { Activity, Sliders, RefreshCw, ZoomIn, ZoomOut, Check, Info } from "lucide-react";

interface MathGrapherProps {
  config: GraphConfig | undefined;
}

const MathGrapher = memo(function MathGrapher({ config }: MathGrapherProps) {
  const [range, setRange] = useState<number>(10); // x-axis limits [-range, +range]
  const [showEquation, setShowEquation] = useState<Record<number, boolean>>({ 0: true, 1: true, 2: true });

  const hasConfig = config && config.hasGraph;

  // Zoom function helper
  const handleZoom = (factor: number) => {
    setRange(prev => Math.max(2, Math.min(100, Math.round(prev * factor))));
  };

  // Compute graph data dynamically if equations exist
  const graphData = useMemo(() => {
    if (!hasConfig || !config.equations || config.equations.length === 0) return [];

    const pointsList: any[] = [];
    const step = range / 50; // Generate 100 highly detailed points across range

    // Compile functions upfront once, completely bypassing compile allocation overhead inside the math loops
    const compiledFns = config.equations.map((expr, idx) => {
      if (!showEquation[idx]) return null;
      try {
        return new Function("x", `return ${expr};`);
      } catch (err) {
        return null;
      }
    });

    for (let x = -range; x <= range; x += step) {
      // Round to 3 decimal places to prevent float increments overflow
      const roundedX = Math.round(x * 1000) / 1000;
      const pointObj: any = { x: roundedX };

      compiledFns.forEach((safeFn, idx) => {
        if (!safeFn) return;
        try {
          const val = safeFn(roundedX);
          if (typeof val === "number" && !isNaN(val) && isFinite(val) && Math.abs(val) < range * 5) {
            pointObj[`eq_${idx}`] = Math.round(val * 1000) / 1000;
          }
        } catch (err) {
          // ignore parsing error for that x point
        }
      });

      pointsList.push(pointObj);
    }
    return pointsList;
  }, [config, range, showEquation, hasConfig]);

  // Combine equations lists with labels
  const legendItems = useMemo(() => {
    if (!hasConfig || !config.equations) return [];
    return config.equations.map((eq, idx) => {
      // Beautify equation for rendering label
      let label = eq
        .replace(/Math\.pow\(x,\s*2\)/g, "x²")
        .replace(/Math\.pow\(x,\s*3\)/g, "x³")
        .replace(/Math\.sin/g, "sin")
        .replace(/Math\.cos/g, "cos")
        .replace(/Math\.tan/g, "tan")
        .replace(/Math\.sqrt/g, "√")
        .replace(/\*/g, "·");
      return { idx, label: `y = ${label}` };
    });
  }, [config, hasConfig]);

  if (!hasConfig) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-center border border-dashed border-white/10 rounded-2xl bg-black/20 text-slate-400">
        <Activity size={28} className="mb-2 text-slate-500 animate-pulse" />
        <span className="text-xs font-semibold uppercase tracking-wider font-display">Coordinate Plotter Idle</span>
        <p className="text-[11px] max-w-xs mt-1 opacity-75">
          Enter an algebraic equation or geometric coordinates. Graph plots will construct here automatically.
        </p>
      </div>
    );
  }

  const COLORS = ["#3b82f6", "#a855f7", "#10b981"];

  return (
    <div className="border border-white/10 rounded-2xl bg-math-900/90 p-4 md:p-5 flex flex-col justify-between shadow-xl relative" id="math-graphing-station">
      {/* Visual Top Highlight */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-blue-500/40 via-purple-500/40 to-transparent" />

      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <span className="text-[10px] uppercase tracking-wider font-mono text-neon-blue font-bold">Interactive Graph Workspace</span>
          <h4 className="text-sm font-semibold text-slate-200 mt-0.5">{config.title || "Plot Resolution Screen"}</h4>
        </div>

        {/* Graph manipulators */}
        <div className="flex items-center gap-1.5 self-end sm:self-auto text-xs font-mono">
          <button
            onClick={() => handleZoom(0.5)}
            className="p-1 px-2.5 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 text-slate-300 transition flex items-center gap-1 cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn size={13} />
            <span>Zoom In</span>
          </button>
          <button
            onClick={() => handleZoom(2.0)}
            className="p-1 px-2.5 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 text-slate-300 transition flex items-center gap-1 cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut size={13} />
            <span>Zoom Out</span>
          </button>
          <button
            onClick={() => setRange(10)}
            className="p-1 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
            title="Recenter Grid"
          >
            <RefreshCw size={13} />
          </button>
        </div>
      </div>

      {/* Primary Graph Stage Chart Container */}
      <div className="w-full h-[260px] sm:h-[300px] bg-slate-950/50 rounded-xl border border-white/5 p-2 overflow-hidden relative">
        <ResponsiveContainer width="100%" height="100%">
          {config.type === "function" && config.equations && config.equations.length > 0 ? (
            /* Function Plot Mode: Line Chart */
            <LineChart
              data={graphData}
              margin={{ top: 15, right: 15, left: -20, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" strokeOpacity={0.5} />
              
              <XAxis 
                dataKey="x" 
                type="number" 
                domain={[-range, range]} 
                tick={{ fill: "#64748b", fontSize: 10, fontFamily: "monospace" }} 
              />
              <YAxis 
                type="number"
                domain={[-range, range]} 
                tick={{ fill: "#64748b", fontSize: 10, fontFamily: "monospace" }} 
              />

              {/* Central axes */}
              <ReferenceLine x={0} stroke="#475569" strokeWidth={1.5} strokeOpacity={0.6} />
              <ReferenceLine y={0} stroke="#475569" strokeWidth={1.5} strokeOpacity={0.6} />

              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "#0d1117", 
                  borderColor: "rgba(255,255,255,0.08)", 
                  borderRadius: "8px",
                  fontSize: "12px",
                  fontFamily: "monospace",
                  color: "#e2e8f0" 
                }}
                labelFormatter={(x) => `x = ${x}`}
              />

              {config.equations.map((eq, idx) => {
                if (!showEquation[idx]) return null;
                return (
                  <Line
                    key={idx}
                    type="monotone"
                    dataKey={`eq_${idx}`}
                    stroke={COLORS[idx % COLORS.length]}
                    strokeWidth={2.5}
                    dot={false}
                    name={`eq_${idx}`}
                    activeDot={{ r: 6 }}
                  />
                );
              })}
            </LineChart>
          ) : (
            /* Scatter/Geometry coordinate plot mode */
            <ScatterChart
              margin={{ top: 15, right: 15, left: -20, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" strokeOpacity={0.5} />
              
              <XAxis 
                type="number" 
                dataKey="x" 
                name="x" 
                domain={[-range, range]} 
                tick={{ fill: "#64748b", fontSize: 10, fontFamily: "monospace" }} 
              />
              <YAxis 
                type="number" 
                dataKey="y" 
                name="y" 
                domain={[-range, range]} 
                tick={{ fill: "#64748b", fontSize: 10, fontFamily: "monospace" }} 
              />

              <ReferenceLine x={0} stroke="#475569" strokeWidth={1} strokeOpacity={0.6} />
              <ReferenceLine y={0} stroke="#475569" strokeWidth={1} strokeOpacity={0.6} />

              <Tooltip 
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{ 
                  backgroundColor: "#0d1117", 
                  borderColor: "rgba(255,255,255,0.08)", 
                  borderRadius: "8px",
                  fontSize: "12px",
                  fontFamily: "monospace",
                  color: "#e2e8f0" 
                }}
              />

              <Scatter 
                name="Coordinates" 
                data={config.points || []} 
                fill="#a855f7" 
                line={config.type === "geometry"} // Draw perimeter if geometry
                lineJointType="monotone"
                lineType="joint"
              />
            </ScatterChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Footer controls: Legend checkboxes and range info */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs bg-black/20 p-2.5 rounded-xl border border-white/5">
        <div className="flex flex-wrap items-center gap-3">
          {legendItems.map((item) => (
            <button
              key={item.idx}
              onClick={() => setShowEquation(prev => ({ ...prev, [item.idx]: !prev[item.idx] }))}
              className={`flex items-center gap-1.5 px-2 py-1 rounded-md text-[10px] sm:text-xs tracking-wide transition ${
                showEquation[item.idx] 
                  ? "bg-slate-800 text-white font-medium shadow-sm border border-slate-700" 
                  : "bg-transparent text-slate-500 line-through border border-transparent"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: COLORS[item.idx % COLORS.length] }} />
              <span className="font-mono text-[10px]">{item.label}</span>
            </button>
          ))}

          {/* Scatter point list display if present */}
          {config.points && config.points.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] text-slate-400 font-mono">Vertices plotted:</span>
              <div className="flex gap-1">
                {config.points.map((pt, pIdx) => (
                  <span key={pIdx} className="text-[9px] font-mono bg-white/5 border border-white/5 px-1 py-0.5 rounded text-purple-300">
                    ({pt.x},{pt.y})
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <span className="text-[10px] text-slate-500 font-mono">
          Grid size: [-{range}, +{range}]
        </span>
      </div>
    </div>
  );
});

export default MathGrapher;
