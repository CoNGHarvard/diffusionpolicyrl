const clips = [...document.querySelectorAll('video')];
const buttons = document.querySelectorAll('.switch button');
const caption = document.querySelector('#caption');
const descriptions = [
  caption.textContent,
  'In simulation, each blue-gray block must match the position and orientation of its green target. The red dot is the pusher.',
  'The target moves and rotates between trials. The policy sees the goal relative to the block.'
];
function selectClip(index) {
  clips.forEach((clip, i) => {
    clip.hidden = i !== index;
    buttons[i].setAttribute('aria-pressed', String(i === index));
    if (clip.hidden) clip.pause();
  });
  caption.textContent = descriptions[index];
  clips[index].play().catch(() => {}); // Native controls remain available if autoplay is blocked.
}
buttons.forEach((button, i) => button.onclick = () => selectClip(i));
document.querySelector('.cover').onclick = () => selectClip(0);
const observer = new IntersectionObserver(entries => {
  for (const {target, isIntersecting} of entries) {
    if (!isIntersecting) target.pause();
    else if (!target.hidden && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      target.play().catch(() => {});
    }
  }
});
clips.forEach(clip => observer.observe(clip));
