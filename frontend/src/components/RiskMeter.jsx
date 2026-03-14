import React from 'react';
import { motion } from 'framer-motion';

const defaultRadius = 60;
const defaultStroke = 12;

const RiskMeter = ({ score, level, size = 150 }) => {
  // Score is out of 100 for percentage
  
  const circumference = 2 * Math.PI * defaultRadius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  
  const getColor = (lvl) => {
    switch (lvl) {
      case 'Low': return '#10b981'; // emerald-500
      case 'Medium': return '#f59e0b'; // amber-500
      case 'High': return '#ef4444'; // red-500
      default: return '#3b82f6'; // blue-500
    }
  };

  const color = getColor(level);

  return (
    <div className="relative flex items-center justify-center flex-col" style={{ width: size, height: size }}>
      <svg
        className="transform -rotate-90 w-full h-full"
        viewBox="0 0 150 150"
      >
        {/* Background Circle */}
        <circle
          cx="75"
          cy="75"
          r={defaultRadius}
          stroke="currentColor"
          strokeWidth={defaultStroke}
          fill="transparent"
          className="text-slate-200 dark:text-slate-700"
        />
        {/* Animated Progress Circle */}
        <motion.circle
          cx="75"
          cy="75"
          r={defaultRadius}
          stroke={color}
          strokeWidth={defaultStroke}
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          strokeLinecap="round"
        />
      </svg>
      {/* Centered Content */}
      <div className="absolute flex flex-col items-center justify-center">
        <motion.span 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-3xl font-bold dark:text-white"
        >
          {score}
        </motion.span>
        <span className="text-xs uppercase font-semibold tracking-wider text-slate-500 dark:text-slate-400">
          Risk Score
        </span>
      </div>
    </div>
  );
};

export default RiskMeter;
