import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DownloadCloud, Activity, Heart, ShieldAlert, BedDouble, Flame } from 'lucide-react';
import HealthCard from '../components/HealthCard';
import RiskMeter from '../components/RiskMeter';
import { AreaChartComponent, BarChartComponent } from '../components/Charts';

const jsPDF = async () => {
    // Dynamic import to keep bundle small if possible, or assume simple layout structure for demo
    // We'll mock the PDF download for this purely UI/UX driven demo.
    alert("Generating PDF report... (Feature simulated for demo)");
};

// Mock historical data for charts
const stepData = [
  { name: 'Mon', steps: 4000 }, { name: 'Tue', steps: 6000 }, { name: 'Wed', steps: 8500 }, 
  { name: 'Thu', steps: 7000 }, { name: 'Fri', steps: 9500 }, { name: 'Sat', steps: 11000 }, { name: 'Sun', steps: 8000 }
];

const sleepData = [
  { name: 'Mon', hours: 7 }, { name: 'Tue', hours: 6.5 }, { name: 'Wed', hours: 8 }, 
  { name: 'Thu', hours: 7.5 }, { name: 'Fri', hours: 6 }, { name: 'Sat', hours: 9 }, { name: 'Sun', hours: 8.5 }
];

const trendData = [
  { name: 'Week 1', score: 60 }, { name: 'Week 2', score: 55 }, { name: 'Week 3', score: 65 }, 
  { name: 'Week 4', score: 70 }, { name: 'Week 5', score: 85 }, { name: 'This Week', score: 90 }
];

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const prediction = location.state?.prediction;
  const rawData = location.state?.rawData;

  // If no prediction data is passed via router state, show a placeholder or redirect
  useEffect(() => {
    if (!prediction) {
      // In a real app we might fetch user data here.
      // For this demo, we'll gracefully handle it by checking `prediction` rendering below.
    }
  }, [prediction]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto py-6"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold dark:text-white">Health Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400">Welcome back! Here is your current health overview.</p>
        </div>
        <button onClick={jsPDF} className="btn-outline flex items-center gap-2">
          <DownloadCloud size={18} /> Download Health Report
        </button>
      </div>

      {prediction ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Main Risk Analysis Card */}
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1 glass-card dark:glass-card-dark p-8 flex flex-col items-center justify-center shadow-xl relative overflow-hidden"
          >
            {/* Background glowing effect based on risk level */}
            <div className={`absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl opacity-20 ${
              prediction.risk_level === 'Low' ? 'bg-emerald-500' :
              prediction.risk_level === 'Medium' ? 'bg-amber-500' : 'bg-red-500'
            }`} />

            <h2 className="text-xl font-semibold mb-8 dark:text-white z-10">Current Risk Level</h2>
            <RiskMeter score={prediction.risk_score} level={prediction.risk_level} size={200} />
            <div className={`mt-6 px-6 py-2 rounded-full font-bold text-lg shadow-lg z-10 ${
              prediction.risk_level === 'Low' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400' :
              prediction.risk_level === 'Medium' ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-400' :
              'bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-400'
            }`}>
              {prediction.risk_level} Risk
            </div>
          </motion.div>

          {/* Recommendations and Top Vitals */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <HealthCard icon={Activity} title="BMI" value={prediction.bmi.toFixed(1)} subtitle="Body Mass Index" delay={0.1} color="text-blue-500" bg="bg-blue-100 dark:bg-blue-900/40" />
              <HealthCard icon={Heart} title="Blood Pressure" value={rawData ? `${rawData.blood_pressure}` : "120/80"} subtitle="Systolic" delay={0.2} color="text-rose-500" bg="bg-rose-100 dark:bg-rose-900/40" />
            </div>
            
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="glass-card dark:glass-card-dark p-6 flex-grow"
            >
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 dark:text-white">
                <ShieldAlert className="text-amber-500" /> AI Recommendations
              </h3>
              <ul className="space-y-4">
                {prediction.recommendations.map((rec, idx) => (
                  <motion.li 
                    key={idx}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5 + (idx * 0.1) }}
                    className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700"
                  >
                    <div className="w-2 h-2 mt-2 rounded-full bg-emerald-500 shrink-0" />
                    <span className="text-slate-700 dark:text-slate-300">{rec}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      ) : (
        <div className="glass-card dark:glass-card-dark p-12 text-center mb-8">
          <Activity className="mx-auto text-slate-300 dark:text-slate-600 mb-4" size={64} />
          <h2 className="text-2xl font-semibold mb-2 dark:text-white">No Recent Scan Data</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-6">Complete a health scan to see your personalized AI insights.</p>
          <button onClick={() => navigate('/scan')} className="btn-primary">Start New Scan</button>
        </div>
      )}

      {/* Analytics Section */}
      <h2 className="text-2xl font-bold mt-12 mb-6 dark:text-white">Activity Analytics</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <motion.div initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="glass-card dark:glass-card-dark p-6">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold flex items-center gap-2 dark:text-white"><Flame className="text-orange-500" size={20} /> Steps (This Week)</h3>
          </div>
          <BarChartComponent data={stepData} dataKey="steps" color="#f97316" />
        </motion.div>

        <motion.div initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="glass-card dark:glass-card-dark p-6">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold flex items-center gap-2 dark:text-white"><BedDouble className="text-indigo-500" size={20} /> Sleep (This Week)</h3>
          </div>
          <AreaChartComponent data={sleepData} dataKey="hours" color="#6366f1" strokeColor="#4f46e5" />
        </motion.div>
      </div>

      <motion.div initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="glass-card dark:glass-card-dark p-6 mb-12">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold flex items-center gap-2 dark:text-white"><Activity className="text-emerald-500" size={20} /> Health Score Trend</h3>
        </div>
        <AreaChartComponent data={trendData} dataKey="score" color="#10b981" strokeColor="#059669" />
      </motion.div>

    </motion.div>
  );
};

export default Dashboard;
