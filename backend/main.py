from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

import os
import google.generativeai as genai

# Configurar API Key (usar variable de entorno en producción)
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "YOUR_API_KEY_HERE") 

model = None
if GEMINI_API_KEY:
    try:
        genai.configure(api_key=GEMINI_API_KEY)
        # Usar el modelo más reciente disponible
        model = genai.GenerativeModel('models/gemini-2.0-flash-exp')
        print("✓ Modelo Gemini 2.0 Flash configurado correctamente")
    except Exception as e:
        print(f"⚠ Error al configurar Gemini: {e}")
        model = None

@app.get("/")
async def root():
    return {"message": "Sitrabot Backend Running"}

@app.get("/ask")
async def ask_gemini(query: str):
    if not model:
        return {"response": "Error: No se pudo inicializar el modelo de IA. Verifica tu API Key en la consola del servidor."}
    
    try:
        response = model.generate_content(query)
        return {"response": response.text}
    except Exception as e:
        return {"response": f"Error al consultar Gemini: {str(e)}"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
