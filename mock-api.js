// Mock API for offline/standalone deployment
// This provides demo data when backend is not available
// Remove this file once you connect the real backend

const MOCK_PREDICTIONS = [
    {
        id: 1,
        applicant_name: "John Doe",
        prediction_result: "Approved",
        confidence: 87.5,
        created_at: new Date().toISOString()
    },
    {
        id: 2,
        applicant_name: "Sarah Smith",
        prediction_result: "Pending",
        confidence: 62.3,
        created_at: new Date(Date.now() - 86400000).toISOString()
    },
    {
        id: 3,
        applicant_name: "Ahmed Khan",
        prediction_result: "Approved",
        confidence: 91.2,
        created_at: new Date(Date.now() - 172800000).toISOString()
    }
];

// Mock API functions
const mockAPI = {
    async predict(formData) {
        // Simulate prediction based on simple rules
        let score = 0;
        
        // Age scoring (25-65 is best)
        if (formData.age >= 25 && formData.age <= 65) score += 20;
        else if (formData.age >= 20 && formData.age < 70) score += 10;
        
        // Income scoring
        if (formData.income > 50000) score += 25;
        else if (formData.income > 30000) score += 15;
        
        // Assets scoring
        if (formData.assets > 20000) score += 20;
        else if (formData.assets > 5000) score += 10;
        
        // Education scoring
        if (["Master", "PhD"].includes(formData.education_level)) score += 15;
        else if (formData.education_level === "Bachelor") score += 10;
        
        // Employment scoring
        if (formData.employment_status === "Employed") score += 10;
        
        // Previous visits scoring
        score += Math.min(formData.previous_visits * 5, 15);
        
        // Document completeness
        score += (formData.document_completeness / 100) * 10;
        
        // Determine outcome
        let prediction, confidence;
        if (score > 80) {
            prediction = "Approved";
            confidence = Math.min(0.95, (score / 100) * 0.99);
        } else if (score > 50) {
            prediction = "Pending";
            confidence = Math.abs(score - 65) / 100;
        } else {
            prediction = "Rejected";
            confidence = Math.min(0.95, (100 - score) / 100 * 0.99);
        }
        
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Return prediction
        return {
            prediction,
            confidence: Math.round(confidence * 100),
            message: `Visa prediction: ${prediction}`,
            record_id: Math.floor(Math.random() * 10000)
        };
    },
    
    async getPredictions() {
        await new Promise(resolve => setTimeout(resolve, 500));
        return MOCK_PREDICTIONS;
    },
    
    async getStatistics() {
        const approved = MOCK_PREDICTIONS.filter(p => p.prediction_result === "Approved").length;
        const rejected = MOCK_PREDICTIONS.filter(p => p.prediction_result === "Rejected").length;
        const pending = MOCK_PREDICTIONS.filter(p => p.prediction_result === "Pending").length;
        const total = MOCK_PREDICTIONS.length;
        
        return {
            total_predictions: total,
            approved,
            rejected,
            pending,
            approval_rate: Math.round((approved / total) * 100)
        };
    },
    
    async health() {
        return { status: "Mock API - Backend not connected" };
    }
};

// Export for use in script.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = mockAPI;
}
window.mockAPI = mockAPI;
