import pandas as pd
from .model_loader import pipeline


def make_prediction(data):

    input_data = pd.DataFrame([{
        "age": data.age,
        "job": data.job,
        "marital": data.marital,
        "education": data.education,
        "default": data.default,
        "housing": data.housing,
        "loan": data.loan,
        "contact": data.contact,
        "month": data.month,
        "day_of_week": data.day_of_week,
        "duration": data.duration,
        "campaign": data.campaign,
        "pdays": data.pdays,
        "previous": data.previous,
        "poutcome": data.poutcome,
        "emp.var.rate": data.emp_var_rate,
        "cons.price.idx": data.cons_price_idx,
        "cons.conf.idx": data.cons_conf_idx,
        "euribor3m": data.euribor3m,
        "nr.employed": data.nr_employed
    }])

    prediction = pipeline.predict(input_data)[0]

    probabilities = pipeline.predict_proba(input_data)[0]
    classes = pipeline.classes_

    probability = dict(zip(classes, probabilities))

    return {
        "prediction": prediction,
        "probability": float(probability[prediction])
    }