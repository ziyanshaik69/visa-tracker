# 🛂 Visa Status Predictor

A full-stack web application that predicts visa application outcomes (Approved, Rejected, or Pending) based on applicant information.

**🚀 [LIVE DEMO](https://your-site.netlify.app)** | Deploy to Netlify in 5 minutes!

## Quick Deploy to Netlify (FREE)

See [DEPLOYMENT.md](DEPLOYMENT.md) for step-by-step instructions to deploy to Netlify instantly!

### One-Click Deploy
1. Fork this repo on GitHub
2. Go to [Netlify.com](https://netlify.com)
3. Connect your GitHub repo
4. Deploy! 🎉

*Your site works standalone with demo data OR connect a backend for real predictions.*

## Features

✨ **Prediction Form**
- Input personal information (age, nationality, education)
- Provide financial details (income, assets)
- Include travel history and document status
- Get instant prediction with confidence score

📊 **Statistics Dashboard**
- View prediction history
- Track approval rates
- Analyze overall statistics
- Real-time data updates

🔒 **Database Storage**
- Persistent storage of all predictions
- SQLite database
- Easy data retrieval and analysis

## Project Structure

```
visa tracker/
├── backend/                 # Flask API backend
│   ├── app.py              # Main Flask application
│   ├── predictor.py        # ML prediction model
│   ├── requirements.txt     # Python dependencies
│   └── visa_model.pkl      # Trained model (auto-generated)
├── frontend/               # React web application
│   ├── public/             # Static files
│   ├── App.js              # Main App component
│   ├── App.css             # App styles
│   ├── PredictionForm.js   # Form component
│   ├── PredictionForm.css  # Form styles
│   ├── PredictionHistory.js # History component
│   ├── PredictionHistory.css # History styles
│   ├── index.js            # Entry point
│   ├── index.css           # Global styles
│   └── package.json        # Frontend dependencies
├── venv/                   # Python virtual environment
└── visa_tracker_1.xlsx     # Sample visa data
```

## Prerequisites

- Python 3.8+
- Node.js 14+
- npm or yarn

## Installation

### Backend Setup

1. **Activate virtual environment**
   ```bash
   cd "c:\Users\ACER\visa tracker"
   venv\Scripts\activate   # Windows
   # or
   source venv/bin/activate  # macOS/Linux
   ```

2. **Install dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

3. **Run the Flask server**
   ```bash
   python app.py
   ```
   The API will be available at `http://localhost:5000`

### Frontend Setup

1. **Install dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start the React development server**
   ```bash
   npm start
   ```
   The application will open at `http://localhost:3000`

## API Endpoints

### Predict Visa Status
**POST** `/api/predict`

Request body:
```json
{
  "applicant_name": "John Doe",
  "nationality": "USA",
  "age": 30,
  "education_level": "Bachelor",
  "income": 50000,
  "assets": 20000,
  "previous_visits": 2,
  "employment_status": "Employed",
  "document_completeness": 90,
  "days_in_country": 5
}
```

Response:
```json
{
  "prediction": "Approved",
  "confidence": 87.5,
  "message": "Visa prediction: Approved",
  "record_id": 1
}
```

### Get Prediction History
**GET** `/api/predictions`

Returns list of last 20 predictions with applicant details and outcomes.

### Get Specific Prediction
**GET** `/api/predictions/<id>`

Returns detailed information about a specific prediction.

### Get Statistics
**GET** `/api/statistics`

Returns overall statistics:
```json
{
  "total_predictions": 15,
  "approved": 10,
  "rejected": 3,
  "pending": 2,
  "approval_rate": 66.67
}
```

### Health Check
**GET** `/api/health`

Confirms API is running.

## Input Parameters

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| applicant_name | string | Yes | Full name of applicant |
| nationality | string | No | Country of origin |
| age | integer | Yes | Age (18-100) |
| education_level | string | No | Highest education level |
| income | float | Yes | Annual income in USD |
| assets | float | No | Financial assets in USD |
| previous_visits | integer | No | Number of previous visits |
| employment_status | string | No | Current employment status |
| document_completeness | integer | No | Completeness of documents (0-100) |
| days_in_country | integer | No | Days spent in country |

## Prediction Model

The application uses a **Random Forest Classifier** trained on visa application data with the following factors:

- **Personal Info**: Age, nationality, education level
- **Financial**: Annual income, total assets
- **Travel History**: Previous visits to destination
- **Documentation**: Document completeness percentage
- **Employment**: Current employment status
- **Duration**: Days already spent in country

### Prediction Outcomes

- **Approved** 🟢: Visa likely to be approved
- **Rejected** 🔴: Visa likely to be rejected
- **Pending** 🟡: Outcome uncertain, may need additional review

Each prediction includes a confidence score (0-100%) indicating the model's certainty.

## Configuration

### Environment Variables (Optional)

Create a `.env` file in the backend directory:

```
FLASK_ENV=development
FLASK_DEBUG=True
DATABASE_URL=sqlite:///visa_predictions.db
```

## Adding Your Own Data

To improve predictions with your visa data:

1. **Prepare your data** as CSV with the same columns as the model expects
2. **Retrain the model** by modifying `predictor.py`:
   ```python
   # Load your data and retrain
   model._train_initial_model()
   ```
3. **Restart the backend server**

## Troubleshooting

### Backend won't start
- Ensure Python 3.8+ is installed
- Activate virtual environment
- Check if port 5000 is available
- Verify all dependencies are installed: `pip install -r requirements.txt`

### Frontend won't start
- Ensure Node.js 14+ is installed
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check if port 3000 is available

### CORS Errors
- The backend includes CORS configuration
- Ensure backend is running on `http://localhost:5000`
- Check that frontend API calls use correct endpoint

### Database Issues
- The SQLite database is created automatically
- To reset: delete `visa_predictions.db` in the backend folder
- Database recreates on next API call

## Development

### Backend Technologies
- Flask: Python web framework
- SQLAlchemy: ORM for database
- scikit-learn: Machine learning
- Flask-CORS: Cross-origin requests

### Frontend Technologies
- React: UI library
- Axios: HTTP client
- CSS3: Styling

## Future Enhancements

- [ ] User authentication and accounts
- [ ] Detailed prediction explanations
- [ ] Multiple country support with country-specific rules
- [ ] File upload for document verification
- [ ] API rate limiting
- [ ] Prediction tracking over time
- [ ] Advanced analytics dashboard
- [ ] Export predictions to PDF/CSV
- [ ] Mobile app version
- [ ] Real integration with actual visa data

## Disclaimer

⚠️ **Important**: This tool is for informational and educational purposes only. It provides predictions based on trained models and should not be considered as official visa approval guidance. Actual visa decisions depend on many factors and are made by immigration authorities. Always consult official immigration resources and professional advisors for accurate information.

## License

MIT License - feel free to use and modify for your needs.

## Support

For issues or questions, create an issue in the repository or contact the development team.

---

**Last Updated**: August 22, 2024
