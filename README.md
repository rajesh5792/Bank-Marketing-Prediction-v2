# Bank Marketing Prediction

## Project Overview

A machine learning application that predicts whether a customer is likely to subscribe to a bank's marketing campaign.

The project covers the complete machine learning workflow, including data analysis, preprocessing, model comparison, handling class imbalance, hyperparameter tuning, model serialization, and deployment through a FastAPI application.

## Problem Statement

Bank marketing campaigns involve contacting a large number of customers, but only a relatively small proportion may subscribe to the offered service.

The objective of this project is to build a classification model that predicts whether a customer will subscribe to the marketing campaign based on demographic, campaign-related, and economic features.

## Dataset

The project uses the Bank Marketing dataset.

The dataset contains customer information, campaign information, and economic indicators.

### Features Used

- Age
- Job
- Marital Status
- Education
- Default
- Housing Loan
- Personal Loan
- Contact
- Month
- Day of Week
- Duration
- Campaign
- Pdays
- Previous
- Poutcome
- Employment Variation Rate
- Consumer Price Index
- Consumer Confidence Index
- Euribor 3 Month Rate
- Number Employed

## Machine Learning Workflow

### 1. Data Understanding

Exploratory data analysis was performed to understand:

- Feature distributions
- Missing values
- Categorical and numerical variables
- Target distribution
- Class imbalance

### 2. Data Preprocessing

Categorical features were transformed using One-Hot Encoding.

The preprocessing and model were combined into a single Scikit-learn pipeline to ensure that training and prediction use the same transformations.

### 3. Model Experiments

Multiple approaches were evaluated, including:

- Random Forest
- Logistic Regression
- Random Forest with SMOTE
- Hyperparameter tuning using RandomizedSearchCV

### 4. Class Imbalance

The target variable is imbalanced, with the `yes` class representing a minority of observations.

SMOTE was applied to the training data to investigate whether synthetic minority samples could improve minority-class performance.

### 5. Hyperparameter Tuning

RandomizedSearchCV with 5-fold cross-validation was used to search for better Random Forest hyperparameters.

The tuning objective focused on the F1-score of the positive (`yes`) class.

## Final Model

The final model is a Random Forest classifier integrated with the preprocessing pipeline.

The trained pipeline was serialized using Joblib:

```text
models/bank_marketing_pipeline.pkl