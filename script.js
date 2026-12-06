
const particles = document.getElementById('particles');

// Создание парящих сердечек и символов

function createParticle() {
    const p = document.createElement('div');
    p.className = 'particle';

    const symbols = ['♡', '♥', '✧', '❤', '❀'];

    p.textContent = symbols[
        Math.floor(Math.random() * symbols.length)
    ];

    p.style.left = Math.random() * 100 + 'vw';
    p.style.fontSize = (14 + Math.random() * 25) + 'px';
    p.style.animationDuration = (6 + Math.random() * 7) + 's';

    particles.appendChild(p);

    setTimeout(() => p.remove(), 14000);
}

setInterval(createParticle, 500);


// Создание мерцающих звёзд

for (let i = 0; i < 45; i++) {
    const star = document.createElement('div');

    star.className = 'star';
    star.textContent = '✦';
    star.style.left = Math.random() * 100 + 'vw';
    star.style.top = Math.random() * 100 + 'vh';
    star.style.fontSize = (5 + Math.random() * 10) + 'px';
    star.style.animationDelay = Math.random() * 3 + 's';

    document.body.appendChild(star);
}


// Музыка

const music = document.getElementById('music');
const musicButton = document.getElementById('musicButton');

musicButton.addEventListener('click', toggleMusic);

function toggleMusic() {
    if (music.paused) {
        music.play().then(() => {
            musicButton.textContent = '♫ Выключить';
        }).catch(() => {
            musicButton.textContent = '♫ Попробовать снова';
        });
    } else {
        music.pause();
        musicButton.textContent = '♫ Музыка';
    }
}


// Открытие письма

const startButton = document.getElementById('start');
const letter = document.getElementById('letter');

startButton.addEventListener('click', openLetter);

function openLetter() {
    startButton.style.display = 'none';
    letter.style.display = 'block';

    music.play().catch(() => {});

    musicButton.textContent = '♫ Выключить';

    for (let i = 0; i < 30; i++) {
        setTimeout(createParticle, i * 70);
    }

    setTimeout(() => {
        letter.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }, 200);
}


// Финальный сюрприз

const surpriseButton = document.getElementById('surpriseButton');
const surprise = document.getElementById('surprise');

surpriseButton.addEventListener('click', finalSurprise);

function finalSurprise() {
    surprise.style.display = 'block';

    for (let i = 0; i < 60; i++) {
        setTimeout(createParticle, i * 55);
    }

    surprise.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });

    surpriseButton.style.display = 'none';
}
