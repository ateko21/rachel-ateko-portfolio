
/* =========================================
   RACHEL'S PERSONALITY ASSISTANT

   The mouth stays in its original position.
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // 1. Find the elements already present in index.html.

    const mascot = document.getElementById("mainMascot");
    const speechBubble = document.getElementById("speechBubble");
    const mouth = document.getElementById("mascot-mouth");
    const nextButton = document.getElementById("nextMessageButton");
    const danceButton = document.getElementById("danceButton");

    // Stop safely if an essential element is missing.

    if (!mascot || !speechBubble || !mouth) {
        console.error(
            "Rachel's character is missing. Check the IDs in index.html."
        );
        return;
    }

    // 2. Save the exact original mouth drawing from index.html.

    const restingMouthPath = mouth.getAttribute("d");
    const restingMouthFill = mouth.getAttribute("fill") || "none";

    // This small open shape stays within the original face area.
    // It uses the same SVG path element. No second mouth is created.

    const talkingMouthPath =
        "M140 130 Q150 148 160 130 Q150 139 140 130 Z";

    const talkingMouthFill = "#8E4B47";

    // 3. Set up the timers and conversation.

    let messageIndex = 0;
    let mouthInterval = null;
    let mouthTimeout = null;
    let messageInterval = null;
    let danceTimeout = null;
    let isDancing = false;

    // 4. Stop speaking and restore the original mouth.

    function stopMouthAnimation() {

        if (mouthInterval !== null) {
            window.clearInterval(mouthInterval);
            mouthInterval = null;
        }

        if (mouthTimeout !== null) {
            window.clearTimeout(mouthTimeout);
            mouthTimeout = null;
        }

        // Restore the exact original path and fill.

        mouth.setAttribute("d", restingMouthPath);
        mouth.setAttribute("fill", restingMouthFill);

        mascot.classList.remove("is-speaking");
    }

    // 5. Open and close the same mouth in the same location.

    function animateMouth(duration = 1500) {

        // Stop any previous mouth animation first.

        stopMouthAnimation();

        let mouthIsOpen = false;

        mascot.classList.add("is-speaking");

        mouthInterval = window.setInterval(function () {

            mouthIsOpen = !mouthIsOpen;

            if (mouthIsOpen) {

                mouth.setAttribute("d", talkingMouthPath);
                mouth.setAttribute("fill", talkingMouthFill);

            } else {

                mouth.setAttribute("d", restingMouthPath);
                mouth.setAttribute("fill", restingMouthFill);

            }

        }, 180);

        // Restore the resting mouth when speaking finishes.

        mouthTimeout = window.setTimeout(function () {
            stopMouthAnimation();
        }, duration);
    }

    // 6. Messages Rachel can show visitors.

    const messages = [
        "Hello there! Lovely to meet you! ✨",
        "Welcome to my little corner of the internet!",
        "Ooh, go on. Have a look around!",
        "I love a little creativity and a good idea.",
        "Hmm... which section shall we explore first?",
        "Don't be shy. Come on in! 💕",
        "There's always something new to discover!",
        "Curiosity has brought you to the right place!",
        "A little creativity goes a long way.",
        "Take your time. There's plenty to explore.",
        "Oh, I have so many ideas!",
        "Let's make something lovely together.",
        "Psst! Have you discovered Root Nest yet?",
        "Life is a collection of little beginnings."
    ];

    // 7. Show a message and animate the mouth.

    function showMessage(message) {

        speechBubble.textContent = message;

        animateMouth(1500);
    }

    // 8. Move to the next message.

    function speakNextMessage() {

        const message = messages[messageIndex];

        showMessage(message);

        messageIndex = (messageIndex + 1) % messages.length;
    }

    // 9. Stop the dance and reset the button.

    function stopDance() {

        if (danceTimeout !== null) {
            window.clearTimeout(danceTimeout);
            danceTimeout = null;
        }

        mascot.classList.remove("is-dancing");

        isDancing = false;

        if (danceButton) {
            danceButton.textContent = "Let's dance! 💃";
        }
    }

    // 10. Start the dance when the visitor clicks.

    function startDance() {

        if (isDancing) {
            return;
        }

        isDancing = true;

        mascot.classList.add("is-dancing");

        if (danceButton) {
            danceButton.textContent = "Look at me go! 💃";
        }

        showMessage("Okayyy! A little dance break! 💃");

        danceTimeout = window.setTimeout(function () {

            mascot.classList.remove("is-dancing");

            isDancing = false;
            danceTimeout = null;

            if (danceButton) {
                danceButton.textContent = "Let's dance! 💃";
            }

            showMessage("That was fun! What's next? ✨");

        }, 3500);
    }

    // 11. Connect the buttons.

    if (nextButton) {

        nextButton.addEventListener("click", function () {

            if (!isDancing) {
                speakNextMessage();
            }

        });

    }

    if (danceButton) {
        danceButton.addEventListener("click", startDance);
    }

    // 12. Show Rachel's first greeting.

    speakNextMessage();

    // 13. Change her message every seven seconds.

    messageInterval = window.setInterval(function () {

        if (!isDancing) {
            speakNextMessage();
        }

    }, 7000);

    // 14. Clean up timers when the visitor leaves the page.

    window.addEventListener("pagehide", function () {

        stopMouthAnimation();

        if (messageInterval !== null) {
            window.clearInterval(messageInterval);
            messageInterval = null;
        }

        stopDance();

    }, { once: true });

    console.log("Rachel's character is ready.");

});
