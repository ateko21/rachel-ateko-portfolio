
/* =====================================
   RACHEL'S PERSONALITY ASSISTANT
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // FIND WEBSITE ELEMENTS

    const mascot = document.getElementById("mainMascot");
    const speechBubble = document.getElementById("speechBubble");
    const nextButton = document.getElementById("nextMessageButton");

    const mouth = document.getElementById("mascot-mouth");
    const leftBrow = document.getElementById("left-brow");
    const rightBrow = document.getElementById("right-brow");


    // CHECK THAT OUR ELEMENTS EXIST

    if (!mascot || !speechBubble || !nextButton ||
        !mouth || !leftBrow || !rightBrow) {

        console.error("Rachel's assistant could not find all its HTML elements.");
        return;

    }


    /* =====================================
       RACHEL'S EXPRESSIONS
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


    /* =====================================
       CHANGE FACIAL EXPRESSIONS
    ===================================== */

    function setExpression(name) {

        const face = expressions[name];

        if (!face) return;

        mouth.setAttribute("d", face.mouth);
        mouth.setAttribute("fill", face.fill);

        leftBrow.setAttribute("d", face.left);
        rightBrow.setAttribute("d", face.right);

    }


    /* =====================================
       RACHEL'S CONVERSATION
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
        }

    ];


    let messageIndex = 0;

    let mouthInterval = null;
    let mouthTimeout = null;


    /* =====================================
       MAKE RACHEL'S MOUTH MOVE
    ===================================== */

    function animateMouth() {

        // Stop previous mouth movement
        window.clearInterval(mouthInterval);
        window.clearTimeout(mouthTimeout);

        // Remember her current mouth shape
        const closedMouth = mouth.getAttribute("d");
        const closedFill = mouth.getAttribute("fill");

        let isOpen = false;

        // Tell CSS Rachel is speaking
        mascot.classList.add("is-speaking");

        // Open and close her mouth
        mouthInterval = window.setInterval(function () {

            isOpen = !isOpen;

            if (isOpen) {

                mouth.setAttribute(
                    "d",
                    "M140 130 C140 146 160 146 160 130 Q150 136 140 130Z"
                );

                mouth.setAttribute("fill", "#8E4B47");

            } else {

                mouth.setAttribute("d", closedMouth);
                mouth.setAttribute("fill", closedFill || "none");

            }

        }, 140);


        // Stop the mouth after speaking
        mouthTimeout = window.setTimeout(function () {

            window.clearInterval(mouthInterval);

            mascot.classList.remove("is-speaking");

            mouth.setAttribute("d", closedMouth);
            mouth.setAttribute("fill", closedFill || "none");

        }, 1800);

    }


    /* =====================================
       MAKE RACHEL SPEAK
    ===================================== */

    function speakNextMessage() {

        const message = messages[messageIndex];

        // Put her words in the speech bubble
        speechBubble.textContent = message.text;

        // Change her facial expression
        setExpression(message.face);

        // Animate her mouth
        animateMouth();

        // Prepare the next message
        messageIndex = (messageIndex + 1) % messages.length;

    }


    /* =====================================
       START RACHEL'S CONVERSATION
    ===================================== */

    // Display her first message
    speakNextMessage();

    // Automatically change messages every 5 seconds
    window.setInterval(function () {

        speakNextMessage();

    }, 5000);


    // Make the button respond to visitors
    nextButton.addEventListener("click", function () {

        speakNextMessage();

    });


    console.log("Rachel's assistant is ready!");

});
