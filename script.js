let speech = new SpeechSynthesisUtterance();
let voices = [];
let voiceselect = document.querySelector("select");

window.speechSynthesis.onvoiceschanged = () => {
    voices = window.speechSynthesis.getVoices();
    speech.voice = voices[0];  // Set default voice

    voices.forEach((voice, i) => {
        voiceselect.options[i] = new Option(voice.name, i);
    });
};

voiceselect.addEventListener("change", () => {
    speech.voice = voices[voiceselect.value];
});

document.querySelector("button").addEventListener("click", () => {
    const text = document.querySelector("textarea").value.trim();
    if (text.length > 0) {
        let utterance = new SpeechSynthesisUtterance(text);
        utterance.voice = speech.voice;
        window.speechSynthesis.speak(utterance);
    } else {
        alert("Please enter some text to speak.");
    }
});
