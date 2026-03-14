import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Ruler, Weight, Heart, Activity as ActivityIcon, Droplet, Flame, Accessibility, Loader2, BedDouble, Cigarette, Wine } from 'lucide-react';
import { predictHealth } from '../api/api';

const InputField = ({ icon: Icon, label, name, type, value, onChange, placeholder, min, max, step }) => (
  <div className="flex flex-col gap-1 w-full">
    <label className="text-sm font-semibold text-slate-600 dark:text-slate-300 ml-1">{label}</label>
    <div className="relative flex items-center group">
      <Icon className="absolute left-3 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={18} />
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        min={min}
        max={max}
        step={step}
        placeholder={placeholder}
        required
        className="w-full pl-10 pr-4 py-3 bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all text-slate-800 dark:text-slate-100 placeholder-slate-400"
      />
    </div>
  </div>
);

const Prediction = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    age: '',
    gender: 'Male',
    height: '',
    weight: '',
    blood_pressure: '',
    blood_sugar: '',
    cholesterol: '',
    steps: '',
    sleep: '',
    smoking: '0',
    alcohol: '0',
    exercise: '1',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Simulate network wait for dramatic effect
      await new Promise(resolve => setTimeout(resolve, 1500));
      const response = await predictHealth(formData);
      
      // Pass data to dashboard route
      navigate('/dashboard', { state: { prediction: response, rawData: formData } });
    } catch (error) {
      console.error(error);
      alert('Error predicting health. Please ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto py-10"
    >
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-2">Comprehensive Health Scan</h1>
        <p className="text-slate-500 dark:text-slate-400">Fill in your latest vitals to generate a personalized risk assessment.</p>
      </div>

      <form onSubmit={handleSubmit} className="glass-card dark:glass-card-dark p-8 shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          
          <InputField icon={User} label="Age" name="age" type="number" min="18" max="100" value={formData.age} onChange={handleChange} placeholder="Years" />
          
          <div className="flex flex-col gap-1 w-full">
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-300 ml-1">Gender</label>
            <div className="relative flex items-center group">
              <User className="absolute left-3 text-slate-400 group-focus-within:text-emerald-500 z-10" size={18} />
              <select name="gender" value={formData.gender} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all text-slate-800 dark:text-slate-100 appearance-none">
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <InputField icon={Ruler} label="Height (cm)" name="height" type="number" min="100" max="250" value={formData.height} onChange={handleChange} placeholder="e.g. 175" />
          <InputField icon={Weight} label="Weight (kg)" name="weight" type="number" min="40" max="300" step="0.1" value={formData.weight} onChange={handleChange} placeholder="e.g. 70.5" />
          <InputField icon={Heart} label="Systolic BP (mmHg)" name="blood_pressure" type="number" min="80" max="250" value={formData.blood_pressure} onChange={handleChange} placeholder="e.g. 120" />
          <InputField icon={Droplet} label="Fasting Blood Sugar" name="blood_sugar" type="number" min="50" max="400" value={formData.blood_sugar} onChange={handleChange} placeholder="mg/dL" />
          <InputField icon={Heart} label="Cholesterol" name="cholesterol" type="number" min="100" max="400" value={formData.cholesterol} onChange={handleChange} placeholder="mg/dL" />
          
          <div className="flex flex-col gap-1 w-full">
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-300 ml-1">Do you smoke?</label>
            <div className="relative flex items-center group">
              <Cigarette className="absolute left-3 text-slate-400 group-focus-within:text-emerald-500 z-10" size={18} />
              <select name="smoking" value={formData.smoking} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all text-slate-800 dark:text-slate-100 appearance-none">
                <option value="0">No</option>
                <option value="1">Yes</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1 w-full">
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-300 ml-1">Regular Exercise?</label>
            <div className="relative flex items-center group">
              <Accessibility className="absolute left-3 text-slate-400 group-focus-within:text-emerald-500 z-10" size={18} />
              <select name="exercise" value={formData.exercise} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all text-slate-800 dark:text-slate-100 appearance-none">
                <option value="1">Yes</option>
                <option value="0">No</option>
              </select>
            </div>
          </div>

          <InputField icon={Flame} label="Daily Steps" name="steps" type="number" min="0" value={formData.steps} onChange={handleChange} placeholder="e.g. 8000" />
          <InputField icon={BedDouble} label="Sleep (Hours)" name="sleep" type="number" min="0" max="24" value={formData.sleep} onChange={handleChange} placeholder="e.g. 7" />

          <div className="flex flex-col gap-1 w-full">
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-300 ml-1">Alcohol Intake</label>
            <div className="relative flex items-center group">
              <Wine className="absolute left-3 text-slate-400 group-focus-within:text-emerald-500 z-10" size={18} />
              <select name="alcohol" value={formData.alcohol} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all text-slate-800 dark:text-slate-100 appearance-none">
                <option value="0">None</option>
                <option value="1">Occasional</option>
                <option value="2">Frequent</option>
              </select>
            </div>
          </div>

        </div>

        <div className="flex justify-center mt-6 border-t border-slate-200 dark:border-slate-700 pt-8">
          <button 
            type="submit" 
            disabled={loading}
            className="btn-primary flex items-center justify-center gap-2 w-full md:w-auto min-w-[200px]"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Analyzing Vitals...
              </>
            ) : (
              <>
                <ActivityIcon size={20} />
                Generate Health Report
              </>
            )}
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default Prediction;
