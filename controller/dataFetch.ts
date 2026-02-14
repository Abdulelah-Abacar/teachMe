export const getChatCompletion = async (
  message: [{ role: string; content: string }]
) => {
  const options = {
    method: "POST",
    body: JSON.stringify({
      messages: message,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  };

  try {
    const res = await fetch("/api/create-chat-completion", options);
    const data = await res.json();
    return { data, status: res.status };
  } catch (error) {
    console.error(error);
  }
};

export const getTranscription = async (mediaBlobUrl: string) => {
  let file = await fetch(mediaBlobUrl).then((r) => r.blob());

  const formData = new FormData();
  formData.append("file", file);
  try {
    const response = await fetch("/api/speech-to-text", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    return { data };
  } catch (error) {
    console.error(error);
  }
};

export const getTextCompletion = async (prompt: string) => {
  const options = {
    method: "POST",
    body: JSON.stringify({
      prompt: prompt,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  };

  try {
    const response = await fetch("/api/create-text-completion", options);
    const data = await response.json();
    return { status: response.status, data };
  } catch (error) {
    console.error(error);
  }
};

export const getTextSpeech = async (text: string) => {
  const speech = new SpeechSynthesisUtterance();

  // Set the text and voice of the speech
  speech.text = text;
  speech.voice = window.speechSynthesis.getVoices()[0];

  // Speak the speech
  window.speechSynthesis.speak(speech);
};
