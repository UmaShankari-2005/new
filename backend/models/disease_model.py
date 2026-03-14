import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
import joblib
import os

def generate_synthetic_data(num_samples=1000):
    np.random.seed(42)
    # Features
    age = np.random.randint(18, 80, num_samples)
    bmi = np.random.uniform(15.0, 40.0, num_samples)
    blood_pressure = np.random.randint(90, 180, num_samples)
    blood_sugar = np.random.uniform(70, 200, num_samples)
    smoking = np.random.choice([0, 1], num_samples, p=[0.8, 0.2])
    exercise = np.random.choice([0, 1], num_samples, p=[0.4, 0.6]) # 1: yes, 0: no

    df = pd.DataFrame({
        'age': age,
        'BMI': bmi,
        'blood_pressure': blood_pressure,
        'blood_sugar': blood_sugar,
        'smoking': smoking,
        'exercise': exercise
    })

    # Targets
    # Simplified logic for synthetic risks (1 = high risk, 0 = low risk)
    df['diabetes_risk'] = ((df['blood_sugar'] > 140) | ((df['BMI'] > 30) & (df['age'] > 45))).astype(int)
    df['heart_risk'] = ((df['blood_pressure'] > 130) | (df['smoking'] == 1) | ((df['age'] > 50) & (df['BMI'] > 28))).astype(int)
    df['obesity_risk'] = (df['BMI'] > 30).astype(int)

    # Introduce some noise
    for col in ['diabetes_risk', 'heart_risk', 'obesity_risk']:
        flip_indices = np.random.choice(df.index, size=int(0.05 * num_samples), replace=False)
        df.loc[flip_indices, col] = 1 - df.loc[flip_indices, col]

    return df

def train_and_save_model():
    print("Generating synthetic data...")
    df = generate_synthetic_data()

    X = df[['age', 'BMI', 'blood_pressure', 'blood_sugar', 'smoking', 'exercise']]
    y_diabetes = df['diabetes_risk']
    y_heart = df['heart_risk']
    y_obesity = df['obesity_risk']

    # We will train separate models for each risk, or a MultiOutputClassifier. 
    # For simplicity, separate Logistic Regression models.
    models = {}
    scaler = StandardScaler()
    
    print("Training models...")
    for target_name, y in zip(['diabetes_risk', 'heart_risk', 'obesity_risk'], [y_diabetes, y_heart, y_obesity]):
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        X_train_scaled = scaler.fit_transform(X_train)
        
        model = LogisticRegression()
        model.fit(X_train_scaled, y_train)
        
        score = model.score(scaler.transform(X_test), y_test)
        print(f"{target_name} Model Accuracy: {score:.2f}")
        
        models[target_name] = model

    print("Saving models and scaler...")
    # Ensure directory exists
    os.makedirs(os.path.dirname(os.path.abspath(__file__)), exist_ok=True)
    
    joblib.dump(scaler, os.path.join(os.path.dirname(__file__), 'scaler.pkl'))
    joblib.dump(models, os.path.join(os.path.dirname(__file__), 'disease_models.pkl'))
    print("Saved successfully!")

if __name__ == "__main__":
    train_and_save_model()
