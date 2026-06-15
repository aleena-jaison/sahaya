/* eslint-disable @typescript-eslint/no-explicit-any */
let activeRecognition: any = null;

export function isSupported(): boolean {
  if (typeof window === "undefined") return false;
  const SpeechRecognition =
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  return !!SpeechRecognition;
}

export function startRecording(): Promise<string> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") {
      return reject(new Error("Speech recognition is only supported in the browser."));
    }

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      return reject(new Error("Web Speech API (SpeechRecognition) is not supported in this browser."));
    }

    // Stop any existing active recording first to avoid overlapping instances
    if (activeRecognition) {
      try {
        activeRecognition.abort();
      } catch (e) {
        console.error(e);
      }
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "ml-IN";
    recognition.continuous = false;
    recognition.interimResults = false;
    activeRecognition = recognition;

    let hasResolved = false;

    recognition.onresult = (event: any) => {
      const result = event.results[0][0].transcript;
      if (result) {
        hasResolved = true;
        resolve(result);
      }
    };

    recognition.onerror = (event: any) => {
      if (hasResolved) return;
      hasResolved = true;
      reject(new Error(event.error || "Speech recognition encountered an error."));
    };

    recognition.onnomatch = () => {
      if (hasResolved) return;
      hasResolved = true;
      reject(new Error("No speech was matching the Malayalam language model."));
    };

    recognition.onend = () => {
      activeRecognition = null;
      // If the recognition ended without resolving a result (e.g. stopped with no input)
      setTimeout(() => {
        if (!hasResolved) {
          hasResolved = true;
          reject(new Error("Speech recognition ended without capturing any text."));
        }
      }, 100);
    };

    try {
      recognition.start();
    } catch (error) {
      hasResolved = true;
      activeRecognition = null;
      reject(error);
    }
  });
}

export function stopRecording(): void {
  if (activeRecognition) {
    try {
      activeRecognition.stop();
    } catch (e) {
      console.error("Failed to stop speech recognition:", e);
    }
  }
}
