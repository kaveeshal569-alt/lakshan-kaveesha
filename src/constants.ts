/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MathPreset {
  id: string;
  problem: string;
  displayProblem: string;
  subject: string;
  topic: string;
  description: string;
}

export const MATH_PRESETS: MathPreset[] = [
  // Algebra
  {
    id: "quad-eq",
    problem: "3x^2 - 14x + 8 = 0",
    displayProblem: "3x^2 - 14x + 8 = 0",
    subject: "Algebra",
    topic: "Quadratic Equations",
    description: "Solve the quadratic equation using factorization or quadratic formula."
  },
  {
    id: "sys-lin",
    problem: "Solve system: 3x + 2y = 12 and 5x - y = 7",
    displayProblem: "\\begin{cases} 3x + 2y = 12 \\\\ 5x - y = 7 \\end{cases}",
    subject: "Algebra",
    topic: "Systems of Linear Equations",
    description: "Find the values of x and y using elimination or substitution."
  },
  // Calculus
  {
    id: "poly-int",
    problem: "integrate (3x^2 + 4x - 5) dx from 1 to 3",
    displayProblem: "\\int_{1}^{3} (3x^2 + 4x - 5) \\, dx",
    subject: "Calculus",
    topic: "Definite Integration",
    description: "Determine the area under the curve using the fundamental theorem of calculus."
  },
  {
    id: "chain-der",
    problem: "derivative of f(x) = ln(3x^2 + cos(x))",
    displayProblem: "\\frac{d}{dx} \\left[ \\ln(3x^2 + \\cos(x)) \\right]",
    subject: "Calculus",
    topic: "Chain Rule Differentiation",
    description: "Apply chain rule, logarithmic derivative, and trigonometric derivative principles."
  },
  {
    id: "limit-hopt",
    problem: "limit as x approaches 0 of (e^(3x) - 1) / sin(2x)",
    displayProblem: "\\lim_{x \\to 0} \\frac{e^{3x} - 1}{\\sin(2x)}",
    subject: "Calculus",
    topic: "Limits of Indeterminate Forms",
    description: "Evaluate limit of 0/0 form using L'Hôpital's Rule."
  },
  // Trigonometry
  {
    id: "trig-id",
    problem: "simplify: (sin(x) / (1 + cos(x))) + ((1 + cos(x)) / sin(x))",
    displayProblem: "\\frac{\\sin(x)}{1 + \\cos(x)} + \\frac{1 + \\cos(x)}{\\sin(x)}",
    subject: "Trigonometry",
    topic: "Trigonometric Identities",
    description: "Prove or simplify a compound trigonometric expression into simple terms."
  },
  // Statistics
  {
    id: "stats-sd",
    problem: "Find mean and standard deviation of sample data: [12, 18, 15, 22, 10, 25, 14]",
    displayProblem: "S = \\{12, 18, 15, 22, 10, 25, 14\\}",
    subject: "Statistics",
    topic: "Descriptive Statistics",
    description: "Calculate sample variance, standard deviation, and key measures of center."
  },
  // Geometry
  {
    id: "geom-circ",
    problem: "Find center and radius of equation: x^2 + y^2 - 6x + 8y - 11 = 0",
    displayProblem: "x^2 + y^2 - 6x + 8y - 11 = 0",
    subject: "Geometry",
    topic: "Equations of Circles",
    description: "Complete the square to express the circle in standard form: (x-h)^2 + (y-k)^2 = r^2."
  }
];

export interface KeyboardKey {
  label: string;
  latex?: string;
  insertText: string;
  category: "basic" | "calculus" | "trig" | "navigation";
  description?: string;
}

export const VIRTUAL_KEYBOARD_KEYS: KeyboardKey[] = [
  // Basic Elements
  { label: "+", insertText: " + ", category: "basic" },
  { label: "-", insertText: " - ", category: "basic" },
  { label: "×", insertText: " * ", category: "basic" },
  { label: "÷", insertText: " / ", category: "basic" },
  { label: "=", insertText: " = ", category: "basic" },
  { label: "x", insertText: "x", category: "basic" },
  { label: "y", insertText: "y", category: "basic" },
  { label: "π", latex: "\\pi", insertText: "pi", category: "basic" },
  { label: "e", insertText: "e", category: "basic" },
  { label: "x²", latex: "x^2", insertText: "^2", category: "basic" },
  { label: "xⁿ", latex: "x^n", insertText: "^", category: "basic" },
  { label: "√x", latex: "\\sqrt{x}", insertText: "sqrt(", category: "basic" },
  { label: "( )", insertText: "()", category: "basic" },
  { label: "[ ]", insertText: "[]", category: "basic" },
  { label: ",", insertText: ", ", category: "basic" },

  // Calculus Elements
  { label: "∫", latex: "\\int", insertText: "integrate ", category: "calculus" },
  { label: "d/dx", latex: "\\frac{d}{dx}", insertText: "derivative of ", category: "calculus" },
  { label: "lim", latex: "\\lim_{x \\to 0}", insertText: "limit as x approaches 0 of ", category: "calculus" },
  { label: "Σ", latex: "\\sum", insertText: "sum ", category: "calculus" },
  { label: "∞", latex: "\\infty", insertText: "infinity", category: "calculus" },
  { label: "dx", latex: "dx", insertText: " dx", category: "calculus" },
  { label: "∂", latex: "\\partial", insertText: "partial ", category: "calculus" },

  // Trig & Complex Elements
  { label: "sin", latex: "\\sin(x)", insertText: "sin(", category: "trig" },
  { label: "cos", latex: "\\cos(x)", insertText: "cos(", category: "trig" },
  { label: "tan", latex: "\\tan(x)", insertText: "tan(", category: "trig" },
  { label: "ln", latex: "\\ln(x)", insertText: "ln(", category: "trig" },
  { label: "log", latex: "\\log(x)", insertText: "log(", category: "trig" },
  { label: "θ", latex: "\\theta", insertText: "theta", category: "trig" },
  { label: "Mean", insertText: "mean of [", category: "trig" },
  { label: "StDev", insertText: "standard deviation of [", category: "trig" }
];
