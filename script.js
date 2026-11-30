
/* =========================================
   1. RACHEL'S PERSONALITY ASSISTANT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       FIND WEBSITE ELEMENTS
    ===================================== */

    const mascot = document.getElementById("mainMascot");
    const speechBubble = document.getElementById("speechBubble");

    const mouth = document.getElementById("mascot-mouth");
    const leftBrow = document.getElementById("left-brow");
    const rightBrow = document.getElementById("right-brow");

    const nextButton = document.getElementById("nextMessageButton");
    const danceButton = document.getElementById("danceButton");


    /* =====================================
       CHECK REQUIRED ELEMENTS
    ===================================== */

    if (!mascot || !speechBubble || !mouth ||
        !leftBrow || !rightBrow) {

        console.error(
            "Rachel's character elements could not be found. Check index.html."
        );

        return;
    }


    /* =====================================
       2. RACHEL'S FACIAL EXPRESSIONS
    ===================================== */

    const expressions = {

        smile: {
            mouth: "M140 130 Q150 141 160 130",
            fill: "none",
            left: "M128 86 Q137 81 144 86",
            right: "M156 86 Q165 81 173 86"
        },

        happy: {
            mouth: "M136 128 Q150 151 164 128",
            fill: "none",
            left: "M128 85 Q137 80 144 85",
            right: "M156 85 Q165 80 173 85"
        },

        surprised: {
            mouth: "M150 128 C140 128 140 146 150 146 C160 146 160 128 150 128Z",
            fill: "#8E4B47",
            left: "M128 79 Q137 72 144 79",
            right: "M156 79 Q165 72 173 79"
        },

        thinking: {
            mouth: "M140 138 Q150 133 160 138",
            fill: "none",
            left: "M128 86 Q137 81 144 86",
            right: "M156 81 Q165 77 173 84"
        },

        curious: {
            mouth: "M142 132 Q150 140 159 135",
            fill: "none",
            left: "M128 81 Q137 77 144 83",
            right: "M156 86 Q165 81 173 86"
        }

    };


    // Remember the current mouth shape

    let currentMouthPath = mouth.getAttribute("d");
    let currentMouthFill = mouth.getAttribute("fill") || "none";


    /* =====================================
       3. CHANGE RACHEL'S EXPRESSION
    ===================================== */

    function setExpression(name) {

        const face = expressions[name];

        if (!face) return;

        currentMouthPath = face.mouth;
        currentMouthFill = face.fill;

        mouth.setAttribute("d", currentMouthPath);
        mouth.setAttribute("fill", currentMouthFill);

        leftBrow.setAttribute("d", face.left);
        rightBrow.setAttribute("d", face.right);

    }


    /* =====================================
       4. RACHEL'S CONVERSATION
    ===================================== */

    const messages = [

        {
            text: "Hello there! Lovely to meet you!",
            face: "smile"
        },

        {
            text: "Welcome to my little corner of the internet!",
            face: "happy"
        },

        {
            text: "Ooh, go on. Have a look around!",
            face: "surprised"
        },

        {
            text: "I love a little creativity and a good idea.",
            face: "happy"
        },

        {
            text: "Hmm... which section shall we explore first?",
            face: "thinking"
        },

        {
            text: "Don't be shy. Come on in!",
            face: "smile"
        },

        {
            text: "There's always something new to discover!",
            face: "happy"
        },

        {
            text: "Curiosity has brought you to the right place!",
            face: "curious"
        },

        {
            text: "A little creativity goes a long way.",
            face: "happy"
        },

        {
            text: "Take your time. There's plenty to explore.",
            face: "smile"
        },

        {
            text: "Oh, I have so many ideas!",
            face: "surprised"
        },

        {
            text: "Let's make something lovely together.",
            face: "happy"
        },

        {
            text: "There's always room for another creative adventure!",
            face: "happy"
        },

        {
            text: "Psst! Have you discovered Root Nest yet?",
            face: "curious"
        },

        {
            text: "Life is a collection of little beginnings.",
            face: "thinking"
        }

    ];


    let messageIndex = 0;

    let mouthInterval = null;
    let mouthTimeout = null;
    let danceTimeout = null;


    /* =====================================
       5. STOP THE MOUTH ANIMATION
    ===================================== */

    function stopMouthAnimation() {

        window.clearInterval(mouthInterval);
        window.clearTimeout(mouthTimeout);

        mouthInterval = null;
        mouthTimeout = null;

        mascot.classList.remove("is-speaking");

        mouth.setAttribute("d", currentMouthPath);
        mouth.setAttribute("fill", currentMouthFill);

    }


    /* =====================================
       6. MAKE RACHEL'S MOUTH MOVE
    ===================================== */

    function animateMouth(duration = 1800) {

        // Stop an earlier mouth animation

        stopMouthAnimation();

        let mouthOpen = false;

        // Tell CSS Rachel is speaking

        mascot.classList.add("is-speaking");

        // Open and close the mouth

        mouthInterval = window.setInterval(function () {

            mouthOpen = !mouthOpen;

            if (mouthOpen) {

                mouth.setAttribute(
                    "d",
                    "M140 130 C140 146 160 146 160 130 Q150 136 140 130Z"
                );

                mouth.setAttribute("fill", "#8E4B47");

            } else {

                mouth.setAttribute("d", currentMouthPath);
                mouth.setAttribute("fill", currentMouthFill);

            }

        }, 140);


        // Stop talking after the chosen duration

        mouthTimeout = window.setTimeout(function () {

            stopMouthAnimation();

        }, duration);

    }


    /* =====================================
       7. DISPLAY A MESSAGE
    ===================================== */

    function displayMessage(text, faceName) {

        speechBubble.textContent = text;

        setExpression(faceName);

        animateMouth(1800);

    }


    /* =====================================
       8. SHOW THE NEXT MESSAGE
    ===================================== */

    function speakNextMessage() {

        const message = messages[messageIndex];

        displayMessage(message.text, message.face);

        // Move to the next message

        messageIndex = (messageIndex + 1) % messages.length;

    }


    /* =====================================
       9. STOP RACHEL'S DANCE
    ===================================== */

    function stopDance() {

        window.clearTimeout(danceTimeout);

        mascot.classList.remove("is-dancing");

        if (danceButton) {

            danceButton.textContent = "Let's dance! 💃";

        }

    }


    /* =====================================
       10. START RACHEL'S DANCE
    ===================================== */

    function startDance() {

        // Restart the dance timer

        stopDance();

        // Stop normal speaking before dancing

        stopMouthAnimation();

        // Restart the CSS dance animation

        void mascot.offsetWidth;

        mascot.classList.add("is-dancing");

        // Give Rachel a happy expression and message

        displayMessage(
            "Okayyy! A little dance break! 💃",
            "happy"
        );

        // Change the button label

        danceButton.textContent = "Look at me go! 💃";

        // End the dance after 3.2 seconds

        danceTimeout = window.setTimeout(function () {

            mascot.classList.remove("is-dancing");

            danceButton.textContent = "Let's dance! 💃";

            displayMessage(
                "That was fun! What's next?",
                "smile"
            );

        }, 3200);

    }


    /* =====================================
       11. START RACHEL'S CONVERSATION
    ===================================== */

    // Show her first greeting

    speakNextMessage();


    // Automatically change messages every five seconds

    window.setInterval(function () {

        // Don't interrupt her dance

        if (!mascot.classList.contains("is-dancing")) {

            speakNextMessage();

        }

    }, 5000);


    /* =====================================
       12. CONNECT THE SPEECH BUTTON
    ===================================== */

    if (nextButton) {

        nextButton.addEventListener("click", function () {

            // End a dance if the visitor requests another message

            stopDance();

            speakNextMessage();

        });

    }


    /* =====================================
       13. CONNECT THE DANCE BUTTON
    ===================================== */

    if (danceButton) {

        danceButton.addEventListener("click", function () {

            startDance();

        });

    }


    /* =====================================
       14. CONFIRM THE ASSISTANT IS READY
    ===================================== */

    console.log("Rachel's personality assistant is ready!");

});
