/* Fade-in секций при скролле */
document.addEventListener('DOMContentLoaded', () => {
  // Секции
  gsap.utils.toArray('section').forEach(section => {
    gsap.from(section, {
      opacity: 0,
      y: 30,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  // Карточки abilities (Секция 4)
  gsap.utils.toArray('.ability-card').forEach((card, i) => {
    gsap.from(card, {
      opacity: 0,
      y: 20,
      duration: 0.5,
      delay: i * 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 90%',
        toggleActions: 'play none none none'
      }
    });
  });

  // Marketplace карточки (Секция 7)
  gsap.utils.toArray('.market-card').forEach((card, i) => {
    gsap.from(card, {
      opacity: 0,
      y: 20,
      duration: 0.5,
      delay: i * 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '#marketplace',
        start: 'top 70%',
        toggleActions: 'play none none none'
      }
    });
  });

  // FAQ items (Секция 10)
  gsap.utils.toArray('.faq-item').forEach((item, i) => {
    gsap.from(item, {
      opacity: 0,
      y: 16,
      duration: 0.4,
      delay: i * 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: item,
        start: 'top 90%',
        toggleActions: 'play none none none'
      }
    });
  });

  // Community карточки (Секция 11)
  gsap.utils.toArray('.community-card').forEach((card, i) => {
    gsap.from(card, {
      opacity: 0,
      y: 20,
      duration: 0.5,
      delay: i * 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '#community',
        start: 'top 70%',
        toggleActions: 'play none none none'
      }
    });
  });

  // FAQ accordion
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
});
