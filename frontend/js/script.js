
const welcomeButton = document.getElementById("welcomeButton");
const message = document.getElementById("message");

welcomeButton.addEventListener("click", async function () {

    message.textContent = "Connecting to RythuMitra backend...";

    try {
        const response = await fetch(
            "http://127.0.0.1:5000/api/health"
        );

        if (!response.ok) {
            throw new Error("Backend request failed");
        }

        const data = await response.json();

        message.textContent = data.message;

    } catch (error) {
        message.textContent =
            "Unable to connect to backend. Please start Flask.";

        console.error("Backend connection error:", error);
    }

});
