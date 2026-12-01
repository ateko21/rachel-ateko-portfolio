
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. CONNECT TO RACHEL'S LITTLE WORLD
    // =====================================

    const assistant = document.getElementById("assistantCharacter");
    const speech = document.getElementById("assistantSpeech");
    const assistantButton = document.getElementById("assistantButton");

    if (!assistant || !speech || !assistantButton) {
        console.error("Rachel's assistant could not be loaded.");
        return;
    }


    // =====================================
    // 2. HER PERSONALITY AND CONVERSATION
    // =====================================

    const messages = [

        "Hiiii! Welcome to Rachel's little corner of the internet! I'm your guide today. ✨",

        "First stop: Root Nest! 🌿 This is Rachel's little creative space, where thoughts, ideas and inspiration get room to grow.",

        "So, why did she create it? Well, Rachel wanted a little corner to explore ideas, express herself and share the things that inspire her.",

        "Here's a fun little fact! Rachel enjoys trying new things in the creative space. She's curious about different ideas, projects and ways of expressing herself. 🎨",

        "And honestly, that's what Root Nest is all about: making room for creativity, curiosity and a little experimentation!",

        "Now, shall we talk about the graduation invitation? Because this one is special! 🎓",

        "Rachel created that invitation to celebrate an important milestone: completing her Bachelor of Commerce journey. Quite an achievement, if you ask me! 💛",

        "It's a little glimpse into a special celebration and a chapter worth remembering.",

        "Between creative experiments and memorable milestones, there's always something new to discover around here!",

        "Well, that's a little introduction to Rachel's world. Go on, explore the cards! Don't be shy. 😉",

        "Oh, and if you get lost, you can always head back to the homepage. I'll be right here!"
    ];


    // =====================================
    // 3. KEEP TRACK OF THE CONVERSATION
    // =====================================

    let messageIndex = 0;


    // =====================================
    // 4. MAKE HER SPEECH BUBBLE COME ALIVE
    // =====================================

    function showMessage(message) {

        speech.textContent = message;

        speech.style.animation = "none";

        void speech.offsetWidth;

        speech.style.animation = "";

    }


    // =====================================
    // 5. GIVE HER A LITTLE PERSONALITY
    // =====================================

    function makeAssistantMove() {

        assistant.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg) scale(1)"
                },
                {
                    transform: "translateY(-28px) rotate(-5deg) scale(1.06)",
                    offset: 0.35
                },
                {
                    transform: "translateY(-12px) rotate(5deg) scale(1.03)",
                    offset: 0.65
                },
                {
                    transform: "translateY(0) rotate(0deg) scale(1)"
                }
            ],
            {
                duration: 850,
                easing: "ease-in-out"
            }
        );

    }


    // =====================================
    // 6. MOVE TO THE NEXT CONVERSATION
    // =====================================

    function nextMessage() {

        showMessage(messages[messageIndex]);

        makeAssistantMove();

        messageIndex = (messageIndex + 1) % messages.length;

    }


    // =====================================
    // 7. CONNECT HER BUTTON
    // =====================================

    assistantButton.addEventListener("click", function () {

        nextMessage();

    });


    // =====================================
    // 8. LET VISITORS TALK TO HER
    // =====================================

    assistant.addEventListener("click", function () {

        nextMessage();

    });

    assistant.style.cursor = "pointer";

    assistant.setAttribute("tabindex", "0");

    assistant.setAttribute("role", "button");

    assistant.setAttribute(
        "aria-label",
        "Rachel's little assistant. Click to hear another message."
    );

    assistant.addEventListener("keydown", function (event) {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            nextMessage();

        }

    });


    // =====================================
    // 9. HER FIRST GREETING
    // =====================================

    showMessage(messages[0]);


    // =====================================
    // 10. SHE'S READY!
    // =====================================

    console.log("Rachel's lively little assistant is ready! 💕");

});
