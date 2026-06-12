/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type InterfaceMode = 
  | "default" 
  | "graph" 
  | "statistics" 
  | "geometry" 
  | "matrix" 
  | "probability" 
  | "trigonometry" 
  | "calculus" 
  | "scan";

export interface UserProfile {
  name: string;
  email: string;
  role: string;
}

export interface MathStep {
  title: string;
  explanation: string;
  latex: string;
}

export interface GraphPoint {
  x: number;
  y: number;
  label?: string;
}

export interface GraphConfig {
  hasGraph: boolean;
  type: "function" | "scatter" | "geometry";
  title?: string;
  equations?: string[];
  points?: GraphPoint[];
  xAxisLabel?: string;
  yAxisLabel?: string;
}

export interface StatisticsConfig {
  hasStats: boolean;
  chartType: "bar" | "line" | "pie" | "histogram" | "scatter";
  labels: string[];
  data: number[];
  mean?: number;
  median?: number;
  mode?: number;
  stdDev?: number;
  interpretation?: string;
}

export interface GeometryConfig {
  hasGeometry: boolean;
  diagramTitle: string;
  angles?: { label: string; value: string }[];
  measurements?: { label: string; value: string }[];
}

export interface MatrixConfig {
  hasMatrix: boolean;
  determinant?: number;
  rowOperations?: string[];
}

export interface SolveResponse {
  success: boolean;
  problem: string;
  subject: string;
  topic: string;
  interfaceMode?: InterfaceMode;
  steps: MathStep[];
  finalAnswer: string;
  graphConfig?: GraphConfig;
  statisticsConfig?: StatisticsConfig;
  geometryConfig?: GeometryConfig;
  matrixConfig?: MatrixConfig;
  error?: string;
  aiExplanation?: string;
}

export interface HistoryItem {
  id: string;
  problem: string;
  subject: string;
  timestamp: number;
  response: SolveResponse;
}

export type AppView = 
  | "workspace" 
  | "analytics" 
  | "homework" 
  | "planner" 
  | "parent" 
  | "teacher" 
  | "challenges" 
  | "leaderboard";

