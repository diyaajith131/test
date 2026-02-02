document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const message = document.getElementById('message');
    const title = document.querySelector('.title');
    const buttons = document.querySelector('.buttons');

    let noHoverCount = 0;

    yesBtn.addEventListener('click', () => {
        title.style.display = 'none';
        buttons.style.display = 'none';
        message.innerHTML = 'I love uuuuu ❤️❤️❤️';
        createLoveExplosion();
    });

    noBtn.addEventListener('mouseover', () => {
        noHoverCount++;
        moveNoButton();
    });

    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        moveNoButton();
    });

    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        moveNoButton();
    });

    function moveNoButton() {
        const maxX = window.innerWidth - noBtn.offsetWidth - 50;
        const maxY = window.innerHeight - noBtn.offsetHeight - 50;

        const randomX = Math.max(50, Math.random() * maxX);
        const randomY = Math.max(50, Math.random() * maxY);

        noBtn.style.position = 'fixed';
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
        noBtn.style.zIndex = '1000';

        if (noHoverCount >= 5) {
            noBtn.innerHTML = 'Give up! 💕';
        }
    }

    function createLoveExplosion() {
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                createHeart();
            }, i * 100);
        }
    }

    function createHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = `${Math.random() * 100}vw`;
        heart.style.top = '100vh';
        heart.style.fontSize = `${20 + Math.random() * 30}px`;
        heart.style.zIndex = '5';
        heart.style.animation = `floatHeart ${3 + Math.random() * 4}s ease-in-out forwards`;
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 7000);
    }

    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerHTML = '❤️';
            heart.style.left = `${Math.random() * 100}%`;
            heart.style.animationDuration = `${4 + Math.random() * 4}s`;
            heart.style.animationDelay = `${Math.random() * 5}s`;
            document.querySelector('.hearts').appendChild(heart);
        }, i * 300);
    }
});