# Javis - Local AI

Javis is a local voice assistant powered by Ollama and Vosk. It defaults to `qwen3.5:0.8b` for quicker replies on an 8 GB laptop and keeps `qwen3.5:4b` available in the model selector.

## Run

1. Install Node.js and Ollama.
2. Install the chat model with `ollama pull qwen3.5:0.8b`.
3. In this folder, run `npm install` once, then `npm start`.
4. Open `http://127.0.0.1:4173/`.

## Offline voice input

Javis includes the Vosk WebAssembly engine and English model for local speech recognition. On page load it requests microphone access and loads the speech model. Microphone audio is processed in the browser and is not sent to a speech service. Allow microphone access when the browser asks.

Voice input uses extra memory while listening. Chat still uses the selected Ollama model and keeps its 15-minute warm-model setting. Voice transcription has not yet been verified in the ChatGPT in-app browser; use Chrome or Edge for the first microphone check.

When the page opens, Javis starts hands-free listening after the browser grants microphone access. Speak naturally and pause; it sends the phrase automatically, keeps the recognized words off screen, speaks its answer when a local English speech voice is available, then listens again. Close the page to end the conversation. Speech recognition and chat use the local machine; the first startup loads the speech model, so it takes longer than text chat.

## Tutorial choices

The supplied tutorial demonstrates LiveKit voice agents, a cloud Gemini model, web search, camera vision, browser automation, and a Flutter client. Javis adopts the voice-agent flow and system prompt while keeping Ollama and Vosk local so the core assistant can work offline. Web search, vision, and computer control remain separate follow-up features; Javis does not claim to have those tools yet.
