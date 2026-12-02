import os
import google.generativeai as genai

os.environ['GEMINI_API_KEY'] = 'AIzaSyA2ZpSH51nOgtEc_60RdBj-DaLT76sf_BA'
genai.configure(api_key=os.environ['GEMINI_API_KEY'])

print("Available models:")
for model in genai.list_models():
    if 'generateContent' in model.supported_generation_methods:
        print(f"- {model.name}")