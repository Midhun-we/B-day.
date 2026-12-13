(() => {
  const candle = document.getElementById('candle');
  const flame = document.getElementById('flame');
  const wish = document.getElementById('wish');
  const wishButton = document.getElementById('wishButton');
  let celebrated = false;

  function celebrate() {
    if (celebrated) {
      if (typeof confetti === 'function') {
        confetti({ particleCount: 70, spread: 75, origin: { y: 0.65 }, colors: ['#f5a9c8', '#f6d99a', '#ffffff', '#c9b8f0'] });
      }
      wish.textContent = 'Sending you all the happiness in the world! 💗';
      return;
    }

    celebrated = true;
    flame.classList.add('out');
    candle.setAttribute('aria-label', 'The candle has been blown out');
    wish.textContent = 'Wish made! May all your dreams come true. 💖';
    wishButton.innerHTML = 'Celebrate again <span aria-hidden="true">✦</span>';

    if (typeof confetti === 'function') {
      const colors = ['#f5a9c8', '#f6d99a', '#ffffff', '#c9b8f0', '#e9a4c0'];
      confetti({ particleCount: 130, spread: 90, startVelocity: 38, origin: { y: 0.62 }, colors });
      setTimeout(() => confetti({ particleCount: 65, angle: 60, spread: 65, origin: { x: 0, y: 0.7 }, colors }), 180);
      setTimeout(() => confetti({ particleCount: 65, angle: 120, spread: 65, origin: { x: 1, y: 0.7 }, colors }), 350);
    }
  }

  candle.addEventListener('click', celebrate);
  wishButton.addEventListener('click', celebrate);
})();