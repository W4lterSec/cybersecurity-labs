document.querySelectorAll('video').forEach(video => {
  video.addEventListener('play', () => document.querySelectorAll('video').forEach(other => {
    if (other !== video) other.pause();
  }));
});
document.querySelectorAll('[data-video]').forEach(button => {
  button.addEventListener('click', async () => {
    const video = document.getElementById(button.dataset.video);
    const seek = () => { video.currentTime = Number(button.dataset.time); };
    if (video.readyState >= 1) seek();
    else { video.addEventListener('loadedmetadata', seek, {once:true}); video.load(); }
    document.querySelectorAll(`[data-video="${video.id}"]`).forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    video.scrollIntoView({block:'center', behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    try { await video.play(); } catch (_) { video.focus(); }
  });
});
document.querySelectorAll('[data-fullscreen]').forEach(button => button.addEventListener('click', async () => {
  const video = document.getElementById(button.dataset.fullscreen);
  try {
    if (video.requestFullscreen) await video.requestFullscreen();
    else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
  } catch (_) { video.focus(); }
}));
