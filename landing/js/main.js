/* Регистрация GSAP плагинов + инициализация */
document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  // Hero: fade-in при загрузке
  const heroContent = document.querySelector('#hero .hero-content');
  if (heroContent) {
    gsap.from(heroContent.querySelector('h1'), { opacity: 0, y: 30, duration: 0.8, ease: 'power2.out' });
    gsap.from(heroContent.querySelector('.subhead'),   { opacity: 0, y: 20, duration: 0.8, delay: 0.2, ease: 'power2.out' });
    gsap.from(heroContent.querySelector('.body-text'), { opacity: 0, y: 20, duration: 0.8, delay: 0.3, ease: 'power2.out' });
    gsap.from(heroContent.querySelector('.hero-ctas'), { opacity: 0, y: 20, duration: 0.8, delay: 0.4, ease: 'power2.out' });
    gsap.from(heroContent.querySelector('.trust-strip'), { opacity: 0, duration: 0.8, delay: 0.6, ease: 'power2.out' });
  }

  // Дрон: float анимация
  const droneImg = document.querySelector('.drone-img');
  if (droneImg) {
    gsap.to(droneImg, { y: 15, duration: 4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  }

  // Halo монеты
  const coinHalo = document.querySelector('.coin-halo');
  if (coinHalo) {
    gsap.to(coinHalo, { opacity: 0.4, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  }
});
