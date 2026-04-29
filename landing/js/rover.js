/* Rover-кнопки с анимацией "когтей" — требует GSAP */
(function () {
  function init(group) {
    if (group.__rcInit) return;
    group.__rcInit = true;

    const claws = document.createElement('div');
    claws.className = 'rover-claws';
    claws.innerHTML =
      '<span class="claw tl"></span>' +
      '<span class="claw tr"></span>' +
      '<span class="claw bl"></span>' +
      '<span class="claw br"></span>';
    group.appendChild(claws);

    const state = { running: false };

    const btnRect = btn => {
      const g = group.getBoundingClientRect();
      const b = btn.getBoundingClientRect();
      return { left: b.left - g.left, top: b.top - g.top, width: b.width, height: b.height };
    };

    const placeClaws = btn => {
      if (!btn) return;
      const r = btnRect(btn);
      gsap.set(claws, { left: r.left, top: r.top, width: r.width, height: r.height });
    };

    const activate = (fromBtn, toBtn) => {
      fromBtn.classList.remove('is-on');
      toBtn.classList.add('is-on');
    };

    function run(toBtn) {
      if (state.running) return;
      const fromBtn = group.querySelector('.rover-btn.is-on');
      if (!fromBtn || fromBtn === toBtn) return;

      state.running = true;

      const f = btnRect(fromBtn);
      const t = btnRect(toBtn);

      const spanLeft   = Math.min(f.left, t.left);
      const spanRight  = Math.max(f.left + f.width, t.left + t.width);
      const spanTop    = Math.min(f.top, t.top);
      const spanBottom = Math.max(f.top + f.height, t.top + t.height);
      const spanWidth  = spanRight - spanLeft;
      const spanHeight = spanBottom - spanTop;

      const overLeft   = t.left - 4;
      const overTop    = t.top - 3;
      const overWidth  = t.width + 8;
      const overHeight = t.height + 6;

      const clawEls = claws.querySelectorAll('.claw');

      const tl = gsap.timeline({
        onComplete: () => {
          state.running = false;
          placeClaws(group.querySelector('.rover-btn.is-on'));
          group.dispatchEvent(new CustomEvent('rover:change', {
            detail: { value: toBtn.dataset.val, button: toBtn }
          }));
        }
      });

      tl.to(clawEls, { scale: 1.25, duration: .135, ease: 'power2.out' }, 0)
        .to(claws, { left: spanLeft, top: spanTop, width: spanWidth, height: spanHeight, duration: .375, ease: 'power2.inOut' }, .075)
        .add(() => activate(fromBtn, toBtn), .4125)
        .to(claws, { left: overLeft, top: overTop, width: overWidth, height: overHeight, duration: .225, ease: 'power2.out' }, .45)
        .to(claws, { left: t.left, top: t.top, width: t.width, height: t.height, duration: .21, ease: 'back.out(2)' }, .675)
        .to(clawEls, { scale: 1, duration: .15, ease: 'power2.out' }, .7125)
        .to(clawEls, { opacity: .4, duration: .06, yoyo: true, repeat: 3, ease: 'none' }, .885);
    }

    group.addEventListener('click', e => {
      const btn = e.target.closest('.rover-btn');
      if (!btn || !group.contains(btn) || btn.classList.contains('is-on')) return;
      run(btn);
    });

    const place = () => placeClaws(group.querySelector('.rover-btn.is-on'));
    requestAnimationFrame(place);
    window.addEventListener('resize', place);
    if (window.ResizeObserver) new ResizeObserver(place).observe(group);
  }

  function initAll() {
    document.querySelectorAll('.rover-group').forEach(init);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

  window.RoverButtons = { init, initAll };
})();
