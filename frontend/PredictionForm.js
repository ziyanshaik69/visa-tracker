import React, { useState } from 'react';
import axios from 'axios';
import './PredictionForm.css';

function PredictionForm({ onPredictionComplete }) {
  const [formData, setFormData] = useState({
    applicant_name: '',
    nationality: 'USA',
    age: '',
    education_level: 'Bachelor',
    income: '',
    assets: '',
    previous_visits: '',
    employment_status: 'Employed',
    document_completeness: '80',
    days_in_country: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      // Validate required fields
      if (!formData.applicant_name || !formData.age || !formData.income) {
        setError('Please fill in all required fields');
        setLoading(false);
        return;
      }

      const response = await axios.post('/api/predict', formData);
      
      setResult({
        prediction: response.data.prediction,
        confidence: response.data.confidence,
        message: response.data.message
      });

      if (onPredictionComplete) {
        onPredictionComplete(response.data);
      }

    } catch (err) {
      setError(err.response?.data?.error || 'Error making prediction. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      applicant_name: '',
      nationality: 'USA',
      age: '',
      education_level: 'Bachelor',
      income: '',
      assets: '',
      previous_visits: '',
      employment_status: 'Employed',
      document_completeness: '80',
      days_in_country: ''
    });
    setResult(null);
    setError('');
  };

  return (
    <div className="prediction-form-container">
      <div className="form-section">
        <h2>Visa Status Predictor</h2>
        <p className="subtitle">Enter your information to predict visa approval status</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          {/* Personal Information Section */}
          <fieldset>
            <legend>Personal Information</legend>
            
            <div className="form-group">
              <label htmlFor="applicant_name">Full Name *</label>
              <input
                type="text"
                id="applicant_name"
                name="applicant_name"
                value={formData.applicant_name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="age">Age *</label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="25"
                  min="18"
                  max="100"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="nationality">Nationality</label>
                <select
                  id="nationality"
                  name="nationality"
                  value={formData.nationality}
                  onChange={handleChange}
                >
                  <option>USA</option>
                  <option>UK</option>
                  <option>Canada</option>
                  <option>India</option>
                  <option>China</option>
                  <option>Mexico</option>
                  <option>Brazil</option>
                  <option>Germany</option>
                  <option>France</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="education_level">Education Level</label>
                <select
                  id="education_level"
                  name="education_level"
                  value={formData.education_level}
                  onChange={handleChange}
                >
                  <option>High School</option>
                  <option>Bachelor</option>
                  <option>Master</option>
                  <option>PhD</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="employment_status">Employment Status</label>
                <select
                  id="employment_status"
                  name="employment_status"
                  value={formData.employment_status}
                  onChange={handleChange}
                >
                  <option>Employed</option>
                  <option>Self-employed</option>
                  <option>Student</option>
                  <option>Unemployed</option>
                </select>
              </div>
            </div>
          </fieldset>

          {/* Financial Information Section */}
          <fieldset>
            <legend>Financial Information</legend>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="income">Annual Income (USD) *</label>
                <input
                  type="number"
                  id="income"
                  name="income"
                  value={formData.income}
                  onChange={handleChange}
                  placeholder="40000"
                  min="0"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="assets">Assets (USD)</label>
                <input
                  type="number"
                  id="assets"
                  name="assets"
                  value={formData.assets}
                  onChange={handleChange}
                  placeholder="5000"
                  min="0"
                />
              </div>
            </div>
          </fieldset>

          {/* Travel and Document Section */}
          <fieldset>
            <legend>Travel & Documents</legend>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="previous_visits">Previous Visits</label>
                <input
                  type="number"
                  id="previous_visits"
                  name="previous_visits"
                  value={formData.previous_visits}
                  onChange={handleChange}
                  placeholder="0"
                  min="0"
                />
              </div>

              <div className="form-group">
                <label htmlFor="days_in_country">Days in Country</label>
                <input
                  type="number"
                  id="days_in_country"
                  name="days_in_country"
                  value={formData.days_in_country}
                  onChange={handleChange}
                  placeholder="0"
                  min="0"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="document_completeness">
                Document Completeness (%): {formData.document_completeness}%
              </label>
              <input
                type="range"
                id="document_completeness"
                name="document_completeness"
                value={formData.document_completeness}
                onChange={handleChange}
                min="0"
                max="100"
                step="5"
              />
            </div>
          </fieldset>

          {/* Form Actions */}
          <div className="form-actions">
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Predicting...' : 'Get Prediction'}
            </button>
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={handleReset}
              disabled={loading}
            >
              Reset Form
            </button>
          </div>
        </form>
      </div>

      {/* Result Display */}
      {result && (
        <div className={`result-section result-${result.prediction.toLowerCase()}`}>
          <h3>Prediction Result</h3>
          <div className="result-status">
            <span className={`status-badge ${result.prediction.toLowerCase()}`}>
              {result.prediction}
            </span>
            <span className="confidence">
              Confidence: {result.confidence}%
            </span>
          </div>
          <p className="result-message">{result.message}</p>
        </div>
      )}
    </div>
  );
}

export default PredictionForm;
