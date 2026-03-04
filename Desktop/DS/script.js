// main script for kawaii birthday experience
const nameModal = document.getElementById('name-modal');
const nameInput = document.getElementById('name-input');
const nameSubmit = document.getElementById('name-submit');
const main = document.getElementById('main');
const mainTitle = document.getElementById('main-title');
const messageCard = document.getElementById('message-card');
const personalMsg = document.getElementById('personal-msg');
const giftSection = document.getElementById('gift-section');
const giftBox = document.getElementById('gift-box');
const albumSection = document.getElementById('album-section');
const finalPopup = document.getElementById('final-popup');
let currentName = 'Harshu';
const floatingHeartsContainer = document.getElementById('floating-hearts');

window.addEventListener('DOMContentLoaded', () => {
    nameModal.classList.remove('hidden');
    createBackgroundBalloons();
    createSparkles();
});

// create floating balloons in background
function createBackgroundBalloons() {
    const balloonEmojis = ['🎈', '🎉', '✨', '🎊'];
    const count = window.innerWidth < 600 ? 8 : 12;
    
    for (let i = 0; i < count; i++) {
        const balloon = document.createElement('div');
        balloon.classList.add('balloon-bg');
        balloon.textContent = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
        balloon.style.left = Math.random() * 100 + '%';
        balloon.style.animationDuration = (15 + Math.random() * 10) + 's';
        balloon.style.animationDelay = Math.random() * 2 + 's';
        document.body.appendChild(balloon);
    }
    // generate more balloons periodically
    setInterval(() => {
        if (Math.random() > 0.6) {
            const balloon = document.createElement('div');
            balloon.classList.add('balloon-bg');
            balloon.textContent = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
            balloon.style.left = Math.random() * 100 + '%';
            balloon.style.animationDuration = (15 + Math.random() * 10) + 's';
            document.body.appendChild(balloon);
            setTimeout(() => balloon.remove(), 25000);
        }
    }, 3000);
}

// create falling sparkles
function createSparkles() {
    setInterval(() => {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = '-10px';
        sparkle.style.animationDuration = (3 + Math.random() * 2) + 's';
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 5000);
    }, 300);
}

nameSubmit.addEventListener('click', () => {
    const name = nameInput.value.trim() || 'Harshu';
    startExperience(name);
});
nameInput.addEventListener('keypress', e => {
    if (e.key === 'Enter') {
        nameSubmit.click();
    }
});

function startExperience(name) {
    currentName = name;
    mainTitle.textContent = `Happy Birthday ${name}`;
    // set the paragraph card to the long heartfelt letter
    personalMsg.textContent = `Dear ${name},

I just wanted to take a moment to tell you how much you truly mean to me. Over all these years, you have been my comfort, my biggest strength, and the reason behind so many of my smiles. You’re  my rasgulla, my sweetest happiness, and forever mazha goluu. 🤍

The memories we’ve created together are treasures I will always keep close to my heart. Your kindness, your laugh, your caring nature, and the way you always stand by me mean more than words can ever explain. You have shaped my world in the most beautiful way.

On this special day of yours, I want you to know how deeply grateful I am for every moment we’ve shared. I hope this year brings you endless success, peace, love, and all the happiness you deserve — because you truly deserve the entire world and even more.

Happy Birthday, my harshii fharshii. Thank you for coming in my life and making my life brighter every single day. I Love you so much my butakuu 💖

With all my love, always.`;

    // fade out name modal then hide
    nameModal.classList.add('fade-out');
    setTimeout(() => {
        nameModal.classList.add('hidden');
    }, 500);
    main.classList.remove('hidden');
    // fade-in main
    setTimeout(() => main.classList.add('show'), 50);

    createHearts(30);
    setTimeout(() => messageCard.classList.remove('hidden'), 500);
    setTimeout(() => giftSection.classList.remove('hidden'), 2500);
}

function createHearts(count) {
    for (let i = 0; i < count; i++) {
        const h = document.createElement('div');
        h.classList.add('heart');
        const size = Math.random()*30+20;
        h.style.fontSize = size + 'px';
        h.style.left = Math.random()*80 + 10 + '%';
        floatingHeartsContainer.appendChild(h);
        h.addEventListener('animationend', () => h.remove());
        h.style.animationDelay = Math.random()*2 + 's';
    }
    setTimeout(() => createHearts(count), 4000);
}

giftBox.addEventListener('click', () => {
    startSurprises();
});

/* --- Sequential surprises flow --- */
const surpriseModal = document.getElementById('surprise-modal');
const surpriseText = document.getElementById('surprise-text');
const surpriseEmoji = document.querySelector('.surprise-emoji');
const surprisePhoto = document.getElementById('surprise-photo');
const surpriseNext = document.getElementById('surprise-next');
const surprisePrev = document.getElementById('surprise-prev');
const surpriseClose = document.getElementById('surprise-close');

