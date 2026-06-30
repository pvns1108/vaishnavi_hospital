// Vaishnavi Multispecialty Hospital — site script
// Small progressive-enhancement touches only; the page works fine without JS.

document.addEventListener('DOMContentLoaded', function () {
  // Highlight the nav link matching the section currently in view.
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('nav .links a');

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.getAttribute('id');
            navLinks.forEach(function (link) {
              var match = link.getAttribute('href') === '#' + id;
              link.style.borderColor = match ? 'var(--teal)' : 'transparent';
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  // Smooth-scroll fallback for browsers that ignore CSS scroll-behavior.
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href').slice(1);
      var target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
