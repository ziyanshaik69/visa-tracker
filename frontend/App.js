import React, { useState } from 'react';
import PredictionForm from './PredictionForm';
import PredictionHistory from './PredictionHistory';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('predictor');
  const [refreshKey, setRefreshKey] = useState(0);

  const handlePredictionComplete = () => {
    // Refresh the history when a new prediction is made
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>🛂 Visa Status Predictor</h1>
          <p>Predict your visa application outcome</p>
        </div>
      </header>

      <nav className="tab-navigation">
        <button
          className={`tab-button ${activeTab === 'predictor' ? 'active' : ''}`}
          onClick={() => setActiveTab('predictor')}
        >
          📋 Prediction Form
        </button>
        <button
          className={`tab-button ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          📊 History & Statistics
        </button>
      </nav>

      <main className="app-content">
        {activeTab === 'predictor' && (
          <div className="tab-content">
            <PredictionForm onPredictionComplete={handlePredictionComplete} />
          </div>
        )}
        
        {activeTab === 'history' && (
          <div className="tab-content">
            <PredictionHistory key={refreshKey} />
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Visa Status Predictor © 2024 | Disclaimer: This is a predictive tool for informational purposes only.</p>
      </footer>
    </div>
  );
}

export default App;
