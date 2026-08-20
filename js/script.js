// Script para lightbox y modal de mensaje
document.addEventListener('DOMContentLoaded', () => {
  const galleryImgs = document.querySelectorAll('.grid img');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.querySelector('.lb-img');
  const lbClose = document.querySelector('.lb-close');

  galleryImgs.forEach(img => {
    img.addEventListener('click', () => {
      lbImg.src = img.src;
      lbImg.alt = img.alt || '';
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  lbClose.addEventListener('click', () => lightbox.setAttribute('aria-hidden', 'true'));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.setAttribute('aria-hidden', 'true'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lightbox.setAttribute('aria-hidden', 'true'); });
});
