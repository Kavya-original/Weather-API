from datetime import datetime
import os
from dotenv import load_dotenv
from fastapi import FastAPI
from pydantic import BaseModel
import requests
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

API_key= os.getenv("API_KEY")

class CityRequest(BaseModel):
    city : str

@app.post("/weather")
def weather(request : CityRequest):
    city=request.city

    url=f"https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_key}&units=metric"

    response=requests.get(url)

    if response.status_code == 200:

        data=response.json()
        result=dict()
        result['name'] = data['name']
        result['weather'] = data['weather'][0]['main']
        result['temperature'] = data['main']['temp']
        result['humidity'] = data['main']['humidity']
        result['atmPressure'] = data['main']['pressure']
        result["windSpeed"] = data["wind"]["speed"]
        lat = data['coord']['lat']
        lon = data['coord']['lon']

        upcoming_url = f"https://api.openweathermap.org/data/2.5/forecast?lat={lat}&lon={lon}&appid={API_key}&units=metric"

    else:
        return {
            "city_error" : "city not found"
        }

    response2 = requests.get(upcoming_url)

    if response2.status_code == 200:
        data = response2.json()
        l=list()
        forecast_list = data["list"]

        for i in [7, 15, 23, 31, 39]:

            if i >= len(forecast_list):
                break

            details = forecast_list[i]

            upcoming_info = {
            "date": details["dt_txt"][:10],
            "day": datetime.strptime(
                details["dt_txt"][:10],
                "%Y-%m-%d"
            ).strftime("%A"),
            "weather": details["weather"][0]["main"]
            }

            l.append(upcoming_info)

        result['forecast'] = l
    
        return result
    else:
        return {
            "forecast_error" : "can't fetch forecast"
        }