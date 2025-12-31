
const defaultMemories = [
    {
        title: "The day we talked till morning 🐾",
        date: "July 2025",
        description: "Jab we shared our emotions and thoughts till the break of dawn.",
        sticker: "🫂"
    },
    {
        title: "Birthday Surprise 🎉",
        date: "Oct 2025",
        description: "The birthday surprise you planned was just ummm... ish, perfect!",
        sticker: "✨"
    },
    {
        title: "Watching movies together 🍿",
        date: "Jab bhi apan movie dekhte hain",
        description: "Just you, me, and mast time spent together.",
        sticker: "🎬"
    }
];

// Initialize Memories
function loadMemories() {
    const stored = localStorage.getItem('memories');
    const memories = stored ? JSON.parse(stored) : defaultMemories;
    const timeline = document.getElementById('memory-timeline');
    
    timeline.innerHTML = '';
    
    memories.forEach(mem => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.innerHTML = `
            <div class="mem-sticker">${mem.sticker}</div>
            <div class="mem-info">
                <h3>${mem.title}</h3>
                <div class="mem-date">${mem.date}</div>
                <p>${mem.description}</p>
            </div>
        `;
        timeline.appendChild(card);
    });
}

function addMemory(event) {
    event.preventDefault();
    const title = document.getElementById('mem-title').value;
    const date = document.getElementById('mem-date').value;
    const desc = document.getElementById('mem-desc').value;
    const sticker = document.getElementById('mem-sticker').value;

    const newMem = { title, date, description: desc, sticker };
    
    const stored = localStorage.getItem('memories');
    const memories = stored ? JSON.parse(stored) : defaultMemories;
    
    memories.push(newMem);
    localStorage.setItem('memories', JSON.stringify(memories));
    
    loadMemories();
    toggleAddMemory();
    document.getElementById('add-memory-form').reset();
}

function toggleAddMemory() {
    const form = document.getElementById('add-memory-form');
    form.classList.toggle('hidden');
}

// Scroll Helper
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Typewriter Effect for New Year Promise
const promiseText = "This year, we will heal together and will grow together, meraa pyaara bbu🫂.";
let i = 0;
const typeWriterElement = document.getElementById('typewriter-text');

function typeWriter() {
    if (i < promiseText.length) {
        typeWriterElement.innerHTML += promiseText.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}

// Intersection Observer to trigger Typewriter when visible
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (typeWriterElement.innerHTML === "") { // Only run once
                typeWriter();
            }
        }
    });
});
observer.observe(document.getElementById('new-year'));

// Fireworks Effect
function launchFireworks() {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 10 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);

        const particleCount = 50 * (timeLeft / duration);

        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        }));
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        }));
    }, 250);
}


// Music Toggle
const music = document.getElementById('bg-music');
const toggleBtn = document.getElementById('music-toggle');
let isPlaying = false;

toggleBtn.addEventListener('click', () => {
    if (isPlaying) {
        music.pause();
        toggleBtn.textContent = '🎵'; // Play icon (stopped)
    } else {
        music.play();
        toggleBtn.textContent = '⏸'; // Pause icon (playing)
    }
    isPlaying = !isPlaying;
});

// Auto start music on first user interaction (browser safe)
document.addEventListener("click", () => {
    if (!isPlaying) {
        music.play().then(() => {
            isPlaying = true;
            toggleBtn.textContent = '⏸';
        }).catch(() => {});
    }
}, { once: true });


// Cute floating hearts effect 🐾❤️
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 2 + 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
}

// Launch hearts every 600ms
setInterval(createHeart, 600);


// Welcome animation when page loads
window.onload = () => {
    loadMemories();
    launchFireworks();

    setTimeout(() => {
        document.body.classList.add("loaded");
    }, 500);
};
