from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

from .schemas import CustomerData
from .predict import make_prediction


app = FastAPI(
    title="Bank Marketing Prediction API",
    description="API for predicting bank marketing campaign subscription",
    version="1.0.0"
)

app.mount("/static", StaticFiles(directory="static"), name="static")

templates = Jinja2Templates(directory="templates")


@app.get("/")
def home(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={"request": request}
    )


@app.post("/predict")
def predict(customer: CustomerData):
    return make_prediction(customer)