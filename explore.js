
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. CONNECT TO THE PAGE ELEMENTS
    // =====================================

    const assistant = document.getElementById("assistantCharacter");
    const speech = document.getElementById("assistantSpeech");
    const assistantButton = document.getElementById("assistantButton");

    if (!assistant || !speech || !assistantButton) {
        console.error("Rachel's assistant could not be loaded.");
        return;
    }


    // =====================================
    // 2. RACHEL'S LITTLE TOUR
    // =====================================

    const messages = [

        // INTRODUCTION

        "Hiiii! I'm Rachel's little guide! ✨ Come along and let me introduce you to her creative world. I have so much to show you!",

        "First things first, a little introduction! This is Rachel's corner of the internet, where creativity, curiosity and personal interests all come together.",


        // ROOT NEST

        "Let's start with Root Nest! 🌿 It's Rachel's little creative space, where thoughts, ideas and inspiration have room to grow.",

        "Why did she create it? Rachel wanted a corner of the internet where she could express herself, explore ideas and share things that inspire her.",

        "Think of it as a little home for creativity, personal expression and discovering new things. There's always room for another idea!",


        // RACHEL'S CREATIVE INTERESTS

        "Here's a fun fact about Rachel! She enjoys trying new things in the creative space. She's curious about different ideas, projects and ways of expressing herself. 🎨",

        "Whether it's experimenting with a new creative activity or exploring an unfamiliar idea, she enjoys the process of learning and discovering what she can create.",

        "For Rachel, creativity isn't about having everything figured out. It's about being curious, experimenting, learning and enjoying the process!",


        // GRADUATION INVITATION PROJECT

        "Now, let me show you another little project! 🎓",

        "This graduation invitation is a design project Rachel created for someone else. It's a glimpse into her creative work and how she brings ideas to life.",

        "She enjoys exploring visual ideas and turning them into something thoughtful, personal and memorable. Every project is an opportunity to experiment and learn something new! ✨",


        // CLOSING

        "From creative experiments to thoughtful design projects, Rachel is always finding new ways to explore her imagination!",

        "That's a little introduction to her world! Go ahead and explore Root Nest and the invitation project. I promise there's something lovely waiting for you! 😉",

        "Thanks for stopping by! And remember, there's always room to try something new. See you around! 💕"

    ];


    // =====================================
    // 3. CONVERSATION TRACKER
    // =====================================

    let messageIndex = 1;


    // =====================================
    // 4. DISPLAY A MESSAGE
    // =====================================

    function showMessage(message) {

        speech.textContent = message;

        speech.style.animation = "none";

        void speech.offsetWidth;

        speech.style.animation = "";

    }


    // =====================================
    // 5. GIVE THE ASSISTANT SOME MOVEMENT
    // =====================================

    function makeAssistantMove() {

        if (typeof assistant.animate !== "function") {
            return;
        }

        assistant.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg) scale(1)"
                },
                {
                    transform: "translateY(-25px) rotate(-4deg) scale(1.05)",
                    offset: 0.35
                },
                {
                    transform: "translateY(-10px) rotate(4deg) scale(1.03)",
                    offset: 0.7
                },
                {
                    transform: "translateY(0) rotate(0deg) scale(1)"
                }
            ],
            {
                duration: 800,
                easing: "ease-in-out"
            }
        );

    }


    // =====================================
    // 6. MOVE TO THE NEXT MESSAGE
    // =====================================

    function nextMessage() {

        showMessage(messages[messageIndex]);

        makeAssistantMove();

        messageIndex = (messageIndex + 1) % messages.length;

    }


    // =====================================
    // 7. CONNECT THE BUTTON
    // =====================================

    assistantButton.addEventListener("click", function () {

        nextMessage();

    });


    // =====================================
    // 8. MAKE THE CHARACTER INTERACTIVE
    // =====================================

    assistant.addEventListener("click", function () {

        nextMessage();

    });

    assistant.style.cursor = "pointer";

    assistant.setAttribute("tabindex", "0");

    assistant.setAttribute("role", "button");

    assistant.setAttribute(
        "aria-label",
        "Rachel's little guide. Click to hear another message."
    );


    assistant.addEventListener("keydown", function (event) {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            nextMessage();

        }

    });


    // =====================================
    // 9. READY!
    // =====================================

    console.log("Rachel's little guide is ready! 💕");

});
