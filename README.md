
# Bank Marketing Prediction V2

### End-to-End Machine Learning Application with FastAPI Integration

![Python](https://img.shields.io/badge/Python-3.10.11-blue)
![Scikit-learn](https://img.shields.io/badge/Scikit--learn-1.7.2-orange)
![FastAPI](https://img.shields.io/badge/FastAPI-0.141.1-009688)
![Machine Learning](https://img.shields.io/badge/Machine-Learning-blueviolet)
![Status](https://img.shields.io/badge/Status-Completed-success)

## Project Overview

Bank Marketing Prediction V2 is an end-to-end machine learning application developed to predict whether a customer will subscribe to a bank term deposit based on demographic information, financial attributes, marketing campaign interactions and economic indicators.

The project explores multiple classification approaches, class imbalance handling techniques and hyperparameter optimisation.

The selected machine learning pipeline is integrated into a FastAPI backend and connected to a web-based prediction interface, demonstrating the transition from model experimentation to application-level inference.

## Project Objectives

- Perform exploratory data analysis on bank marketing data.
- Understand the impact of class imbalance on classification performance.
- Compare multiple machine learning models.
- Evaluate class weighting and SMOTE-based oversampling.
- Optimise model hyperparameters using cross-validation.
- Integrate preprocessing and classification into a serialised pipeline.
- Expose model inference through a REST API.
- Provide an interactive web interface for predictions.

## Key Features

- End-to-end machine learning workflow.
- Exploratory data analysis and feature preprocessing.
- Multiple classification experiments.
- Class imbalance handling using class weighting and SMOTE.
- Hyperparameter optimisation using RandomizedSearchCV.
- Serialised machine learning pipeline.
- FastAPI-based REST API.
- Pydantic request validation.
- Interactive HTML, CSS and JavaScript frontend.
- Automatic Swagger API documentation.
- Version-pinned runtime dependencies.
- Clean environment installation and inference testing.

## Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Data Processing | Pandas, NumPy |
| Data Visualisation | Matplotlib, Seaborn |
| Machine Learning | Scikit-learn |
| Imbalance Handling | Imbalanced-learn, SMOTE |
| Hyperparameter Tuning | RandomizedSearchCV |
| Model Serialisation | Joblib |
| Backend Framework | FastAPI |
| Input Validation | Pydantic |
| ASGI Server | Uvicorn |
| Frontend | HTML, CSS, JavaScript |
| Template Engine | Jinja2 |
| Development Environment | Jupyter Notebook, VS Code |
| Version Control | Git, GitHub |

## Dataset Overview

The project uses the Bank Marketing dataset, containing customer information and marketing campaign outcomes.

Dataset file: `bank-additional-full.csv`

| Attribute | Value |
|---|---:|
| Total Records | 41,188 |
| Input Features | 20 |
| Target Variables | 1 |
| Total Columns | 21 |
| Training Samples | 32,950 |
| Testing Samples | 8,238 |
| Train-Test Split | 80:20 |
| Random State | 34 |

### Feature Categories

**Customer Demographics**

- Age
- Job
- Marital status
- Education

**Financial Attributes**

- Credit default
- Housing loan
- Personal loan

**Marketing Campaign Information**

- Contact type
- Contact month
- Day of the week
- Contact duration
- Number of campaign contacts
- Days since previous contact
- Previous campaign contacts
- Previous campaign outcome

**Economic Indicators**

- Employment variation rate
- Consumer price index
- Consumer confidence index
- Euribor three-month rate
- Number of employees

### Target Variable

The target variable `y` represents whether the customer subscribed to a term deposit.

- `yes` — Customer subscribed.
- `no` — Customer did not subscribe.

## Class Imbalance Analysis

The dataset contains a significant imbalance between subscribed and non-subscribed customers.

| Target Class | Records | Percentage |
|---|---:|---:|
| No | 36,548 | 88.73% |
| Yes | 4,640 | 11.27% |

The majority-to-minority class ratio is approximately 7.88:1.

A classifier predicting every customer as a non-subscriber could achieve approximately 88.73% accuracy while failing to identify any actual subscribers.

Therefore, precision, recall and F1-score are important evaluation metrics alongside accuracy.


### Dataset Source and Attribution

- Source: UCI Machine Learning Repository
- Dataset: Bank Marketing
- File: bank-additional-full.csv
- Collection Period: May 2008 – November 2010
- Authors: S. Moro, P. Rita and P. Cortez
- Licence: Creative Commons Attribution 4.0 International

Dataset citation:

Moro, S., Rita, P., & Cortez, P. (2014).
Bank Marketing [Dataset].
UCI Machine Learning Repository.

- [Original Dataset](https://doi.org/10.24432/C5K306)
- [Dataset Licence](https://creativecommons.org/licenses/by/4.0/)


## Machine Learning Methodology

### 1. Data Understanding and Exploration

- Dataset inspection.
- Feature distribution analysis.
- Target class distribution analysis.
- Numerical and categorical feature identification.
- Exploratory data visualisation.

### 2. Data Preprocessing

- Numerical and categorical feature separation.
- Categorical feature encoding.
- Feature transformation using preprocessing components.
- Stratified train-test splitting.

### 3. Model Experimentation

Five classification approaches were evaluated:

1. Baseline Random Forest.
2. Class-weighted Random Forest.
3. Logistic Regression.
4. Random Forest with SMOTE.
5. Hyperparameter-tuned Random Forest.

### 4. Hyperparameter Optimisation

RandomizedSearchCV was used to explore Random Forest hyperparameter combinations.

| Configuration | Value |
|---|---|
| Search Method | RandomizedSearchCV |
| Cross-Validation | 5-fold |
| Candidate Configurations | 20 |
| Total Cross-Validation Fits | 100 |
| Optimisation Metric | F1-score |
| Best Cross-Validation F1 | 0.5499 |

### 5. Model Serialisation

The selected preprocessing and classification workflow was integrated into a machine learning pipeline and exported using Joblib.

Model artifact:

`models/bank_marketing_pipeline.pkl`

The exported artifact is an `imblearn.pipeline.Pipeline`, enabling the application to use the existing preprocessing and prediction workflow without retraining the model.

## Model Evaluation

The following results were obtained from the saved experimental outputs in the training notebook.

Precision, recall and F1-score refer to the positive subscription class.

| Model | Accuracy | Precision | Recall | F1-score |
|---|---:|---:|---:|---:|
| Baseline Random Forest | 91.26% | 65.76% | 46.77% | 54.66% |
| Class-weighted Random Forest | 91.04% | 66.67% | 40.95% | 50.73% |
| Logistic Regression | 90.94% | 66.08% | 40.30% | 50.07% |
| Random Forest + SMOTE | 90.84% | 62.63% | 46.23% | 53.19% |
| Tuned Random Forest | 91.07% | 63.87% | 47.63% | 54.57% |

### Selected Model

The hyperparameter-tuned Random Forest was retained as the final application model.

| Hyperparameter | Value |
|---|---|
| n_estimators | 400 |
| max_depth | None |
| min_samples_split | 2 |
| min_samples_leaf | 1 |
| max_features | sqrt |
| bootstrap | False |
| random_state | 34 |

### Final Model Performance

| Metric | Result |
|---|---:|
| Accuracy | 91.07% |
| Precision | 63.87% |
| Recall | 47.63% |
| F1-score | 54.57% |

### Confusion Matrix

| Actual / Predicted | No | Yes |
|---|---:|---:|
| No | 7,060 | 250 |
| Yes | 486 | 442 |

### Experimental Findings

- The baseline Random Forest achieved the highest accuracy and F1-score among the evaluated models.
- The class-weighted Random Forest achieved the highest positive-class precision.
- The tuned Random Forest achieved the highest positive-class recall.
- Hyperparameter optimisation did not produce an improvement across every evaluation metric.
- Compared with the baseline Random Forest, the tuned model identified eight additional subscribers while producing 24 additional false positives.
- The selected model represents a recall-oriented trade-off rather than an overall performance improvement.
- Class imbalance remains a significant challenge despite the evaluated optimisation techniques.

## System Architecture

### Model Development Workflow

```mermaid
flowchart TD
    A[Bank Marketing Dataset] --> B[Exploratory Data Analysis]
    B --> C[Stratified Train-Test Split]
    C --> D[Feature Preprocessing]
    D --> E[Model Experimentation]
    E --> F[Class Imbalance Handling]
    F --> G[Hyperparameter Optimisation]
    G --> H[Model Evaluation]
    H --> I[Selected ML Pipeline]
    I --> J[Joblib Model Artifact]
```

### Application Inference Workflow

```mermaid
flowchart TD
    A[User Interface] --> B[JavaScript Request]
    B --> C[FastAPI POST /predict]
    C --> D[Pydantic Input Validation]
    D --> E[Prediction Module]
    E --> F[Pandas DataFrame]
    F --> G[Serialised ML Pipeline]
    G --> H[Predicted Class and Probability]
    H --> I[JSON Response]
    I --> J[Display Prediction]
```

## Repository Structure

```text
Bank-Marketing-Prediction-v2/
│
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── model_loader.py
│   ├── predict.py
│   └── schemas.py
|
├── assets/
│   ├── application_interface.png
│   ├── prediction_result.png
│   └── swagger_api.png
│
├── data/
│   └── bank-additional-full.csv
│
├── models/
│   └── bank_marketing_pipeline.pkl
│
├── notebooks/
│   └── model_training.ipynb
│
├── static/
│   ├── script.js
│   └── style.css
│
├── templates/
│   └── index.html
│
├── .gitignore
├── .python-version
├── requirements.txt
├── requirements-dev.txt
└── README.md
```

## Application Components

| Component | Responsibility |
|---|---|
| main.py | FastAPI configuration, routes and template rendering |
| model_loader.py | Loading the serialised machine learning pipeline |
| predict.py | Input transformation and model inference |
| schemas.py | Pydantic request validation |
| index.html | Customer input interface |
| script.js | Frontend-to-backend communication |
| style.css | Application styling |
| model_training.ipynb | Data analysis, experimentation and model development |
| requirements.txt | Application runtime dependencies |
| requirements-dev.txt | Notebook and development dependencies |

## Installation and Setup

### Prerequisites

- Python 3.10
- Git
- A web browser

The application was tested locally using Python 3.10.11 on Windows.

### 1. Clone the Repository

```bash
git clone https://github.com/rajesh5792/Bank-Marketing-Prediction-v2.git
cd Bank-Marketing-Prediction-v2
```

### 2. Create a Virtual Environment

```bash
python -m venv .venv
```

### 3. Activate the Virtual Environment

Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

Linux/macOS:

```bash
source .venv/bin/activate
```

### 4. Install Runtime Dependencies

```bash
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

### 5. Verify Dependency Compatibility

```bash
python -m pip check
```

### 6. Start the Application

Run the following command from the repository root:

```bash
python -m uvicorn app.main:app
```

For development with automatic reloading:

```bash
python -m uvicorn app.main:app --reload
```

### 7. Access the Application

| Interface | URL |
|---|---|
| Web Application | http://127.0.0.1:8000 |
| Swagger UI | http://127.0.0.1:8000/docs |
| ReDoc | http://127.0.0.1:8000/redoc |
| OpenAPI Schema | http://127.0.0.1:8000/openapi.json |

The existing model artifact allows inference without repeating the training process.

## Notebook Development

To install the additional dependencies required for model experimentation:

```bash
python -m pip install -r requirements-dev.txt
```

Launch Jupyter Notebook:

```bash
jupyter notebook
```

Open:

`notebooks/model_training.ipynb`

The notebook uses portable file paths for dataset and model access when executed from the repository root or the notebooks directory.

Running the complete notebook may repeat computationally expensive hyperparameter optimisation and overwrite the existing model artifact.

## REST API Documentation

The application exposes a REST API using FastAPI.

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Render the web interface |
| POST | /predict | Generate a customer subscription prediction |
| GET | /docs | Interactive Swagger documentation |
| GET | /redoc | Alternative API documentation |
| GET | /openapi.json | OpenAPI schema |

### Prediction Request

The `/predict` endpoint accepts customer information as JSON.

Example request:

```json
{
    "age": 40,
    "job": "admin.",
    "marital": "married",
    "education": "university.degree",
    "default": "no",
    "housing": "yes",
    "loan": "no",
    "contact": "cellular",
    "month": "may",
    "day_of_week": "mon",
    "duration": 180,
    "campaign": 2,
    "pdays": 999,
    "previous": 0,
    "poutcome": "nonexistent",
    "emp_var_rate": 1.1,
    "cons_price_idx": 93.994,
    "cons_conf_idx": -36.4,
    "euribor3m": 4.857,
    "nr_employed": 5191.0
}
```

### Prediction Response

Illustrative response:

```json
{
    "prediction": "no",
    "probability": 0.7875
}
```

The probability represents the model-estimated probability of the predicted class, not necessarily the probability of subscription.

The example response is illustrative and is not a verified result for the example request.

## Application Preview

### Customer Input Interface

The web interface allows users to enter customer attributes,
marketing campaign information and economic indicators.

![Application Interface](assets/application_interface.png)

### Prediction Results

The trained machine learning pipeline processes the submitted
information and returns the predicted subscription class
along with its estimated probability.

![Prediction Result](assets/prediction_result.png)

### Interactive API Documentation

FastAPI provides interactive Swagger documentation for
exploring the prediction endpoint and testing API requests.

![Swagger API](assets/swagger_api.png)

## Application Testing and Reproducibility

The application was tested in both the original development environment and a newly created Python 3.10 virtual environment.

| Verification | Status |
|---|---|
| Runtime Dependency Installation | Passed |
| Dependency Compatibility Check | Passed |
| Model Deserialisation | Passed |
| FastAPI Application Startup | Passed |
| Web Interface Rendering | Passed |
| Swagger Documentation Access | Passed |
| Prediction Endpoint Execution | Passed |
| Portable Dataset Path Verification | Passed |
| Portable Model Path Verification | Passed |

The clean environment test confirmed that the application can perform inference using the pinned runtime dependencies without requiring the original notebook development environment.

## Limitations

### Class Imbalance

Despite class weighting, oversampling and hyperparameter optimisation, the selected model identifies fewer than half of the actual subscribers in the evaluated test set.

### Contact Duration

Contact duration is available only during or after customer contact. Its inclusion limits the model's suitability for pre-contact customer targeting and may introduce target-related information leakage in that scenario.

### Synthetic Oversampling

Applying SMOTE to one-hot encoded categorical features may generate synthetic observations that do not represent valid real-world categorical combinations.

### Cross-Validation Methodology

Preprocessing performed before cross-validation may introduce information leakage between validation folds and influence the estimated optimisation performance.

### Model Selection

Multiple models were compared using the same test set. Consequently, the reported final model performance should not be treated as a completely independent evaluation after model selection.

### Logistic Regression Convergence

A convergence warning was observed during the Logistic Regression experiment, which may have affected its reported performance.

### Probability Interpretation

The returned probabilities have not been independently calibrated. They should not be interpreted as guaranteed real-world subscription probabilities.

### Input Validation

The application validates request data types but does not comprehensively enforce realistic economic or customer feature ranges.

### Deployment Scope

The application is a locally tested portfolio project. Production-level authentication, monitoring, scalability and operational security have not been implemented or validated.

## Project Status

Completed — Machine Learning and Backend Integration Project.

The existing model and application functionality have been preserved while repository documentation, dependency management and portability have been improved.

## Disclaimer

This project was developed for educational, experimental and portfolio purposes.

It is not intended to serve as a production banking system or an automated financial decision-making tool.

## Author

**Rajesh Kannan**

Python Developer | Machine Learning | Data Science & Analytics | Backend Developer

- GitHub: https://github.com/rajesh5792
- LinkedIn: https://www.linkedin.com/in/rajesh-kannan-sd/
