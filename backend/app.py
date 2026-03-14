from flask import Flask, request, jsonify
import pandas as pd
import numpy as np
import os
import joblib
from flask_cors import CORS

app = Flask(__name__)
# Allow CORS from everywhere for simplicity in this demo, explicitly from Vercel in production
CORS(app)

# Load Models
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, 'models')

# Graceful loading block for serverless/gunicorn
try:
    scaler = joblib.load(os.path.join(MODEL_DIR, 'scaler.pkl'))
    models = joblib.load(os.path.join(MODEL_DIR, 'disease_models.pkl'))
except Exception as e:
    print(f"Warning: Models could not be loaded on boot. {e}")
    scaler = None
    models = None

@app.route('/', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "service": "Preventive Health AI API"}), 200

@app.route('/predict', methods=['POST', 'OPTIONS'])
def predict_api():
    if request.method == 'OPTIONS':
        return '', 204
        
    try:
        data = request.json
        height_cm = float(data.get('height', 170))
        weight = float(data.get('weight', 70))
        blood_pressure = float(data.get('blood_pressure', 120))
        blood_sugar = float(data.get('glucose', data.get('blood_sugar', 100))) # Supports 'glucose' or 'blood_sugar'
        cholesterol = float(data.get('cholesterol', 180)) # Might be used later
        sleep_hours = float(data.get('sleep_hours', 7)) # Might be used later
        steps = float(data.get('steps', 5000)) # Might be used later
        smoking = int(data.get('smoking', 0))
        exercise = 1 if steps > 5000 else 0 
        age = int(data.get('age', 30))
        
        height_m = height_cm / 100.0
        bmi = weight / (height_m * height_m)
        
        # ML Logic (Or Synthetic Logic)
        # Calculate Risk Score (out of 10) for UI mapping
        bmi_score = 3 if (18.5 <= bmi <= 24.9) else (2 if bmi < 18.5 or bmi < 29.9 else 0)
        bp_score = 3 if blood_pressure < 120 else (2 if blood_pressure < 130 else 0)
        age_score = 2 if age < 40 else (1 if age < 60 else 0)
        lifestyle_score = 2 if (smoking == 0 and exercise == 1) else (1 if (smoking == 0 or exercise == 1) else 0)
        
        # Scale to max ~10 for simplified UI visual (like requested: risk_score: 3)
        risk_score = bmi_score + bp_score + age_score + lifestyle_score # Max 10
        
        risk_level = "High"
        if risk_score > 7:
            risk_level = "Low"
        elif risk_score > 4:
            risk_level = "Medium"
            
        recommendations = []
        if bmi >= 30: recommendations.append("Consider a medically supervised weight loss program.")
        elif bmi > 24.9: recommendations.append("Aim for 150 mins of moderate aerobic activity weekly.")
        if blood_pressure >= 130: recommendations.append("Monitor blood pressure. Reduce sodium intake.")
        if smoking == 1: recommendations.append("Consider smoking cessation options to lower heart risk.")
        if exercise == 0: recommendations.append("Start with 10-15 minute daily walks to build a routine.")
        if cholesterol > 200: recommendations.append("Consider a diet lower in saturated fats.")
        if sleep_hours < 7: recommendations.append("Aim for 7-9 hours of sleep per night for optimal recovery.")
        if not recommendations: recommendations.append("Keep up the great work maintaining healthy habits!")

        return jsonify({
            'bmi': bmi,
            'risk_score': risk_score,
            'risk_level': risk_level,
            'recommendations': recommendations
        }), 200
        
    except Exception as e:
        print("API Error:", e)
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    # Use generic host for Docker/Render deployments
    app.run(host='0.0.0.0', port=os.environ.get('PORT', 5000))
