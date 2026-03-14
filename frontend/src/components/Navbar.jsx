import React from 'react';
import { NavLink } from 'react-router-dom';
import { Activity, LayoutDashboard, FileText, Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const linkClasses = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
      isActive
        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold'
        : 'text-slate-600 hover:bg-slate-100 hover:text-emerald-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-emerald-400'
    }`;

  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 glass-card mx-4 my-4 dark:glass-card-dark flex justify-between items-center p-4 max-w-7xl xl:mx-auto"
    >
      <NavLink to="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight">
        <Activity className="text-emerald-500" size={32} />
        <span className="gradient-text">Health AI</span>
      </NavLink>

      <div className="hidden md:flex gap-6 items-center">
        <NavLink to="/dashboard" className={linkClasses}>
          <LayoutDashboard size={18} /> Dashboard
        </NavLink>
        <NavLink to="/scan" className={linkClasses}>
          <Activity size={18} /> Health Scan
        </NavLink>
        <NavLink to="/dashboard" className={linkClasses}>
          <FileText size={18} /> Reports
        </NavLink>
      </div>

      <button 
        onClick={toggleDarkMode}
        className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
        aria-label="Toggle Dark Mode"
      >
        {darkMode ? <Sun className="text-amber-400" size={24} /> : <Moon className="text-slate-600" size={24} />}
      </button>
    </motion.nav>
  );
};

export default Navbar;
