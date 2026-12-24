# Project status

- **Project:** Yabah, a local assistant that starts with fast chat, then adds voice and computer control.
- **Stack:** Node.js HTTP server, single-page HTML/JavaScript, Ollama; Vosk Browser WebAssembly for optional local speech recognition.
- **Current stage:** Fast local chat is implemented; hands-free voice conversation is integrated but not fully verified in the in-app browser.
- **Completed:** Chat streams Ollama responses; `qwen3.5:0.8b` is selected by default; Ollama model keep-alive is 15 minutes; speech assets load only when voice is requested; speech pauses trigger automatic send; voice mode resumes listening after a reply; microphone requests time out after 15 seconds.
- **Current task:** Verify microphone permission, transcription, and reply playback in Chrome or Edge.
- **Outstanding tasks:** Verify microphone permission and transcription in Chrome or Edge; test local speech output on this laptop; begin computer control only after voice is stable.
- **Files created or modified:** `app.mjs`, `README.md`, `package.json`, `package-lock.json`, `.gitignore`, `THIRD_PARTY_NOTICES.md`, `assets/vosk-model-small-en-us-0.15.tar.gz`.
- **Known errors:** In the ChatGPT in-app browser, the local speech model reached “ready” but microphone access stayed pending. Speech transcription is therefore unverified. The browser preview does not show an explicit permission prompt.
- **Key decisions:** Keep `qwen3.5:0.8b` as the default for this 8 GB laptop. Load the 40 MB compressed speech model on demand so normal chat startup does not pay that cost.
- **Next step:** Run the project in Chrome or Edge, allow microphone access, and verify one complete spoken question and spoken answer without pressing Send.
