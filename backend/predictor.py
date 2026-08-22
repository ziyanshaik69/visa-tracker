import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import pickle
import os

class VisaPredictor:
    """
    Visa prediction model that determines if a visa application will be:
    - Approved
    - Rejected
    - Pending
    
    Uses a Random Forest classifier with features based on:
    - Age, education level, income
    - Financial assets, employment status
    - Previous visit history
    - Document completeness
    """
    
    def __init__(self):
        self.model = None
        self.label_encoders = {}
        self.feature_names = [
            'age', 'income', 'assets', 'previous_visits', 
            'document_completeness', 'days_in_country',
            'nationality_encoded', 'education_level_encoded', 'employment_status_encoded'
        ]
        self._initialize_model()
    
    def _initialize_model(self):
        """Initialize with a pre-trained model or create a new one"""
        model_path = os.path.join(os.path.dirname(__file__), 'visa_model.pkl')
        
        if os.path.exists(model_path):
            # Load pre-trained model
            with open(model_path, 'rb') as f:
                self.model = pickle.load(f)
        else:
            # Create and train a new model with synthetic data
            self._train_initial_model()
    
    def _train_initial_model(self):
        """Train initial model with synthetic data for bootstrap"""
        np.random.seed(42)
        
        # Generate synthetic training data
        n_samples = 200
        
        # Features
        X = np.random.randn(n_samples, 9)
        X[:, 0] = np.random.randint(18, 70, n_samples)  # age
        X[:, 1] = np.random.randint(20000, 150000, n_samples)  # income
        X[:, 2] = np.random.randint(0, 500000, n_samples)  # assets
        X[:, 3] = np.random.randint(0, 5, n_samples)  # previous_visits
        X[:, 4] = np.random.randint(50, 100, n_samples)  # document_completeness
        X[:, 5] = np.random.randint(0, 30, n_samples)  # days_in_country
        X[:, 6] = np.random.randint(0, 10, n_samples)  # nationality (encoded)
        X[:, 7] = np.random.randint(0, 5, n_samples)  # education_level (encoded)
        X[:, 8] = np.random.randint(0, 3, n_samples)  # employment_status (encoded)
        
        # Generate labels based on simple rules (for demonstration)
        y = []
        for i in range(n_samples):
            score = 0
            score += (X[i, 0] > 25 and X[i, 0] < 65) * 20  # age score
            score += (X[i, 1] > 30000) * 25  # income score
            score += (X[i, 2] > 10000) * 20  # assets score
            score += X[i, 3] * 10  # previous visits score
            score += (X[i, 4] > 80) * 15  # document completeness
            score += (X[i, 8] == 0) * 10  # employed
            
            if score > 80:
                y.append(0)  # Approved
            elif score > 40:
                y.append(2)  # Pending
            else:
                y.append(1)  # Rejected
        
        # Train model
        self.model = RandomForestClassifier(n_estimators=100, random_state=42, max_depth=10)
        self.model.fit(X, y)
        
        # Save model
        model_path = os.path.join(os.path.dirname(__file__), 'visa_model.pkl')
        with open(model_path, 'wb') as f:
            pickle.dump(self.model, f)
    
    def _encode_features(self, applicant_data):
        """Encode categorical features and prepare feature vector"""
        features = []
        
        # Numerical features
        features.append(applicant_data.get('age', 25))
        features.append(applicant_data.get('income', 40000))
        features.append(applicant_data.get('assets', 5000))
        features.append(applicant_data.get('previous_visits', 0))
        features.append(applicant_data.get('document_completeness', 80))
        features.append(applicant_data.get('days_in_country', 0))
        
        # Categorical features encoding
        nationality_map = {
            'USA': 0, 'UK': 1, 'Canada': 2, 'India': 3, 'China': 4,
            'Mexico': 5, 'Brazil': 6, 'Germany': 7, 'France': 8, 'Other': 9
        }
        education_map = {
            'High School': 0, 'Bachelor': 1, 'Master': 2, 'PhD': 3, 'Other': 4
        }
        employment_map = {
            'Employed': 0, 'Self-employed': 1, 'Student': 2, 'Unemployed': 3
        }
        
        nationality = applicant_data.get('nationality', 'Other')
        features.append(nationality_map.get(nationality, 9))
        
        education = applicant_data.get('education_level', 'Bachelor')
        features.append(education_map.get(education, 4))
        
        employment = applicant_data.get('employment_status', 'Employed')
        features.append(employment_map.get(employment, 3))
        
        return np.array(features).reshape(1, -1)
    
    def predict(self, applicant_data):
        """
        Predict visa status for an applicant
        
        Args:
            applicant_data: dict with keys like 'age', 'income', 'education_level', etc.
        
        Returns:
            tuple: (prediction_label, confidence_score)
        """
        # Encode features
        X = self._encode_features(applicant_data)
        
        # Get prediction and probability
        prediction_idx = self.model.predict(X)[0]
        probabilities = self.model.predict_proba(X)[0]
        confidence = np.max(probabilities)
        
        # Map to labels
        label_map = {0: 'Approved', 1: 'Rejected', 2: 'Pending'}
        prediction_label = label_map[prediction_idx]
        
        return prediction_label, confidence
