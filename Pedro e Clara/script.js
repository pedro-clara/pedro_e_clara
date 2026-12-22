const start = new Date('2024-12-21T00:00:00-03:00').getTime();
function updateCounter() {
  const elapsed = Math.max(0, Math.floor((Date.now() - start) / 1000));
  const values = {
    days: Math.floor(elapsed / 86400),
    hours: Math.floor(elapsed / 3600) % 24,
    minutes: Math.floor(elapsed / 60) % 60,
    seconds: elapsed % 60
  };
  for (const [key, value] of Object.entries(values)) {
    document.getElementById(key).textContent = String(value).padStart(2, '0');
  }
}
updateCounter();
setInterval(updateCounter, 1000);

const dialog = document.getElementById('lightbox');
const photos = [...document.querySelectorAll('.gallery-item')];
const fullImage = document.getElementById('lightbox-image');
let current = 0;
function showPhoto(index) {
  current = (index + photos.length) % photos.length;
  const thumbnail = photos[current].querySelector('img');
  fullImage.src = thumbnail.src;
  fullImage.alt = thumbnail.alt;
  document.getElementById('photo-count').textContent = (current + 1) + ' / ' + photos.length;
}
photos.forEach((button, index) => button.addEventListener('click', () => {
  showPhoto(index);
  dialog.showModal();
}));
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.querySelector('.prev').addEventListener('click', () => showPhoto(current - 1));
dialog.querySelector('.next').addEventListener('click', () => showPhoto(current + 1));
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showPhoto(current - 1);
  if (event.key === 'ArrowRight') showPhoto(current + 1);
});
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  }
});
