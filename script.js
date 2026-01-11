let countdownInterval;

// Get elements from the HTML
const startButton = document.getElementById('start-button');
const targetDateInput = document.getElementById('target-date-input');
const messageDisplay = document.getElementById('message');

const daysDisplay = document.getElementById('days');
const hoursDisplay = document.getElementById('hours');
const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');

// Function to update the display elements
function updateDisplay(days, hours, minutes, seconds) {
    daysDisplay.textContent = String(days).padStart(2, '0');
    hoursDisplay.textContent = String(hours).padStart(2, '0');
    minutesDisplay.textContent = String(minutes).padStart(2, '0');
    secondsDisplay.textContent = String(seconds).padStart(2, '0');
}

// The main countdown function
function startCountdown() {
    // 1. Clear any existing interval to prevent multiple timers running
    if (countdownInterval) {
        clearInterval(countdownInterval);
    }
    messageDisplay.textContent = ''; // Clear previous messages

    // 2. Get the user's input for the target date and time [cite: 16]
    const targetDate = new Date(targetDateInput.value).getTime();

    // Check if a valid date was entered
    if (isNaN(targetDate) || targetDate <= Date.now()) {
        messageDisplay.textContent = "Please set a future date and time.";
        updateDisplay(0, 0, 0, 0);
        return;
    }

    // 3. Use setInterval to update the countdown in real-time (every 1 second) [cite: 19]
    countdownInterval = setInterval(() => {
        // Calculate the time remaining from the current time to the target time [cite: 17]
        const now = new Date().getTime();
        let distance = targetDate - now;

        // If the countdown is finished
        if (distance < 0) {
            clearInterval(countdownInterval); // Stop the timer
            updateDisplay(0, 0, 0, 0);
            // Display a message to inform the user [cite: 25]
            messageDisplay.textContent = "🥳 The countdown is complete! Time's Up!"; 
            return;
        }

        // 4. Time calculations for days, hours, minutes, and seconds
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // 5. Update the display with the remaining time [cite: 18]
        updateDisplay(days, hours, minutes, seconds);

    }, 1000); // Run every 1000 milliseconds (1 second)
}

// Event listener for the "Start" button
startButton.addEventListener('click', startCountdown);