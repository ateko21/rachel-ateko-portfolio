
/* =================================
   MEET RACHEL'S LITTLE PERSONALITY
================================= */

// Find Rachel's character
const mascot = document.getElementById("mainMascot");

// Find the speech bubble
const speechBubble = document.getElementById("speechBubble");

// Find her facial features
const mouth = document.getElementById("mascot-mouth");
const leftBrow = document.getElementById("left-brow");
const rightBrow = document.getElementById("right-brow");

// Find the button
const nextMessageButton = document.getElementById("nextMessageButton");


/* =================================
   RACHEL'S FACIAL EXPRESSIONS
================================= */

const expressions = {

    smile: {
        mouth: "M140 130 Q150 141 160 130",
        leftBrow: "M128 86 Q137 81 144 86",
        rightBrow: "M156 86 Q165 81 173 86",
        fill: "none"
    },

    happy: {
        mouth: "M136 128 Q150 151 164 128",
        leftBrow: "M128 85 Q137 80 144 85",
        rightBrow: "M156 85 Q165 80 173 85",
        fill: "#8E4B47"
    },

    surprised: {
        mouth: "M150 128 C140 128 140 146 150 146 C160 146 160 128 150 128Z",
        leftBrow: "M128 79 Q137 72 144 79",
        rightBrow: "M156 79 Q165 72 173 79",
        fill: "#8E4B47"
    },

    thinking: {
        mouth: "M140 138 Q150 133 160 138",
        leftBrow: "M128 86 Q137 81 144 86",
        rightBrow: "M156 81 Q165 77 173 84",
        fill: "none"
    },

    curious: {
        mouth: "M142 132 Q150 140 159 135",
        leftBrow: "M128 81 Q137 77 144 83",
        rightBrow: "M156 86 Q165 81 173 86",
        fill: "none"
    }

};


// Change Rachel's expression
function setExpression(expressionName) {

    const expression = expressions[expressionName];

    if (!expression) {
        return;
    }

    mouth.setAttribute("d", expression.mouth);
    mouth.setAttribute("fill", expression.fill);

    leftBrow.setAttribute("d", expression.leftBrow);
    rightBrow.setAttribute("d", expression.rightBrow);
}


/* =================================
   THINGS RACHEL CAN SAY
================================= */

const messages = [

    {
        text: "Hello there! Lovely to meet you.",
        expression: "smile"
    },

    {
        text: "Welcome to my little corner of the internet!",
        expression: "happy"
    },

    {
        text: "Ooh, go on. Have a look around!",
        expression: "surprised"
    },

    {
        text: "I love a little creativity and a good idea.",
        expression: "happy"
    },

    {
        text: "Hmm... which section shall we explore first?",
        expression: "thinking"
    },

    {
        text: "Don't be shy. Come on in!",
        expression: "smile"
    },

    {
        text: "There's always something new to discover!",
        expression: "happy"
    },

    {
        text: "Curiosity has brought you to the right place!",
        expression: "curious"
    },

    {
        text: "A little creativity goes a long way.",
        expression: "happy"
    },

    {
        text: "Take your time. There's plenty to explore.",
        expression: "smile"
    },

    {
        text: "Oh, I have so many ideas!",
        expression: "surprised"
    },

    {
        text: "Let's make something lovely together.",
        expression: "happy"
    }

];


// Remember which message comes next
let messageIndex = 0;

// Keep track of the mouth animation timer
let speakingTimer;


/* =================================
   MAKE RACHEL TALK
================================= */

function speakNextMessage() {

    const message = messages[messageIndex];

    // Display the words
    speechBubble.textContent = message.text;

    // Change her face
    setExpression(message.expression);

    // Start her talking animation
    mascot.classList.add("is-speaking");

    // Clear the previous timer
    window.clearTimeout(speakingTimer);

    // Stop the talking animation after 1.8 seconds
    speakingTimer = window.setTimeout(function () {

        mascot.classList.remove("is-speaking");

    }, 1800);

    // Move to the next message
    messageIndex = (messageIndex + 1) % messages.length;
}


/* =================================
   START THE CONVERSATION
================================= */

if (
    mascot &&
    speechBubble &&
    mouth &&
    leftBrow &&
    rightBrow
) {

    // Show the first message
    speakNextMessage();

    // Give Rachel a new line every 5 seconds
    window.setInterval(speakNextMessage, 5000);

    // Let visitors request another message
    if (nextMessageButton) {

        nextMessageButton.addEventListener("click", function () {

            speakNextMessage();

        });

    }

}
