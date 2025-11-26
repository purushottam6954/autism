from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import tensorflow as tf
import numpy as np
from PIL import Image
import io

# Load trained model (.h5 file)
# Make sure the model file name is exactly "model.h5"
# Aapka model jo diya gaya tha – usko rename karke model.h5 rakhna
model = tf.keras.models.load_model("model.h5")

# FastAPI app initialization
app = FastAPI(
    title="Autism Detection API",
    description="Deep Learning based Autism Risk Screening (Image-Based)",
    version="1.0"
)

# 🟢 CORS Middleware (Frontend-Backend connection ke liye zaroori)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],       # Allow all origins (use "http://localhost:3000" for limited access)
    allow_credentials=True,
    allow_methods=["*"],       # Allow all methods (POST, GET, etc.)
    allow_headers=["*"],       # Allow all headers
)

# 🧠 Prediction route
@app.post("/predict")
async def predict_autism(file: UploadFile = File(...)):
    """
    Detect Autism Risk using deep learning model
    Input: Uploaded image file
    Output: Risk Score & Risk Label
    """

    # Read image as bytes
    contents = await file.read()

    # Convert bytes → image
    image = Image.open(io.BytesIO(contents)).convert("RGB")

    # Resize image to (256, 256) as expected by model
    image = image.resize((256, 256))

    # Normalize and prepare for model
    img_array = np.array(image) / 255.0
    img_array = np.expand_dims(img_array, axis=0)  # Shape → (1, 256, 256, 3)

    # CNN Model prediction
    prediction = float(model.predict(img_array)[0][0])

    # ℹ IMPORTANT: Logic reverse fix
    # Lower score → Higher autism risk
    risk = "High ASD Risk" if prediction <= 0.5 else "Low ASD Risk"

    return {
        "risk_score": 1-round(prediction, 4),
        "risk_label": risk,
        "note": "⚠ This AI tool is for screening only. Please consult a medical expert for clinical diagnosis."
    }

# 🌐 Root endpoint
@app.get("/")
def home():
    return {"message": "Autism Detection API is Running Successfully!"}
