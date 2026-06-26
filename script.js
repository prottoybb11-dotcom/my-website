const page1 = document.getElementById('page1');
const page2 = document.getElementById('page2');
const page3 = document.getElementById('page3');
const page4 = document.getElementById('page4');
const page5 = document.getElementById('page5');
const page6 = document.getElementById('page6');
const letsDanceBtn = document.getElementById('letsDanceBtn');
const unlockWishBtn = document.getElementById('unlockWishBtn');
const openMessageBtn = document.getElementById('openMessageBtn');
const nextSurpriseBtn = document.getElementById('nextSurpriseBtn');
const partyAgainBtn = document.getElementById('partyAgainBtn');

function goToPage2() {
  page1.classList.add('hidden');
  page2.classList.remove('hidden');
  startConfetti();
}

function goToPage4() {
  page3.classList.add('hidden');
  page4.classList.remove('hidden');
  startRibbons();
}

function goToPage5() {
  page4.classList.add('hidden');
  page5.classList.remove('hidden');
  startFallingFlowers();
}

function goToPage6() {
  page5.classList.add('hidden');
  page6.classList.remove('hidden');
  startFallingStars6();
}

function partyAgain() {
  window.location.reload();
}

letsDanceBtn.addEventListener('click', goToPage2);
unlockWishBtn.addEventListener('click', goToPage4);
openMessageBtn.addEventListener('click', goToPage5);
nextSurpriseBtn.addEventListener('click', goToPage6);
partyAgainBtn.addEventListener('click', partyAgain);

// Reveal word on dancer click
let clickedCount = 0;

function revealWord(card, word) {
  const span = card.querySelector('.reveal-word');

  // Only count first click per card
  if (!span.classList.contains('visible')) {
    clickedCount++;
    span.textContent = word;
    span.classList.add('visible');

    // bounce the card
    card.style.transform = 'scale(1.1)';
    setTimeout(() => { card.style.transform = 'scale(1)'; }, 200);

    // After all 4 clicked, go to page 3
    if (clickedCount === 4) {
      setTimeout(() => {
        page2.classList.add('hidden');
        page3.classList.remove('hidden');
      }, 1000);
    }
  }
}

// Confetti
function startConfetti() {
  const container = document.getElementById('confettiContainer');
  const colors = ['#ff6bcb', '#ffd700', '#00e5ff', '#ff4545', '#a3ff70', '#ffffff', '#ff9a00'];
  for (let i = 0; i < 60; i++) {
    const piece = document.createElement('div');
    piece.classList.add('confetti-piece');
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.top = '-20px';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = (Math.random() * 3 + 2) + 's';
    piece.style.animationDelay = (Math.random() * 4) + 's';
    piece.style.width = (Math.random() * 6 + 5) + 'px';
    piece.style.height = (Math.random() * 8 + 10) + 'px';
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    container.appendChild(piece);
  }
}

// CAROUSEL
let currentSlide = 0;
const track = document.getElementById('carouselTrack');
const dots = document.querySelectorAll('.dot');
const totalSlides = 5;

function updateCarousel() {
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentSlide);
  });
}

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    currentSlide = index;
    updateCarousel();
  });
});

// Touch swipe support
let startX = 0;
track.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
});

track.addEventListener('touchend', (e) => {
  const endX = e.changedTouches[0].clientX;
  const diff = startX - endX;
  
  if (diff > 50 && currentSlide < totalSlides - 1) {
    currentSlide++;
    updateCarousel();
  } else if (diff < -50 && currentSlide > 0) {
    currentSlide--;
    updateCarousel();
  }
});


// FALLING RIBBONS for page 4
function startRibbons() {
  const colors = ['#ff6bcb', '#c77dff', '#ffd700', '#00e5ff', '#ff4545', '#a3ff70'];
  for (let i = 0; i < 80; i++) {
    const ribbon = document.createElement('div');
    ribbon.classList.add('ribbon-piece');
    ribbon.style.left = Math.random() * 100 + 'vw';
    ribbon.style.top = '-40px';
    ribbon.style.background = colors[Math.floor(Math.random() * colors.length)];
    ribbon.style.height = (Math.random() * 40 + 30) + 'px';
    ribbon.style.animationDuration = (Math.random() * 4 + 3) + 's';
    ribbon.style.animationDelay = (Math.random() * 5) + 's';
    page4.appendChild(ribbon);
  }
}


// FALLING FLOWERS for page 5
function startFallingFlowers() {
  const container = document.getElementById('fallingFlowers');
  const colors = ['#ff9de2', '#c77dff', '#ff6bcb', '#a3ff70', '#ffd700', '#00e5ff', '#ff8fab'];
  for (let i = 0; i < 120; i++) {
    const petal = document.createElement('div');
    petal.classList.add('fall-flower');
    petal.style.left = Math.random() * 100 + 'vw';
    petal.style.top = '-20px';
    petal.style.background = colors[Math.floor(Math.random() * colors.length)];
    petal.style.width = (Math.random() * 8 + 6) + 'px';
    petal.style.height = (Math.random() * 8 + 6) + 'px';
    petal.style.animationDuration = (Math.random() * 2 + 1) + 's';
    petal.style.animationDelay = (Math.random() * 3) + 's';
    container.appendChild(petal);
  }
}


// FALLING GLOWING DOTS for page 6
function startFallingStars6() {
  const container = document.getElementById('fallingStars6');
  const colors = ['#ffffff', '#ffd700', '#ff69b4', '#00ffff', '#c77dff', '#ff8fab'];
  for (let i = 0; i < 100; i++) {
    const star = document.createElement('div');
    star.classList.add('star6-piece');
    star.style.left = Math.random() * 100 + 'vw';
    star.style.top = '-10px';
    star.style.background = colors[Math.floor(Math.random() * colors.length)];
    star.style.width = (Math.random() * 5 + 3) + 'px';
    star.style.height = star.style.width;
    star.style.boxShadow = `0 0 6px 2px ${colors[Math.floor(Math.random() * colors.length)]}`;
    star.style.animationDuration = (Math.random() * 3 + 2) + 's';
    star.style.animationDelay = (Math.random() * 5) + 's';
    container.appendChild(star);
  }
}