const surprises = [
    {emoji:'✉️', text: `A handwritten note for you, ${currentName}.`, special:'note'},
    {emoji:'🌟', text: 'You make every day brighter — thank you for being you!'},
    {emoji:'🤗', text: 'Hugs, smiles, and so much love on your birthday!'},
    {emoji:'🎈', text: 'Surprise — more pop-up cards coming up!'},
    {emoji:'🎉', text: 'Time for some fun — crackers and cakes incoming!', special:'party'},
    {emoji:'🎸', text: 'Enjoy the song and our memories!'}
];

let surpriseIndex = 0;

function startSurprises(){
    // hide gift to prevent re-clicks
    giftSection.classList.add('hidden');
    surpriseIndex = 0;
    showSurprise(surpriseIndex);
}

function showSurprise(i){
    if (i < 0) i = 0;
    if (i >= surprises.length) i = surprises.length - 1;
    // hide album section and reset modal background each time
    albumSection.classList.add('hidden');
    surpriseModal.classList.remove('album-active');

    surpriseIndex = i;
    const s = surprises[i];
    surpriseEmoji.textContent = s.emoji || '🎀';
    surpriseText.textContent = s.text.replace('${currentName}', currentName);
    const scrollHint = document.getElementById('scroll-hint');
    
    // special handling
    surprisePhoto.classList.add('hidden');
    if (scrollHint) scrollHint.style.display = 'none';
    
    if (s.special === 'note'){
        // show handwritten note inside surprise modal
        const note = `Dear ${currentName},\n\nI wanted to take a moment to tell you how much you mean to me. Over all these years, you have been my rock...\n\nWith all my love, always.`;
        surpriseText.textContent = note;
    }
    if (s.special === 'party'){
        // burst crackers and cakes and confetti
        spawnConfetti(40);
        spawnCrackers(8);
        spawnCakes(4);
    }
    if (surpriseIndex === surprises.length - 1) {
        // last card triggers album + audio
        albumSection.classList.remove('hidden');
        surpriseModal.classList.add('album-active');
        // show scroll hint
        if (scrollHint) scrollHint.style.display = 'block';
        // hide photo preview (not needed)
        surprisePhoto.classList.add('hidden');
        // play audio
        setTimeout(() => {
            const audio = document.getElementById('birthday-audio');
            if (audio) {
                audio.currentTime = 0;
                audio.play().catch(e => console.warn('audio play failed', e));
            }
        }, 500);
    }
    surpriseModal.classList.remove('hidden');
}

surpriseNext.addEventListener('click', () => {
    if (surpriseIndex < surprises.length - 1){
        showSurprise(surpriseIndex + 1);
    } else {
        surpriseModal.classList.add('hidden');
        finalPopup.querySelector('p').textContent = `Today is all about you ${currentName} 💖`;
        finalPopup.classList.remove('hidden');
    }
});
surprisePrev.addEventListener('click', () => showSurprise(surpriseIndex - 1));
surpriseClose.addEventListener('click', () => surpriseModal.classList.add('hidden'));

surpriseModal.addEventListener('click', (e) => { if (e.target === surpriseModal) surpriseModal.classList.add('hidden'); });

/* confetti, crackers, cakes helpers */
function spawnConfetti(count){
    const colors = ['#ffd1dc','#ff7aa2','#fff59d','#b3e5fc','#c8e6c9'];
    for (let i=0;i<count;i++){
        const c = document.createElement('div');
        c.className = 'confetti-piece';
        c.style.left = Math.random()*100 + 'vw';
        c.style.background = colors[Math.floor(Math.random()*colors.length)];
        c.style.width = (6+Math.random()*10)+'px';
        c.style.height = (8+Math.random()*12)+'px';
        c.style.transform = `rotate(${Math.random()*360}deg)`;
        document.body.appendChild(c);
        setTimeout(()=>c.remove(), 3200);
    }
}

function spawnCrackers(count){
    const items = ['🧨','🎊','🎉'];
    for (let i=0;i<count;i++){
        const d = document.createElement('div');
        d.className = 'cracker';
        d.textContent = items[Math.floor(Math.random()*items.length)];
        d.style.left = (10 + Math.random()*80) + 'vw';
        d.style.top = (10 + Math.random()*20) + 'vh';
        d.style.animationDelay = (Math.random()*0.6)+'s';
        document.body.appendChild(d);
        setTimeout(()=>d.remove(), 2600);
    }
}

