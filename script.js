// Scroll effect for navigation active links
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', () => {
  const fromTop = window.scrollY;

  navLinks.forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));

    if (
      section.offsetTop <= fromTop + 100 &&
      section.offsetTop + section.offsetHeight > fromTop + 100
    ) {
      navLinks.forEach(link => link.classList.remove('active'));
      link.classList.add('active');
    }
  });
});

// Smooth Scroll for Navigation
const links = document.querySelectorAll('.navbar a');

links.forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);

    window.scrollTo({
      top: targetSection.offsetTop - 70,
      behavior: 'smooth',
    });
  });
});
