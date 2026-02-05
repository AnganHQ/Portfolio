const about = document.querySelector('.about');

window.addEventListener('scroll', () => {
  const top = about.getBoundingClientRect().top;
  if (top < window.innerHeight - 150) {
    about.classList.add('show');
  }
});
