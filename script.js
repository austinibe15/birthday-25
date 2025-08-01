// Initialize confettiParticles at the top of the script
let confettiParticles = []; // Initialize the confettiParticles array

// Set your birthday date to August 1, 2025, at midnight UTC time
const birthdayDate = new Date(Date.UTC(2025, 7, 1, 0, 0, 0)); // August is month 7 (0-indexed)
const countdownElem = document.getElementById('timer');

// Countdown function
function updateCountdown() {
    const now = new Date();
    const diff = birthdayDate - now;

    if (diff <= 0) {
        countdownElem.innerHTML = "🎉 Happy Birthday Austin! 🎉";
        triggerConfetti(); // Trigger confetti when countdown hits zero
        clearInterval(timerInterval); // Clear the interval to stop further updates
        animateBirthdayMessage(); // Animate the birthday message
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    countdownElem.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

// Set the interval for the countdown
const timerInterval = setInterval(updateCountdown, 1000);
updateCountdown();

// Wait for page content to load
window.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('birthday-music');
    const button = document.getElementById('play-music');

    // Function to toggle play/pause for the music
    button.addEventListener('click', () => {
        if (audio.paused) {
            audio.play().catch(error => {
                console.log('Error playing audio:', error);
            });
            button.textContent = "Pause Music";
        } else {
            audio.pause();
            button.textContent = "Play Music";
        }
    });
});

// Comments functionality with feedback message
document.getElementById('submit-button').addEventListener('click', () => {
    const input = document.getElementById('comment-input');
    const message = input.value.trim();
    const feedback = document.getElementById('feedback-message');

    if (message) {
        const commentDiv = document.createElement('div');
        commentDiv.textContent = message;
        document.getElementById('comments').appendChild(commentDiv);

        // Clear input field
        input.value = '';

        // Display feedback
        feedback.textContent = "Message Sent!";
        feedback.style.color = 'green';
    } else {
        feedback.textContent = "Please enter a message.";
        feedback.style.color = 'red';
    }

    // Hide feedback after 3 seconds
    setTimeout(() => {
        feedback.textContent = '';
        feedback.style.color = '';
    }, 3000);
});

// Confetti effect setup
const confettiCanvas = document.getElementById('confetti-canvas');
const ctx = confettiCanvas.getContext('2d');

function resizeCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Trigger confetti animation
function triggerConfetti() {
    for (let i = 0; i < 150; i++) {
        confettiParticles.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            r: Math.random() * 4 + 1,
            d: Math.random() * 50 + 50,
            color: `hsl(${Math.random() * 360}, 100%, 50%)`,
            tilt: Math.random() * 10 - 5,
            tiltAngle: Math.random() * Math.PI * 2,
            speedX: Math.random() * 2 - 1,
            speedY: Math.random() * 2 + 1,
        });
    }
    animateConfetti(); // Start the animation
}

// Animate confetti particles
function animateConfetti() {
    resizeCanvas(); // Ensure the canvas size updates during animation
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    confettiParticles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.tiltAngle += 0.02;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x + Math.sin(p.tiltAngle) * 5, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        // Reset particles if they go off-screen
        if (p.y > window.innerHeight || p.x > window.innerWidth || p.x < 0) {
            p.x = Math.random() * window.innerWidth;
            p.y = 0;
            p.speedX = Math.random() * 2 - 1;
            p.speedY = Math.random() * 2 + 1;
        }
    });
    if (confettiParticles.length > 0) {
        requestAnimationFrame(animateConfetti);
    }
}

// Animate birthday message with a subtle bounce
function animateBirthdayMessage() {
    const msg = document.querySelector('.container h1');
    msg.animate([
        { transform: 'translateY(0)', opacity: 1 },
        { transform: 'translateY(-10px)', opacity: 0.8 },
        { transform: 'translateY(0)', opacity: 1 }
    ], {
        duration: 1500,
        iterations: 1,
        easing: 'ease-in-out'
    });
}
