import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, ShieldCheck, HeartPulse } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const floatingVariants = {
    animate: {
      y: [0, -15, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  };

  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center text-center relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl mix-blend-multiply filter dark:bg-emerald-700/20"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-teal-400/20 rounded-full blur-3xl mix-blend-multiply filter dark:bg-teal-700/20"></div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="z-10 max-w-4xl px-4"
      >
        <motion.div variants={itemVariants} className="flex justify-center mb-6">
          <motion.div variants={floatingVariants} animate="animate" className="bg-emerald-100 dark:bg-emerald-900/50 p-4 rounded-3xl shadow-xl shadow-emerald-500/20">
            <HeartPulse size={64} className="text-emerald-500" />
          </motion.div>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          AI Preventive <br />
          <span className="gradient-text">Health Tracker</span>
        </motion.h1>

        <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto">
          Track your vitals, predict potential health risks, and stay ahead with intelligent, data-driven recommendations.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={() => navigate('/scan')} className="btn-primary flex items-center justify-center gap-2 text-lg">
            <Activity size={20} /> Start Health Scan
          </button>
          <button onClick={() => navigate('/dashboard')} className="btn-outline flex items-center justify-center gap-2 text-lg">
            <ShieldCheck size={20} /> View Dashboard
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Landing;
