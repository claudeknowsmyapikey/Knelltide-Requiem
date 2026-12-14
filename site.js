'use strict';
const player = document.querySelector('video');
const trailer = document.querySelector('dialog');
document.getElementById('watch').addEventListener('click', () => {
  trailer.showModal();
  player.play().catch(() => { /* Native controls remain available. */ });
});
trailer.addEventListener('close', () => {
  player.pause();
  player.currentTime = 0;
});
trailer.addEventListener('click', event => {
  if (event.target === trailer) trailer.close();
});
const places = document.querySelector('.places');
const tabs = Array.from(places.children);
function showRegion(tab) {
  for (const item of tabs) {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  }
  if (places.scrollWidth > places.clientWidth) {
    places.scrollTo({ left: tab.offsetLeft - places.offsetLeft - 22 });
  }
}
const mobile = matchMedia('(max-width: 800px)');
function orientation() {
  places.setAttribute('aria-orientation', mobile.matches ? 'horizontal' : 'vertical');
}
orientation();
mobile.addEventListener('change', orientation);
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => showRegion(tab));
  tab.addEventListener('keydown', event => {
    const keys = {Home: 0, End: tabs.length - 1, ArrowDown: index+1, ArrowUp: index-1, ArrowRight: index+1, ArrowLeft: index-1};
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    const target = tabs[(keys[event.key] + tabs.length) % tabs.length];
    showRegion(target);
    target.focus({ preventScroll: true });
  });
});
const strip = document.getElementById('portraits');
function movePortrait(direction) {
  const stride = strip.children[1].offsetLeft - strip.children[0].offsetLeft;
  const end = strip.scrollWidth - strip.clientWidth;
  const pos = strip.scrollLeft;
  let target = (Math.round(pos / stride) + direction) * stride;
  if (direction > 0 && pos >= end - 2) target = 0;
  if (direction < 0 && pos <= 2) target = end;
  strip.scrollTo({ left: target });
}
document.getElementById('prev').addEventListener('click', () => movePortrait(-1));
document.getElementById('next').addEventListener('click', () => movePortrait(1));
strip.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    movePortrait(event.key === 'ArrowRight' ? 1 : -1);
  }
});
if (location.protocol === 'file:') {
  for (const link of document.querySelectorAll('[data-download]')) {
    link.href = '../Release/Knelltide-Requiem-Windows-x64.zip';
    link.download = 'Knelltide-Requiem-Windows-x64.zip';
  }
}