function spawnCakes(count){
    const items = ['🧁','🍰','🎂'];
    for (let i=0;i<count;i++){
        const d = document.createElement('div');
        d.className = 'cake';
        d.textContent = items[Math.floor(Math.random()*items.length)];
        d.style.left = (5 + Math.random()*90) + 'vw';
        d.style.top = (60 + Math.random()*25) + 'vh';
        d.style.animationDelay = (Math.random()*1)+'s';
        document.body.appendChild(d);
        setTimeout(()=>d.remove(), 4200);
    }
}


finalPopup.addEventListener('click', () => {
    finalPopup.classList.add('hidden');
});

/* Draggable / interactive kissing cats */
(() => {
    const kissContainer = document.getElementById('kiss-container');
    const kissHeart = kissContainer && kissContainer.querySelector('.kiss-heart');
    if (!kissContainer) return;

    // allow initial positioning on hero
    const hero = document.getElementById('hero');
    // ensure absolute positioned inside hero
    kissContainer.style.position = 'absolute';
    kissContainer.style.top = '8vh';

    let isDragging = false;
    let startX = 0, startY = 0, origX = 0, origY = 0;

    kissContainer.addEventListener('pointerdown', (e) => {
        isDragging = true;
        kissContainer.setPointerCapture(e.pointerId);
        startX = e.clientX;
        startY = e.clientY;
        const rect = kissContainer.getBoundingClientRect();
        origX = rect.left + rect.width/2;
        origY = rect.top + rect.height/2;
        kissContainer.style.transition = 'none';
    });

    window.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const newLeft = origX + dx;
        const newTop = origY + dy;
        // position relative to viewport, convert to hero coords
        const heroRect = hero.getBoundingClientRect();
        kissContainer.style.left = (newLeft - heroRect.left) + 'px';
        kissContainer.style.top = (newTop - heroRect.top) + 'px';
        kissContainer.style.transform = 'translateX(-50%)';
    });

    window.addEventListener('pointerup', (e) => {
        if (!isDragging) return;
        isDragging = false;
        kissContainer.releasePointerCapture(e.pointerId);
        kissContainer.style.transition = '';
    });

    // tap/click to trigger a quick heart burst
    kissContainer.addEventListener('click', () => {
        if (!kissHeart) return;
        // restart animation by cloning
        const newHeart = kissHeart.cloneNode(true);
        kissContainer.appendChild(newHeart);
        // remove after animation
        setTimeout(() => newHeart.remove(), 1500);
    });
})();

/* 3D Carousel Interactive Rotation */
(() => {
    const carousel3d = document.getElementById('carousel-3d');
    const wrapper = document.getElementById('carousel-3d-wrapper');
    if (!carousel3d) return;

    let rotationY = 0;
    let rotationX = 0;
    let isDragging = false;
    let startX = 0, startY = 0;
    let velocity = 0;
    let animationId = null;

    function updateCarousel() {
        carousel3d.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
    }

    wrapper.addEventListener('pointerdown', (e) => {
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        velocity = 0;
        if (animationId) cancelAnimationFrame(animationId);
        wrapper.setPointerCapture(e.pointerId);
    });

    window.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        const deltaX = e.clientX - startX;
        const deltaY = e.clientY - startY;
        
        // update rotation based on mouse movement
        rotationY += deltaX * 0.5;
        rotationX -= deltaY * 0.3;
        
        // clamp rotation X to prevent over-tilting
        rotationX = Math.max(-30, Math.min(30, rotationX));
        
        startX = e.clientX;
        startY = e.clientY;
        velocity = Math.abs(deltaX);
        
        updateCarousel();
    });

    window.addEventListener('pointerup', (e) => {
        if (!isDragging) return;
        isDragging = false;
        wrapper.releasePointerCapture(e.pointerId);
        
        // inertia scroll
        if (velocity > 2) {
            let inertia = velocity;
            const applyInertia = () => {
                if (inertia > 0.1) {
                    rotationY += inertia * 0.3;
                    inertia *= 0.95;
                    updateCarousel();
                    animationId = requestAnimationFrame(applyInertia);
                }
            };
            applyInertia();
        }
    });

    // auto-rotate for visual appeal
    let autoRotate = true;
    wrapper.addEventListener('pointerenter', () => {
        autoRotate = false;
        if (animationId) cancelAnimationFrame(animationId);
    });
    wrapper.addEventListener('pointerleave', () => {
        autoRotate = true;
        startAutoRotate();
    });

    function startAutoRotate() {
        if (autoRotate && !isDragging) {
            rotationY += 0.3;
            updateCarousel();
            requestAnimationFrame(startAutoRotate);
        }
    }
    startAutoRotate();
})();

