// API Configuration
// For local development: http://localhost:5000/api
// For production: Update with your deployed backend URL
const API_BASE_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:5000/api'
    : 'https://your-backend-url.railway.app/api'; // UPDATE THIS with your backend URL

// Flag to track if using mock API
let useMockAPI = true;  

// DOM Elements
const predictionForm = document.getElementById('predictionForm');
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');
const resultSection = document.getElementById('resultSection');
const formError = document.getElementById('formError');
const submitBtn = document.getElementById('submitBtn');
const docSlider = document.getElementById('document_completeness');
const docValue = document.getElementById('docValue');
const refreshBtn = document.getElementById('refreshBtn');

// Update document completeness display
docSlider.addEventListener('input', (e) => {
    docValue.textContent = e.target.value;
});

// Tab Navigation
tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabName = button.getAttribute('data-tab');
        
        // Remove active class from all buttons and contents
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        button.classList.add('active');
        document.getElementById(tabName).classList.add('active');
        
        // Load history when switching to history tab
        if (tabName === 'history') {
            loadPredictions();
            loadStatistics();
        }
    });
});

// Form Submission
predictionForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Hide previous errors
    formError.style.display = 'none';
    formError.textContent = '';
    
    // Validate required fields
    const applicantName = document.getElementById('applicant_name').value;
    const age = document.getElementById('age').value;
    const income = document.getElementById('income').value;
    
    if (!applicantName || !age || !income) {
        showError('Please fill in all required fields');
        return;
    }
    
    // Disable button during submission
    submitBtn.disabled = true;
    submitBtn.textContent = 'Predicting...';
    
    // Collect form data
    const formData = {
        applicant_name: document.getElementById('applicant_name').value,
        nationality: document.getElementById('nationality').value,
        age: parseInt(document.getElementById('age').value),
        education_level: document.getElementById('education_level').value,
        income: parseFloat(document.getElementById('income').value),
        assets: parseFloat(document.getElementById('assets').value) || 0,
        previous_visits: parseInt(document.getElementById('previous_visits').value) || 0,
        employment_status: document.getElementById('employment_status').value,
        document_completeness: parseInt(document.getElementById('document_completeness').value),
        days_in_country: parseInt(document.getElementById('days_in_country').value) || 0
    };
    
    try {
        let result;
        
        if (useMockAPI && window.mockAPI) {
            // Use mock API
            result = await window.mockAPI.predict(formData);
        } else {
            // Use real API
            const response = await fetch(`${API_BASE_URL}/predict`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || 'Prediction failed');
            }
            
            result = await response.json();
        }
        
        displayResult(result);
        
    } catch (error) {
        showError(error.message || 'Error making prediction. Please try again.');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Get Prediction';
    }
});

// Display Prediction Result
function displayResult(result) {
    const statusLower = result.prediction.toLowerCase();
    
    resultSection.className = `result-section result-${statusLower}`;
    resultSection.style.display = 'block';
    
    document.getElementById('statusBadge').textContent = result.prediction;
    document.getElementById('statusBadge').className = `status-badge ${statusLower}`;
    document.getElementById('confidenceText').textContent = `Confidence: ${result.confidence}%`;
    document.getElementById('resultMessage').textContent = result.message;
}

// Show Error Message
function showError(message) {
    formError.textContent = message;
    formError.style.display = 'block';
}

// Load Predictions History
async function loadPredictions() {
    const loadingState = document.getElementById('loadingState');
    const emptyState = document.getElementById('emptyState');
    const tableContainer = document.getElementById('tableContainer');
    const table = document.getElementById('predictionsTable');
    const tableBody = document.getElementById('tableBody');
    const historyError = document.getElementById('historyError');
    
    // Show loading, hide others
    loadingState.style.display = 'block';
    emptyState.style.display = 'none';
    table.style.display = 'none';
    historyError.style.display = 'none';
    tableBody.innerHTML = '';
    
    try {
        let predictions;
        
        if (useMockAPI && window.mockAPI) {
            predictions = await window.mockAPI.getPredictions();
        } else {
            const response = await fetch(`${API_BASE_URL}/predictions`);
            
            if (!response.ok) {
                throw new Error('Failed to load predictions');
            }
            
            predictions = await response.json();
        }
        
        if (predictions.length === 0) {
            loadingState.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }
        
        // Populate table
        predictions.forEach(pred => {
            const row = document.createElement('tr');
            const date = new Date(pred.created_at);
            const formattedDate = date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
            
            row.innerHTML = `
                <td class="name">${pred.applicant_name}</td>
                <td class="status-col">
                    <span class="status-badge ${pred.prediction_result.toLowerCase()}">
                        ${pred.prediction_result}
                    </span>
                </td>
                <td class="confidence-col">${pred.confidence}%</td>
                <td class="date-col">${formattedDate}</td>
            `;
            tableBody.appendChild(row);
        });
        
        loadingState.style.display = 'none';
        table.style.display = 'table';
        
    } catch (error) {
        loadingState.style.display = 'none';
        historyError.textContent = error.message;
        historyError.style.display = 'block';
    }
}

// Load Statistics
async function loadStatistics() {
    const statsSection = document.getElementById('statsSection');
    
    try {
        let stats;
        
        if (useMockAPI && window.mockAPI) {
            stats = await window.mockAPI.getStatistics();
        } else {
            const response = await fetch(`${API_BASE_URL}/statistics`);
            
            if (!response.ok) {
                throw new Error('Failed to load statistics');
            }
            
            stats = await response.json();
        }
        
        // Update statistics display
        document.getElementById('totalPreds').textContent = stats.total_predictions;
        document.getElementById('approvedCount').textContent = stats.approved;
        document.getElementById('rejectedCount').textContent = stats.rejected;
        document.getElementById('pendingCount').textContent = stats.pending;
        document.getElementById('approvalRate').textContent = stats.approval_rate + '%';
        
        statsSection.style.display = 'block';
        
    } catch (error) {
        console.error('Failed to load statistics:', error);
    }
}

// Refresh Button
refreshBtn.addEventListener('click', () => {
    refreshBtn.disabled = true;
    refreshBtn.textContent = '⏳ Loading...';
    
    Promise.all([loadPredictions(), loadStatistics()]).then(() => {
        refreshBtn.disabled = false;
        refreshBtn.textContent = '🔄 Refresh';
    });
});

// Check API Connection on Load
window.addEventListener('load', () => {
    // Test if backend is available
    fetch(`${API_BASE_URL}/health`, { signal: AbortSignal.timeout(5000) })
        .then(response => {
            if (response.ok) {
                console.log('✅ Backend API connected');
                useMockAPI = false;
            } else {
                enableMockAPI();
            }
        })
        .catch(error => {
            console.warn('⚠️ Backend not available, using mock API');
            enableMockAPI();
        });
});

// Enable Mock API Mode
function enableMockAPI() {
    useMockAPI = true;
    
    if (!window.mockAPI) {
        showError('⚠️ Using demo mode with sample data. Connect your backend to see real predictions.');
    }
    
    // Add demo mode indicator
    const header = document.querySelector('.header-content p');
    if (header && !header.textContent.includes('Demo')) {
        header.textContent = '📊 Demo Mode - Predict your visa application outcome (sample data)';
    }
}
