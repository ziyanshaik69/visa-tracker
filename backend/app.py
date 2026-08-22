from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
import json
from predictor import VisaPredictor

app = Flask(__name__)
CORS(app)

# Database config
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///visa_predictions.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# Initialize predictor
predictor = VisaPredictor()

# Database Model
class PredictionRecord(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    applicant_name = db.Column(db.String(100))
    nationality = db.Column(db.String(50))
    age = db.Column(db.Integer)
    education_level = db.Column(db.String(50))
    income = db.Column(db.Float)
    assets = db.Column(db.Float)
    previous_visits = db.Column(db.Integer)
    employment_status = db.Column(db.String(50))
    document_completeness = db.Column(db.Integer)  # 0-100
    days_in_country = db.Column(db.Integer)
    prediction_result = db.Column(db.String(20))  # Approved, Rejected, Pending
    confidence = db.Column(db.Float)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'applicant_name': self.applicant_name,
            'prediction_result': self.prediction_result,
            'confidence': self.confidence,
            'created_at': self.created_at.isoformat()
        }

# Create tables
with app.app_context():
    db.create_all()

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({'status': 'API is running'}), 200

@app.route('/api/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        
        # Extract and validate data
        applicant_data = {
            'nationality': data.get('nationality'),
            'age': int(data.get('age', 0)),
            'education_level': data.get('education_level'),
            'income': float(data.get('income', 0)),
            'assets': float(data.get('assets', 0)),
            'previous_visits': int(data.get('previous_visits', 0)),
            'employment_status': data.get('employment_status'),
            'document_completeness': int(data.get('document_completeness', 0)),
            'days_in_country': int(data.get('days_in_country', 0))
        }
        
        # Get prediction
        prediction, confidence = predictor.predict(applicant_data)
        
        # Save to database
        record = PredictionRecord(
            applicant_name=data.get('applicant_name', 'Anonymous'),
            **applicant_data,
            prediction_result=prediction,
            confidence=confidence
        )
        db.session.add(record)
        db.session.commit()
        
        return jsonify({
            'prediction': prediction,
            'confidence': round(confidence * 100, 2),
            'message': f'Visa prediction: {prediction}',
            'record_id': record.id
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@app.route('/api/predictions', methods=['GET'])
def get_predictions():
    try:
        records = PredictionRecord.query.order_by(PredictionRecord.created_at.desc()).limit(20).all()
        return jsonify([record.to_dict() for record in records]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@app.route('/api/predictions/<int:record_id>', methods=['GET'])
def get_prediction(record_id):
    try:
        record = PredictionRecord.query.get(record_id)
        if not record:
            return jsonify({'error': 'Prediction not found'}), 404
        
        return jsonify({
            'id': record.id,
            'applicant_name': record.applicant_name,
            'nationality': record.nationality,
            'age': record.age,
            'education_level': record.education_level,
            'income': record.income,
            'assets': record.assets,
            'previous_visits': record.previous_visits,
            'employment_status': record.employment_status,
            'document_completeness': record.document_completeness,
            'days_in_country': record.days_in_country,
            'prediction_result': record.prediction_result,
            'confidence': round(record.confidence * 100, 2),
            'created_at': record.created_at.isoformat()
        }), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@app.route('/api/statistics', methods=['GET'])
def get_statistics():
    try:
        total = PredictionRecord.query.count()
        approved = PredictionRecord.query.filter_by(prediction_result='Approved').count()
        rejected = PredictionRecord.query.filter_by(prediction_result='Rejected').count()
        pending = PredictionRecord.query.filter_by(prediction_result='Pending').count()
        
        return jsonify({
            'total_predictions': total,
            'approved': approved,
            'rejected': rejected,
            'pending': pending,
            'approval_rate': round((approved / total * 100) if total > 0 else 0, 2)
        }), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
