import React from "react";
import { AppView } from "../types";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar,
} from "recharts";
import { Award, Target, Flame, TrendingUp, Users, Calendar, AlertCircle, BookOpen } from "lucide-react";

const mockAnalyticsData = [
  { name: "Mon", score: 85, focus: 45 },
  { name: "Tue", score: 88, focus: 50 },
  { name: "Wed", score: 92, focus: 60 },
  { name: "Thu", score: 95, focus: 65 },
  { name: "Fri", score: 90, focus: 55 },
  { name: "Sat", score: 98, focus: 80 },
  { name: "Sun", score: 100, focus: 90 },
];

export const Dashboards = ({ view, theme }: { view: AppView; theme: string }) => {
  if (view === "analytics") {
    return (
      <div className="p-8 max-w-5xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex items-center gap-3 mb-8">
          <TrendingUp className="text-amber-500" size={28} />
          <h2 className="text-2xl font-display font-semibold">Progress Analytics</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="p-6 rounded-2xl bg-white dark:bg-black/20 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-sm font-mono text-slate-500 mb-2">Overall Accuracy</h3>
            <p className="text-4xl font-display font-bold text-emerald-500">92%</p>
          </div>
          <div className="p-6 rounded-2xl bg-white dark:bg-black/20 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-sm font-mono text-slate-500 mb-2">Current Streak</h3>
            <p className="text-4xl font-display font-bold text-orange-500">14 Days</p>
          </div>
          <div className="p-6 rounded-2xl bg-white dark:bg-black/20 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-sm font-mono text-slate-500 mb-2">Solved Questions</h3>
            <p className="text-4xl font-display font-bold text-blue-500">248</p>
          </div>
        </div>
        <div className="h-80 bg-white dark:bg-black/30 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h3 className="text-md font-semibold mb-4">Performance Last 7 Days</h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockAnalyticsData}>
              <CartesianGrid strokeDasharray="3 3" stroke={theme === "dark" ? "#333" : "#eee"} />
              <XAxis dataKey="name" stroke={theme === "dark" ? "#666" : "#999"} />
              <YAxis stroke={theme === "dark" ? "#666" : "#999"} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="score" stroke="#0F4C5C" strokeWidth={3} />
              <Line type="monotone" dataKey="focus" stroke="#D9A441" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  if (view === "parent") {
    return (
      <div className="p-8 max-w-5xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex items-center gap-3 mb-8">
          <Users className="text-blue-500" size={28} />
          <h2 className="text-2xl font-display font-semibold">Parent Dashboard</h2>
        </div>
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-8 rounded-3xl border border-blue-100 dark:border-blue-900/30">
          <h3 className="text-lg font-semibold mb-2">Weekly Summary</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6 font-mono text-sm">Target reached! Your child successfully completed 5 Math lessons this week.</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white dark:bg-black/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <span className="text-xs font-mono text-slate-500 block mb-1">Time Spent</span>
              <span className="text-2xl font-bold">4.5 Hrs</span>
            </div>
            <div className="bg-white dark:bg-black/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <span className="text-xs font-mono text-slate-500 block mb-1">Struggling Area</span>
              <span className="text-xl font-bold text-orange-500 block truncate">Calculus - Integrals</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === "teacher") {
    return (
      <div className="p-8 max-w-5xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex items-center gap-3 mb-8">
          <BookOpen className="text-emerald-500" size={28} />
          <h2 className="text-2xl font-display font-semibold">Teacher Dashboard</h2>
        </div>
        <div className="bg-white dark:bg-slate-900 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-black/50 text-slate-500 font-mono text-xs uppercase">
              <tr>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Class</th>
                <th className="px-6 py-4">Progression</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                 <td className="px-6 py-4 font-medium">Liam T.</td>
                 <td className="px-6 py-4">Advanced Math</td>
                 <td className="px-6 py-4"><div className="w-full bg-slate-100 rounded-full h-2"><div className="bg-emerald-500 h-2 rounded-full" style={{width: '90%'}}></div></div></td>
                 <td className="px-6 py-4"><span className="px-2 py-1 rounded bg-green-100 text-green-700 text-xs">Excelling</span></td>
              </tr>
              <tr>
                 <td className="px-6 py-4 font-medium">Sophia M.</td>
                 <td className="px-6 py-4">Calculus Foundations</td>
                 <td className="px-6 py-4"><div className="w-full bg-slate-100 rounded-full h-2"><div className="bg-amber-500 h-2 rounded-full" style={{width: '60%'}}></div></div></td>
                 <td className="px-6 py-4"><span className="px-2 py-1 rounded bg-amber-100 text-amber-700 text-xs">Needs review</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (view === "challenges") {
    return (
      <div className="p-8 max-w-2xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex items-center gap-3 mb-8">
          <Flame className="text-orange-500" size={28} />
          <h2 className="text-2xl font-display font-semibold">Daily Challenges</h2>
        </div>
        <div className="grid gap-4">
          <div className="p-6 rounded-2xl bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 border border-orange-200 dark:border-orange-800 flex justify-between items-center outline outline-2 outline-orange-500/20">
            <div>
              <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-[10px] font-mono mb-2 inline-block font-bold">DAILY GOAL</span>
              <h3 className="font-semibold text-lg">Solve 3 Trigonometry Questions</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">Reward: +150 Lumina Points</p>
            </div>
            <button className="px-4 py-2 bg-orange-500 text-white rounded-xl shadow-md text-sm font-semibold cursor-pointer">Accept</button>
          </div>
        </div>
      </div>
    );
  }

  if (view === "leaderboard") {
    return (
      <div className="p-8 max-w-2xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex items-center gap-3 mb-8">
          <Award className="text-yellow-500" size={28} />
          <h2 className="text-2xl font-display font-semibold">Class Leaderboards</h2>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-4">
          <div className="flex items-center p-4 border-b border-slate-100 dark:border-slate-800 bg-amber-50 dark:bg-amber-900/10 rounded-xl mb-2">
            <span className="font-bold text-amber-500 w-8">#1</span>
            <div className="w-10 h-10 rounded-full bg-amber-200 flex items-center justify-center font-bold text-amber-700">L</div>
            <span className="ml-4 font-semibold flex-1">Liam T.</span>
            <span className="font-mono text-sm tracking-widest text-slate-500">2,450 XP</span>
          </div>
          <div className="flex items-center p-4 border-b border-slate-100 dark:border-slate-800">
            <span className="font-bold text-slate-400 w-8">#2</span>
            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-bold">E</div>
            <span className="ml-4 font-semibold flex-1">Emma S.</span>
            <span className="font-mono text-sm tracking-widest text-slate-500">2,100 XP</span>
          </div>
          <div className="flex items-center p-4">
            <span className="font-bold text-orange-400 w-8">#3</span>
            <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center font-bold text-orange-600">N</div>
            <span className="ml-4 font-semibold flex-1">Noah R.</span>
            <span className="font-mono text-sm tracking-widest text-slate-500">1,980 XP</span>
          </div>
        </div>
      </div>
    );
  }

  // Fallback for planners
  return (
    <div className="p-8 max-w-5xl mx-auto flex flex-col items-center justify-center text-center h-[60vh] space-y-4">
      <Calendar size={48} className="text-slate-300 dark:text-slate-700" />
      <h2 className="text-2xl font-display text-slate-500">Nothing scheduled for today.</h2>
      <p className="text-slate-400">You are all caught up with your Homework and Study Planner!</p>
    </div>
  );
};
