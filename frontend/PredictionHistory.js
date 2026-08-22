import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './PredictionHistory.css';

function PredictionHistory() {
  const [predictions, setPredictions] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPredictions();
    fetchStatistics();
  }, []);

  const fetchPredictions = async () => {
    try {
      const response = await axios.get('/api/predictions');
      setPredictions(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch predictions');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStatistics = async () => {
    try {
      const response = await axios.get('/api/statistics');
      setStatistics(response.data);
    } catch (err) {
      console.error('Failed to fetch statistics', err);
    }
  };

  const refreshData = async () => {
    setLoading(true);
    await fetchPredictions();
    await fetchStatistics();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved':
        return '#4caf50';
      case 'Rejected':
        return '#f44336';
      case 'Pending':
        return '#ff9800';
      default:
        return '#999';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  return (
    <div className="history-container">
      {/* Statistics Section */}
      {statistics && (
        <div className="statistics-section">
          <h3>Overall Statistics</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{statistics.total_predictions}</div>
              <div className="stat-label">Total Predictions</div>
            </div>
            <div className="stat-card approved">
              <div className="stat-number">{statistics.approved}</div>
              <div className="stat-label">Approved</div>
            </div>
            <div className="stat-card rejected">
              <div className="stat-number">{statistics.rejected}</div>
              <div className="stat-label">Rejected</div>
            </div>
            <div className="stat-card pending">
              <div className="stat-number">{statistics.pending}</div>
              <div className="stat-label">Pending</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{statistics.approval_rate}%</div>
              <div className="stat-label">Approval Rate</div>
            </div>
          </div>
        </div>
      )}

      {/* History Section */}
      <div className="history-section">
        <div className="history-header">
          <h3>Prediction History</h3>
          <button 
            className="btn btn-refresh"
            onClick={refreshData}
            disabled={loading}
          >
            🔄 Refresh
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <div className="loading">Loading predictions...</div>
        ) : predictions.length === 0 ? (
          <div className="empty-state">
            <p>No predictions yet. Submit a form to see results here.</p>
          </div>
        ) : (
          <div className="predictions-table">
            <table>
              <thead>
                <tr>
                  <th>Applicant Name</th>
                  <th>Status</th>
                  <th>Confidence</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {predictions.map((pred) => (
                  <tr key={pred.id}>
                    <td className="name">{pred.applicant_name}</td>
                    <td>
                      <span 
                        className="status-badge"
                        style={{ backgroundColor: getStatusColor(pred.prediction_result) }}
                      >
                        {pred.prediction_result}
                      </span>
                    </td>
                    <td className="confidence">{pred.confidence}%</td>
                    <td className="date">{formatDate(pred.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default PredictionHistory;
