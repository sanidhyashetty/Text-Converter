// const textarea = document.querySelector("textarea");
// const button = document.querySelector("button");
// let isSpeaking = true;

// const textToSpeech = () => {
//   const synth = window.speechSynthesis;
//   const text = textarea.value;

//   if (!synth.speaking && text) {
//     const utternace = new SpeechSynthesisUtterance(text);
//     synth.speak(utternace);
//   }

//   if (text.length > 50) {
//     if (synth.speaking && isSpeaking) {
//       button.innerText = "Pause";
//       synth.resume();
//       isSpeaking = false;
//     } else {
//       button.innerText = "Resume";
//       synth.pause();
//       isSpeaking = true;
//     }
//   } else {
//     isSpeaking = false;
//     button.innerText = "Speaking";
//   }

//   setInterval(() => {
//     if (!synth.speaking && !isSpeaking) {
//       isSpeaking = true;
//       button.innerText = "Convert to Speech";
//     }
//   });
// };

// button.addEventListener("click", textToSpeech);


const textarea = document.querySelector("textarea");
const button = document.querySelector("button");
let isSpeaking = false; // Flag to check if speech is playing or paused
let utterance = null;   // Variable to store the utterance
let synth = window.speechSynthesis;  // Speech synthesis instance

const textToSpeech = () => {
  const text = textarea.value;

  if (text && !synth.speaking) {
    // If speech is not playing and text exists, start speaking
    utterance = new SpeechSynthesisUtterance(text);
    utterance.onend = () => {
      // Reset button text when speech ends
      button.innerText = "Convert to Speech";
      isSpeaking = false;
    };
    synth.speak(utterance);
    button.innerText = "Pause"; // Change button text to "Pause"
    isSpeaking = true;
  } else if (synth.speaking && isSpeaking) {
    // If speech is already playing, pause it
    synth.pause();
    button.innerText = "Resume"; // Change button text to "Resume"
    isSpeaking = false;
  } else if (!synth.speaking && !isSpeaking) {
    // If speech is paused, resume it
    synth.resume();
    button.innerText = "Pause"; // Change button text to "Pause"
    isSpeaking = true;
  }

  // Handle the button reset to "Convert to Speech" when the speech ends
  setInterval(() => {
    if (!synth.speaking && !isSpeaking) {
      button.innerText = "Convert to Speech";  // Reset the button text
    }
  });
};

button.addEventListener("click", textToSpeech);

