// ── Heartfelt message ──
const message = `Dear Dhanno,

I just wanted to remind you how special you are.

You are not just my friend — you are someone who makes ordinary days feel better.

Your kindness, your smile, and the way you exist in this world make it a much better place.

I'm really grateful that life gave me a best friend like you.

Happy Birthday ❤️`;

// ── Friendship start date (edit this!) ──
const FRIENDSHIP_START = new Date('2025-10-01');

// ─────────────────────────────────────────
// Loader
// ─────────────────────────────────────────
function runLoader() {
    const fill = document.getElementById('loaderFill');
    const loader = document.getElementById('loader');
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 12;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                loader.classList.add('hidden');
                document.getElementById('welcomeScreen').classList.add('active');
                setTimeout(() => loader.remove(), 700);
            }, 300);
        }
        fill.style.width = progress + '%';
    }, 80);
}

// ─────────────────────────────────────────
// Custom Cursor
// ─────────────────────────────────────────
function initCursor() {
    const cursor = document.getElementById('cursor');
    document.addEventListener('mousemove', e => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top  = e.clientY + 'px';
    });
}

// ─────────────────────────────────────────
// Sparkles
// ─────────────────────────────────────────
function createSparkles() {
    const container = document.getElementById('sparkles');
    for (let i = 0; i < 35; i++) {
        const s = document.createElement('div');
        s.className = 'sparkle';
        s.style.left = Math.random() * 100 + '%';
        s.style.top  = Math.random() * 100 + '%';
        s.style.animationDelay = Math.random() * 4 + 's';
        container.appendChild(s);
    }
}

// ─────────────────────────────────────────
// Falling Petals
// ─────────────────────────────────────────
function createPetals() {
    const container = document.getElementById('petals');
    const emojis = ['🌸', '🌺', '✿', '🌷', '💮'];
    for (let i = 0; i < 18; i++) {
        const p = document.createElement('div');
        p.className = 'petal';
        p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = (Math.random() * 6 + 6) + 's';
        p.style.animationDelay    = (Math.random() * 8) + 's';
        p.style.fontSize = (Math.random() * 0.8 + 0.8) + 'rem';
        container.appendChild(p);
    }
}

// ─────────────────────────────────────────
// Confetti
// ─────────────────────────────────────────
function createConfetti() {
    const container = document.getElementById('confetti');
    const colors = ['#ffb6c1', '#ffd700', '#87ceeb', '#98fb98', '#dda0dd', '#ffa07a'];
    for (let i = 0; i < 70; i++) {
        const c = document.createElement('div');
        c.className = 'confetti-piece';
        c.style.left = Math.random() * 100 + '%';
        c.style.background = colors[Math.floor(Math.random() * colors.length)];
        c.style.animationDelay    = Math.random() * 2 + 's';
        c.style.animationDuration = (Math.random() * 2 + 2) + 's';
        c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        container.appendChild(c);
    }
    setTimeout(() => container.innerHTML = '', 5000);
}

// ─────────────────────────────────────────
// Interactive Candles
// ─────────────────────────────────────────
let blownCount = 0;

function initCandles() {
    document.querySelectorAll('.candle').forEach(candle => {
        candle.addEventListener('click', () => {
            const flame = candle.querySelector('.flame');
            if (!flame.classList.contains('blown')) {
                flame.classList.add('blown');
                blownCount++;
                if (blownCount === 3) {
                    setTimeout(() => {
                        createConfetti();
                        document.querySelector('.cake-hint').textContent = '🎉 All candles blown! Make a wish!';
                    }, 200);
                }
            }
        });
    });
}

// ─────────────────────────────────────────
// Typewriter
// ─────────────────────────────────────────
function typeWriter(text, element, speed = 28) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i++);
            setTimeout(type, speed);
        }
    }
    type();
}

// ─────────────────────────────────────────
// Days Counter (animated roll-up)
// ─────────────────────────────────────────
function animateCounter() {
    const days = Math.floor((new Date() - FRIENDSHIP_START) / (1000 * 60 * 60 * 24));
    const el = document.getElementById('friendCounter');
    let current = 0;
    const step = Math.ceil(days / 80);
    const interval = setInterval(() => {
        current = Math.min(current + step, days);
        el.textContent = current.toLocaleString();
        if (current >= days) clearInterval(interval);
    }, 20);
}

// ─────────────────────────────────────────
// Scroll Reveal (IntersectionObserver)
// ─────────────────────────────────────────
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, idx) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                    // Stagger amazing list items
                    if (entry.target.classList.contains('amazing-card')) {
                        entry.target.querySelectorAll('li').forEach((li, i) => {
                            setTimeout(() => li.classList.add('visible'), i * 180);
                        });
                    }
                    // Stagger timeline items
                    if (entry.target.classList.contains('timeline-card')) {
                        entry.target.querySelectorAll('.timeline-item').forEach((item, i) => {
                            setTimeout(() => item.classList.add('visible'), i * 200);
                        });
                    }
                    // Trigger counter when visible
                    if (entry.target.classList.contains('counter-card')) {
                        animateCounter();
                    }
                }, 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal-card').forEach(el => observer.observe(el));
}

// ─────────────────────────────────────────
// Floating Hearts
// ─────────────────────────────────────────
function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    const emojis = ['❤️', '💕', '💖', '💗', '💝', '🩷'];
    for (let i = 0; i < 18; i++) {
        const h = document.createElement('div');
        h.className = 'heart';
        h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        h.style.left = Math.random() * 100 + '%';
        h.style.animationDelay = Math.random() * 4 + 's';
        h.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
        container.appendChild(h);
    }
}

