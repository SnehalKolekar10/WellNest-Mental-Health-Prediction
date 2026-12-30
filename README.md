# WellNest – Student Mental Health Prediction

### Understand Your Digital Habits. Nurture Your Mental Well-being.

WellNest is a machine learning-powered web application designed to estimate student mental health scores using lifestyle patterns, academic activities, stress levels, and social media usage habits.

The application combines a trained Random Forest model with a FastAPI backend and an interactive, responsive frontend to provide predictions and general wellness suggestions based on user inputs.

---

## Project Overview

Students' daily routines involve several factors, including sleep, academic workload, physical activity, stress, and digital media consumption. Understanding these patterns can help encourage greater awareness of personal well-being.

WellNest collects relevant lifestyle and social media usage information, processes the inputs through a trained machine learning model, and returns an estimated mental health score.

**Project Objectives:**
- Apply machine learning to student lifestyle and well-being data.
- Explore relationships between digital habits and mental health scores.
- Build an interactive application for model predictions.
- Integrate a machine learning model with a REST API.
- Present prediction results through a user-friendly interface.

## Key Features

- **Machine Learning Prediction:** Uses a trained Random Forest model to estimate a mental health score.
- **Lifestyle Analysis:** Considers sleep, study hours, physical activity, and stress levels.
- **Digital Behaviour Assessment:** Includes social media platform preferences, usage duration, and daily phone unlocks.
- **REST API Integration:** Connects the frontend with the ML model through FastAPI.
- **Input Validation:** Validates user inputs using Pydantic.
- **Interactive Interface:** Provides a responsive and easy-to-use wellness assessment form.
- **Wellness Suggestions:** Displays general lifestyle suggestions based on submitted answers.

## Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Python, JavaScript |
| Machine Learning | Scikit-learn |
| Data Processing | Pandas, NumPy |
| Backend | FastAPI |
| Data Validation | Pydantic |
| Model Serialization | Joblib |
| Frontend | HTML5, CSS3, JavaScript |
| Development Tools | Jupyter Notebook, VS Code |

## Machine Learning Workflow

1. **Data Collection:** Work with student social media and mental health-related data.
2. **Data Preprocessing:** Prepare the dataset and handle the input features required for model training.
3. **Exploratory Data Analysis:** Explore lifestyle, academic, and social media usage patterns.
4. **Model Development:** Train a Random Forest machine learning model.
5. **Model Serialization:** Save the trained model using Joblib.
6. **Backend Development:** Load the trained model into FastAPI and create a prediction endpoint.
7. **Frontend Integration:** Connect the user interface to the backend using JavaScript Fetch API.
8. **Prediction:** Return the estimated mental health score and display the result.

## Input Features

The application uses the following student-related features:

| Feature Category | Input Features |
|---|---|
| Personal Information | Age, Gender, Country |
| Academic Information | Academic Level, Study Hours |
| Social Media Behaviour | Most Used Platform, Purpose of Use, Average Daily Usage Hours |
| Digital Activity | Daily Phone Unlocks |
| Lifestyle | Physical Activity Hours, Sleep Hours |
| Well-being | Stress Level |

## Application Screenshots

### 1. Homepage
![WellNest Homepage](screenshots/homepage.png)

### 2. Prediction Form
![WellNest Prediction Form](screenshots/prediction-form.png)

### 3. Prediction Result
![WellNest Prediction Result](screenshots/prediction-result.png)

## Project Structure

```text
WellNest/
│
├── index.html
├── style.css
├── script.js
│
├── main.py
├── Mental_Health_Model.pkl
│
├── MentalHealthPrediction.ipynb
├── requirements.txt
├── hero-illustration.png
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/WellNest-Mental-Health-Prediction.git
cd WellNest-Mental-Health-Prediction
```

### 2. Create a Virtual Environment

```bash
python -m venv venv
```

Activate the environment on Windows:

```bash
venv\Scripts\activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Start the FastAPI Backend

```bash
python -m uvicorn main:app --reload
```

The backend will run at:

`http://127.0.0.1:8000`

Access the interactive API documentation:

`http://127.0.0.1:8000/docs`

### 5. Launch the Frontend

Open `index.html` using the VS Code Live Server extension.

Ensure the FastAPI backend is running so the frontend can communicate with the prediction API.

## API Integration

**Prediction Endpoint**

`POST /predict`

The frontend sends student information as a JSON request to the FastAPI backend.

**Example Request:**

```json
{
  "age": 21,
  "gender": "Female",
  "country": "India",
  "academic_level": "Undergraduate",
  "most_used_platform": "Instagram",
  "purpose_of_use": "Entertainment",
  "avg_daily_usage_hours": 4.5,
  "daily_unlocks": 55,
  "study_hours": 6,
  "physical_activity_hours": 1,
  "sleep_hours_per_night": 7,
  "stress_level": "Medium"
}
```

**Example Response:**

```json
{
  "predicted_mental_health_score": 7.25
}
```

*The response above is illustrative; actual predictions depend on the trained model and submitted inputs.*

## Future Improvements

- Improve model performance through systematic hyperparameter tuning.
- Add model evaluation metrics and comparative algorithm analysis.
- Enhance visual analytics for lifestyle patterns.
- Deploy the frontend and backend to cloud platforms.
- Improve accessibility and user experience.

## Disclaimer

WellNest is an educational machine learning project developed for awareness and learning purposes. Its predictions are estimates generated by a trained model and must not be interpreted as clinical assessments, medical diagnoses, or professional mental health advice.

## Author

**Snehal Kolekar**

Computer Engineering Student | Aspiring Data Scientist

**Areas of Interest:** Data Science, Machine Learning, Data Analytics

---

If you find this project interesting, feel free to explore the repository!