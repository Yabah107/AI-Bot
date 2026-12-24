# Project status

- **Project:** Javis, a local voice-first assistant with chat and planned computer control.
- **Stack:** Node.js HTTP server, single-page HTML/JavaScript, Ollama; Vosk Browser WebAssembly for optional local speech recognition.
- **Current stage:** Javis branding and hands-free voice flow are implemented locally; the full microphone-to-spoken-reply loop remains unverified.
- **Completed:** Chat streams Ollama responses; `qwen3.5:0.8b` is selected by default; Ollama model keep-alive is 15 minutes; the page starts hands-free voice on load; speech pauses trigger automatic send without displaying transcripts; voice mode resumes listening after a reply; microphone requests time out after 15 seconds; a concise spoken-response system prompt is included.
- **Current task:** Verify microphone permission, transcription, and reply playback in Chrome or Edge.
- **Outstanding tasks:** Verify microphone permission and transcription in Chrome or Edge; test local speech output on this laptop; begin computer control only after voice is stable.
- **Files created or modified:** `app.mjs`, `README.md`, `STATUS.md`, `package.json`, `package-lock.json`, `.gitignore`, `THIRD_PARTY_NOTICES.md`, `assets/vosk-model-small-en-us-0.15.tar.gz`.
- **Known errors:** The in-app preview does not complete microphone access and reports a timeout. Chrome was opened on the local preview, but microphone access and the full exchange were not verified.
- **Key decisions:** Keep `qwen3.5:0.8b` as the default for this 8 GB laptop. Keep core voice recognition and chat local; the tutorial's cloud Gemini/LiveKit setup would need internet and account/API setup. Load the speech model at startup for automatic listening.
- **Next step:** Verify automatic microphone permission, speech detection, and local reply audio in Chrome; then add computer control as a separately enabled tool.
