/* Параллакс через GSAP ScrollTrigger */
document.addEventListener('DOMContentLoaded', () => {
  // Hero параллакс
  const heroBg = document.querySelector('#hero .hero-bg');
  if (heroBg) {
    gsap.to(heroBg, {
      y: 80,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  }

  // Параллакс планеты (Секция 3)
  const planetImg = document.querySelector('#terraform .planet-img');
  if (planetImg) {
    gsap.to(planetImg, {
      x: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: '#terraform',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });
  }

  // Параллакс флота (Секция 5)
  const fleetBg = document.querySelector('#fleet .fleet-bg');
  if (fleetBg) {
    gsap.to(fleetBg, {
      x: -50,
      ease: 'none',
      scrollTrigger: {
        trigger: '#fleet',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });
  }

  // Wormhole zoom (Секция 6)
  const expBg = document.querySelector('#expeditions .exp-bg');
  if (expBg) {
    gsap.to(expBg, {
      scale: 1.05,
      ease: 'none',
      scrollTrigger: {
        trigger: '#expeditions',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });
  }
});
