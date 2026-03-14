import React from 'react';
import { motion } from 'framer-motion';

const HealthCard = ({ icon: Icon, title, value, subtitle, delay = 0, color = "text-emerald-500", bg = "bg-emerald-100 dark:bg-emerald-900/40" }) => {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay, duration: 0.5, ease: 'easeOut' }}
      whileHover={{ scale: 1.02 }}
      className="glass-card dark:glass-card-dark p-6 cursor-pointer flex items-center gap-4"
    >
      <div className={`p-4 rounded-2xl ${bg}`}>
        <Icon className={color} size={28} />
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
        <h3 className="text-2xl font-bold dark:text-slate-100">{value}</h3>
        {subtitle && <p className="text-xs mt-1 text-slate-400 dark:text-slate-500">{subtitle}</p>}
      </div>
    </motion.div>
  );
};

export default HealthCard;
