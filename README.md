# Yabah — Local AI

Yabah is a small local chat app powered by Ollama. It defaults to `qwen3.5:0.8b` for quicker replies on an 8 GB laptop and keeps `qwen3.5:4b` available in the model selector.

## Run

1. Install Node.js and Ollama.
2. Install the chat model with `ollama pull qwen3.5:0.8b`.
3. In this folder, run `npm install` once, then `npm start`.
4. Open `http://127.0.0.1:4173/`.

## Offline voice input

Yabah includes the Vosk WebAssembly engine and English model for local speech recognition. The model is loaded only after you press the microphone button, so it does not slow normal chat startup. Microphone audio is processed in the browser and is not sent to a speech service. Allow microphone access when the browser asks.

Voice input uses extra memory while listening. Chat still uses the selected Ollama model and keeps its 15-minute warm-model setting. Voice transcription has not yet been verified in the ChatGPT in-app browser; use Chrome or Edge for the first microphone check.

In voice conversation mode, click the microphone once and speak. Yabah sends the recognized phrase after a short pause, speaks the answer when a local English speech voice is available, then listens again. Click the stop button to end the conversation. The first voice turn loads the speech model, so its startup is slower than text chat.
