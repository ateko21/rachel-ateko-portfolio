
document.addEventListener("DOMContentLoaded", function () {

  // =====================================
  // 1. CONNECT TO RACHEL'S HTML ELEMENTS
  // =====================================

  const mascot = document.getElementById("mainMascot");
  const speechBubble = document.getElementById("speechBubble");
  const mouth = document.getElementById("mascot-mouth");
  const nextMessageButton = document.getElementById("nextMessageButton");
  const danceButton = document.getElementById("danceButton");

  // Check that all required elements exist
  if (!mascot || !speechBubble || !mouth ||
      !nextMessageButton || !danceButton) {

    console.error(
      "Rachel's character could not load. Please check the HTML element IDs."
    );

    return;
  }


  // =====================================
  // 2. RACHEL'S CONVERSATION
  // =====================================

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


  // =====================================
  // 3. ANIMATION TIMERS
  // =====================================

  let mouthInterval = null;
  let mouthTimeout = null;
  let danceTimeout = null;
  let isDancing = false;


  // =====================================
  // 4. STOP ANY EXISTING MOUTH MOVEMENT
  // =====================================

  function stopMouthAnimation() {

    if (mouthInterval !== null) {
      clearInterval(mouthInterval);
      mouthInterval = null;
    }

    if (mouthTimeout !== null) {
      clearTimeout(mouthTimeout);
      mouthTimeout = null;
    }

    // Restore the original mouth positioning
    mouth.style.transform = "";

    // Remove the speaking effect
    mascot.classList.remove("is-speaking");
  }


  // =====================================
  // 5. MAKE RACHEL'S MOUTH MOVE
  // =====================================

  function animateMouth(duration = 1400) {

    // Prevent overlapping animations
    stopMouthAnimation();

    mascot.classList.add("is-speaking");

    let mouthIsOpen = false;

    // Start with the original position
    mouth.style.transform = "scaleY(1)";

    // Gently open and close the existing mouth
    mouthInterval = setInterval(function () {

      mouthIsOpen = !mouthIsOpen;

      if (mouthIsOpen) {
        mouth.style.transform = "scaleY(1.18)";
      } else {
        mouth.style.transform = "scaleY(1)";
      }

    }, 180);


    // Stop moving after the message
    mouthTimeout = setTimeout(function () {

      stopMouthAnimation();

    }, duration);
  }


  // =====================================
  // 6. DISPLAY A MESSAGE
  // =====================================

  function showMessage(message) {

    speechBubble.textContent = message;

    animateMouth(1600);
  }


  // =====================================
  // 7. MOVE TO THE NEXT MESSAGE
  // =====================================

  function nextMessage() {

    messageIndex = (messageIndex + 1) % messages.length;

    showMessage(messages[messageIndex]);
  }

  nextMessageButton.addEventListener("click", function () {

    if (!isDancing) {
      nextMessage();
    }

  });


  // =====================================
  // 8. MAKE RACHEL DANCE
  // =====================================

  danceButton.addEventListener("click", function () {

    // Prevent repeated clicks during the dance
    if (isDancing) {
      return;
    }

    isDancing = true;

    mascot.classList.add("is-dancing");

    danceButton.textContent = "You're making me blush! 💕";

    showMessage("Okayyy! Let's have a little dance break! 💃");


    // Finish the dance after 3.5 seconds
    danceTimeout = setTimeout(function () {

      mascot.classList.remove("is-dancing");

      danceButton.textContent = "Let's dance! 💃";

      isDancing = false;

      showMessage("That was fun! Now, where were we? ✨");

      danceTimeout = null;

    }, 3500);

  });


  // =====================================
  // 9. FIRST GREETING
  // =====================================

  showMessage(messages[0]);


  // =====================================
  // 10. AUTOMATIC CONVERSATION
  // =====================================

  setInterval(function () {

    if (!isDancing) {
      nextMessage();
    }

  }, 7000);


});
