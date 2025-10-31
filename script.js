const btn = document.getElementById('surpriseBtn');
const surprise = document.getElementById('surprise');
const heartsContainer = document.getElementById('hearts');

btn.addEventListener('click', () => {
  surprise.classList.toggle('hidden');
  
  // Generate floating hearts
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '💜';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (2 + Math.random() * 3) + 's';
    heartsContainer.appendChild(heart);
    
    setTimeout(() => heart.remove(), 4000);
  }
});
