
document.addEventListener("DOMContentLoaded", function () {

  // 1. Find the character and her controls on the page
  const mascot = document.getElementById("mainMascot");
  const speechBubble = document.getElementById("speechBubble");
  const mouth = document.getElementById("mascot-mouth");
  const nextMessageButton = document.getElementById("nextMessageButton");
  const danceButton = document.getElementById("danceButton");

  // Stop if an important element is missing
  if (!mascot || !speechBubble || !mouth ||
      !nextMessageButton || !danceButton) {
    console.error("Rachel's character is missing an HTML element.");
    return;
  }

  // 2. Things Rachel can say
  const messages = [
    "Hello there! Welcome to my little corner of the internet. ✨",
    "I'm Rachel Ateko. It's lovely to meet you!",
    "I enjoy creating, learning, and exploring new things.",
    "Take a look around. There's a little bit of everything here!",
    "Curious about my journey? You're in the right place.",
    "Don't be shy! Click around and let's explore together. 💕",
    "Every great story starts somewhere. This is one of mine."
  ];

  let messageIndex = 0;
  let mouthTimer = null;
  let danceTimer = null;
  let isDancing = false;

  // 3. Make Rachel speak
  function animateMouth(duration = 1200) {
    clearInterval(mouthTimer);

    const originalMouth = mouth.getAttribute("d");

    const openMouth =
      "M 128 184 Q 150 210 172 184 Q 150 224 128 184";

    let isOpen = false;

    mascot.classList.add("is-speaking");

    mouthTimer = setInterval(function () {
      isOpen = !isOpen;

      mouth.setAttribute(
        "d",
        isOpen ? openMouth : originalMouth
      );
    }, 160);

    setTimeout(function () {
      clearInterval(mouthTimer);
      mouth.setAttribute("d", originalMouth);
      mascot.classList.remove("is-speaking");
    }, duration);
  }

  // 4. Display a message in Rachel's speech bubble
  function showMessage(message) {
    speechBubble.textContent = message;
    animateMouth(1600);
  }

  // 5. Move to the next message when clicked
  function nextMessage() {
    messageIndex = (messageIndex + 1) % messages.length;
    showMessage(messages[messageIndex]);
  }

  nextMessageButton.addEventListener("click", function () {
    if (!isDancing) {
      nextMessage();
    }
  });

  // 6. Make Rachel dance!
  danceButton.addEventListener("click", function () {

    if (isDancing) {
      return;
    }

    isDancing = true;

    mascot.classList.add("is-dancing");
    danceButton.textContent = "You're making me blush! 💕";

    showMessage("Okayyy! Let's have a little dance break! 💃");

    danceTimer = setTimeout(function () {
      mascot.classList.remove("is-dancing");
      danceButton.textContent = "Let's dance! 💃";
      isDancing = false;

      showMessage("That was fun! Now, where were we? ✨");

    }, 3500);
  });

  // 7. Let Rachel greet visitors when the page opens
  showMessage(messages[0]);

  // 8. Give Rachel a new conversation every few seconds
  setInterval(function () {
    if (!isDancing) {
      nextMessage();
    }
  }, 7000);

});
