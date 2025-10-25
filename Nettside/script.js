// Gjør slik at menylenkene blir markert når du scroller
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.meny a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('aktiv');
    if (link.getAttribute('href').includes(current)) {
      link.classList.add('aktiv');
    }
  });
});




