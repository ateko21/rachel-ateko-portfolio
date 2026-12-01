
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

        "Hiiii! I'm Rachel's little guide! ✨ Come along and let me introduce you to her creative world. I have so much to show you!",

        "Let's start with Root Nest! 🌿 It's Rachel's little creative space, where thoughts, ideas and inspiration have room to grow.",

        "Why did she create it? Rachel wanted a corner of the internet where she could express herself, explore ideas and share the things that inspire her.",

        "Here's a little fact about Rachel! She loves trying new things in the creative space. From exploring fresh ideas to experimenting with different forms of expression, she's always curious about what's possible. 🎨",

        "For Rachel, creativity isn't about having everything figured out. It's about being curious, experimenting, learning and enjoying the process!",

        "Now, onto something special! Have you seen the Graduation Invitation? 🎓",

        "Rachel created it to celebrate completing her Bachelor of Commerce journey. It's a little invitation to share a milestone that means so much.",

        "A chapter worth celebrating, with a lifetime of possibilities ahead. And that deserves a little celebration, don't you think? 💛",

        "So, between creative projects, new experiences and special milestones, there's always something happening in Rachel's world!",

        "Go ahead and explore Root Nest and the graduation invitation. I promise there's something lovely waiting for you! 😉",

        "And remember, you can always return to the homepage whenever you want. I'll be here!"
    ];


    // =====================================
    // 3. CONVERSATION TRACKER
    // =====================================

    let messageIndex = 0;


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
    // 9. SHOW THE FIRST INTRODUCTION
    // =====================================

    // Keep the HTML greeting visible on first load.
    // The first click will move to the next message.

    messageIndex = 1;


    // =====================================
    // 10. READY!
    // =====================================

    console.log("Rachel's little guide is ready! 💕");

});
