function VoiceInput({ setQuestion }) {
  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    const recognition = new SpeechRecognition();

    recognition.onresult = (event) => {
      setQuestion(event.results[0][0].transcript);
    };

    recognition.start();
  };

  return (
  <button className="mic-btn" onClick={startListening}>
    🎙️
  </button>
);

}

export default VoiceInput;