// ─────────────────────────────────────────
// Hug Explosion
// ─────────────────────────────────────────
function hugExplosion() {
    const emojis = ['❤️', '💕', '💖', '💗', '💝', '🎉', '✨', '🌟', '🎊'];
    for (let i = 0; i < 40; i++) {
        const el = document.createElement('div');
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.cssText = `position:fixed;left:50%;top:50%;font-size:${1.5 + Math.random()}rem;pointer-events:none;z-index:3000;`;
        document.body.appendChild(el);
        const angle = (Math.PI * 2 * i) / 40;
        let x = 0, y = 0, op = 1;
        const tick = () => {
            x += Math.cos(angle) * 6;
            y += Math.sin(angle) * 6;
            op -= 0.018;
            el.style.transform = `translate(${x}px,${y}px)`;
            el.style.opacity = op;
            if (op > 0) requestAnimationFrame(tick);
            else el.remove();
        };
        tick();
    }
}

// ─────────────────────────────────────────
// Lightbox
// ─────────────────────────────────────────
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lbImg    = document.getElementById('lightboxImg');

    document.querySelectorAll('.memory-item').forEach(item => {
        item.addEventListener('click', () => {
            lbImg.src = item.dataset.src;
            lightbox.classList.add('active');
        });
    });

    document.getElementById('lightboxClose').addEventListener('click', () => {
        lightbox.classList.remove('active');
    });

    lightbox.addEventListener('click', e => {
        if (e.target === lightbox) lightbox.classList.remove('active');
    });
}

// ─────────────────────────────────────────
// Music Player
// ─────────────────────────────────────────
function initMusic() {
    const music  = document.getElementById('bgMusic');
    const player = document.getElementById('musicPlayer');
    const icon   = document.getElementById('musicToggle');
    const bars   = player.querySelector('.music-bars');
    let playing  = false;

    player.addEventListener('click', () => {
        if (playing) {
            music.pause();
            icon.textContent = '🎵';
            bars.classList.remove('playing');
        } else {
            music.play().catch(() => {});
            icon.textContent = '🔊';
            bars.classList.add('playing');
        }
        playing = !playing;
    });
}

// ─────────────────────────────────────────
// Wish to Stars
// ─────────────────────────────────────────
function initWish() {
    document.getElementById('wishBtn').addEventListener('click', () => {
        const input = document.getElementById('wishInput');
        const text  = input.value.trim();
        if (!text) return;

        const sky  = document.getElementById('wishSky');
        const star = document.createElement('div');
        star.className = 'wish-star';
        star.textContent = '🌟 ' + text;
        star.style.left = (Math.random() * 60 + 10) + '%';
        sky.appendChild(star);
        input.value = '';

        setTimeout(() => star.remove(), 3200);
    });

    document.getElementById('wishInput').addEventListener('keydown', e => {
        if (e.key === 'Enter') document.getElementById('wishBtn').click();
    });
}

// ─────────────────────────────────────────
// Shake to Confetti (mobile)
// ─────────────────────────────────────────
function initShake() {
    let lastX = 0, lastY = 0, lastZ = 0, lastTime = 0;
    window.addEventListener('devicemotion', e => {
        const acc = e.accelerationIncludingGravity;
        if (!acc) return;
        const now = Date.now();
        if (now - lastTime < 200) return;
        const delta = Math.abs(acc.x - lastX) + Math.abs(acc.y - lastY) + Math.abs(acc.z - lastZ);
        if (delta > 25) {
            createConfetti();
            hugExplosion();
            lastTime = now;
        }
        lastX = acc.x; lastY = acc.y; lastZ = acc.z;
    });
}

// ─────────────────────────────────────────
// Init
// ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    runLoader();
    initCursor();
    createSparkles();
    createPetals();
    initMusic();
    initShake();

    // Open surprise
    document.getElementById('openSurprise').addEventListener('click', () => {
        document.getElementById('welcomeScreen').classList.remove('active');
        document.getElementById('birthdayReveal').classList.add('active');
        createConfetti();
        initCandles();
        // Start music on first interaction
        const music = document.getElementById('bgMusic');
        music.play().catch(() => {});
        document.getElementById('musicToggle').textContent = '🔊';
        document.querySelector('.music-bars').classList.add('playing');
    });

    // Continue to main
    document.getElementById('continueBtn').addEventListener('click', () => {
        document.getElementById('birthdayReveal').classList.remove('active');
        const main = document.getElementById('mainContent');
        main.classList.add('active');
        initScrollReveal();
        initLightbox();
        initWish();
        createFloatingHearts();
        setTimeout(() => typeWriter(message, document.getElementById('typewriterText'), 28), 600);
    });

    // Moon popup
    document.getElementById('moon').addEventListener('click', () => {
        document.getElementById('moonPopup').classList.add('active');
    });

    document.getElementById('closePopup').addEventListener('click', () => {
        document.getElementById('moonPopup').classList.remove('active');
    });

    document.getElementById('moonPopup').addEventListener('click', e => {
        if (e.target.id === 'moonPopup') document.getElementById('moonPopup').classList.remove('active');
    });

    // Hug button
    document.getElementById('hugButton').addEventListener('click', () => {
        hugExplosion();
        createConfetti();
    });
});
