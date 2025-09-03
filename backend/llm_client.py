"""
Gemini LLM Client Utility
Purpose: Handles requests to Gemini Flash LLM using API key from environment variable.
Structure: load API key from .env, provide function to call LLM.
"""
import os
import requests
from dotenv import load_dotenv

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent"

def call_gemini_llm(prompt: str) -> str:
    """
    Calls Gemini Flash LLM with the given prompt.
    Args:
        prompt (str): The prompt to send to the LLM.
    Returns:
        str: LLM response text.
    Raises:
        RuntimeError: If API key is missing or request fails.
    """
    if not GEMINI_API_KEY:
        raise RuntimeError("GEMINI_API_KEY not set in environment.")
    headers = {
        "Content-Type": "application/json",
        "X-goog-api-key": GEMINI_API_KEY
    }
    data = {
        "contents": [
            {"parts": [{"text": prompt}]}
        ]
    }
    resp = requests.post(GEMINI_URL, headers=headers, json=data, timeout=15)
    if resp.status_code != 200:
        raise RuntimeError(f"Gemini API error: {resp.status_code} {resp.text}")
    result = resp.json()
    # NOTE: Adjust parsing as per Gemini API response structure
    try:
        return result["candidates"][0]["content"]["parts"][0]["text"]
    except Exception:
        raise RuntimeError(f"Unexpected Gemini API response: {result}")
