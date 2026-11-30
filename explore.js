
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. CONNECT TO THE PAGE ELEMENTS
    // =====================================

    const assistant = document.getElementById("assistantCharacter");
    const speech = document.getElementById("assistantSpeech");
    const assistantButton = document.getElementById("assistantButton");

    // Check that the important elements exist

    if (!assistant || !speech || !assistantButton) {
        console.error("Rachel's assistant could not be loaded.");
        return;
    }


    // =====================================
    // 2. THINGS RACHEL'S ASSISTANT CAN SAY
    // =====================================

    const messages = [

        "Welcome! I'm so happy you're here! ✨",

        "Have you visited Root Nest yet? It's a lovely little creative space!",

        "Root Nest is where ideas, inspiration and creativity come together. 🌿",

        "Oh, and there's a special graduation invitation waiting for you!",

        "That invitation celebrates a very special milestone. 🎓",

        "Go on, explore both destinations. I promise they're worth a visit!",

        "I hope you find something lovely along the way. 💕",

        "Remember, you can always head back to the homepage!"

    ];


    // =====================================
    // 3. KEEP TRACK OF THE CONVERSATION
    // =====================================

    let messageIndex = 0;


    // =====================================
    // 4. DISPLAY A MESSAGE
    // =====================================

    function showMessage(message) {

        speech.textContent = message;

        // Restart the speech bubble entrance animation

        speech.style.animation = "none";

        void speech.offsetWidth;

        speech.style.animation = "";

    }


    // =====================================
    // 5. MAKE THE ASSISTANT POP AND BOUNCE
    // =====================================

    function makeAssistantMove() {

        // Animate the whole character without changing
        // the SVG illustration or its facial features.

        assistant.animate(
            [
                {
                    transform: "translateY(0) scale(1)"
                },
                {
                    transform: "translateY(-24px) scale(1.06)",
                    offset: 0.4
                },
                {
                    transform: "translateY(0) scale(1)"
                }
            ],
            {
                duration: 650,
                easing: "ease-out"
            }
        );

    }


    // =====================================
    // 6. SHOW THE NEXT MESSAGE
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
    // 8. LET VISITORS CLICK THE CHARACTER
    // =====================================

    assistant.addEventListener("click", function () {

        nextMessage();

    });

    assistant.style.cursor = "pointer";

    assistant.setAttribute("tabindex", "0");

    assistant.setAttribute(
        "aria-label",
        "Rachel's assistant. Click to hear another message."
    );

    assistant.addEventListener("keydown", function (event) {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            nextMessage();

        }

    });


    // =====================================
    // 9. FIRST GREETING
    // =====================================

    showMessage(messages[0]);


    // =====================================
    // 10. READY!
    // =====================================

    console.log("Rachel's little assistant is ready!");

});
