// The picture of a shot: drag the line to compare the photo with the scoring.
// Without this script the picture stands still and shows no knob and no hint.
for (const box of document.querySelectorAll('.target')) {
  const line = box.querySelector('.line');
  let at = parseFloat(getComputedStyle(box).getPropertyValue('--at')), from = null;
  const set = v => {
    at = Math.min(100, Math.max(0, v));
    box.style.setProperty('--at', at + '%');
    line.setAttribute('aria-valuenow', Math.round(at));
    line.setAttribute('aria-valuetext', Math.round(at) + '% photo');
  };
  const follow = e => { const r = box.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); };

  // A finger may only be scrolling the page past the picture, so the line waits for a sideways move or a tap.
  box.addEventListener('pointerdown', e => {
    if (e.button) return;
    from = e.clientX;
    box.setPointerCapture(e.pointerId);
    if (e.pointerType === 'mouse') { from = null; follow(e); }
  });
  box.addEventListener('pointermove', e => {
    if (!box.hasPointerCapture(e.pointerId)) return;
    if (from !== null && Math.abs(e.clientX - from) < 6) return;
    from = null;
    follow(e);
  });
  box.addEventListener('click', follow);

  const keys = { ArrowLeft: -2, ArrowDown: -2, ArrowRight: 2, ArrowUp: 2, PageDown: -10, PageUp: 10, Home: -100, End: 100 };
  line.addEventListener('keydown', e => {
    if (!(e.key in keys)) return;
    e.preventDefault();
    set(at + keys[e.key]);
  });

  for (const [k, v] of Object.entries({ role: 'slider', tabindex: 0, 'aria-label': 'Compare the photo with the scoring', 'aria-valuemin': 0, 'aria-valuemax': 100 })) line.setAttribute(k, v);
  set(at);
  box.classList.add('live');
  const hint = box.closest('figure').querySelector('.hint');
  if (hint) hint.hidden = false;
}
