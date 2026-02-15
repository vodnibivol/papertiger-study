import { $, $$ } from './_utils.js';
import { Gsap } from './_gsap.js';

export const Events = (function () {
  function initProjectCardEvents() {
    const projectTitleEl = $('.project-description .title');
    const projectDescEl = $('.project-description .desc');

    $$('.project-card').forEach((card) => {
      card.addEventListener('mouseenter', ({ target }) => {
        $('.project-description').classList.remove('hidden');
        target.classList.add('active');
        projectTitleEl.innerText = target.dataset.title;
        projectDescEl.innerText = target.dataset.desc;
      });

      card.addEventListener('mouseleave', ({ target }) => {
        target.classList.remove('active');
        $('.project-description').classList.add('hidden');
      });
    });
  }

  function initHeader() {
    let prevScrollY = window.scrollY;

    // HEADER
    const header = $('header');
    window.addEventListener('scroll', () => {
      const newScrollY = window.scrollY;
      const scrollDelta = newScrollY - prevScrollY;

      if (scrollDelta > 0) {
        header.classList.add('scroll-down');
      } else if (scrollDelta < 0) {
        header.classList.remove('scroll-down');
      }

      if (window.scrollY > 0) {
        header.classList.add('scrolled-down');
      } else {
        header.classList.remove('scrolled-down');
      }

      ScrollTrigger.create({
        trigger: '.scroll-panel',
        start: 'top bottom',
        end: 'bottom top',
        onEnter: () => header.classList.add('hidden'),
        onEnterBack: () => header.classList.add('hidden'),
        onLeave: () => header.classList.remove('hidden'),
        onLeaveBack: () => header.classList.remove('hidden'),
      });

      prevScrollY = newScrollY;
    });
  }

  function initLinks() {
    $$('a[href="#"], [data-click-disabled], .button').forEach((el) =>
      el.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Not implemented for this demo.');
      }),
    );
  }

  function initGsap() {
    document.fonts.ready.then(() => {
      Gsap.create();
      document.body.classList.remove('loading');
    });
  }

  return {
    init() {
      initLinks();
      initHeader();
      initProjectCardEvents();
      initGsap();
    },
  };
})();
