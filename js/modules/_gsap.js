import { $, $$ } from './_utils.js';

export const Gsap = {
  create() {
    gsap.registerPlugin(SplitText, ScrollTrigger, ScrollSmoother, Flip, ScrambleTextPlugin);

    this.initScrollSmoother();

    this.initHero();
    this.initClients();
    this.initProjects();
    this.initWhatDoWeDo();
    this.initFooter();
  },

  initScrollSmoother() {
    ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.2, // seconds of smoothing
      effects: false, // set true only if you use data-speed
    });
  },

  initHero() {
    // disable scroll temporarily
    document.body.classList.add('no-scroll');

    const titleTopSplit = SplitText.create('.hero .slogan h1.top', { type: 'chars' });
    const titleBottomSplit = SplitText.create('.hero .slogan h1.bottom', { type: 'chars' });

    const tl = gsap.timeline();

    tl.from(titleTopSplit.chars, {
      opacity: 0,
      ease: 'power2.out',
      yPercent: 50,
      scaleY: 0,
      stagger: { amount: 0.6, from: 'start' },
    });

    tl.from(
      titleBottomSplit.chars,
      {
        opacity: 0,
        ease: 'power2.out',
        yPercent: 50,
        scaleY: 0,
        stagger: { amount: 0.6, from: 'end' },
      },
      0,
    );

    const cards = $$('.hero .cards .card');

    tl.from(
      cards,
      {
        scale: 0,
        ease: 'power4.out',
        duration: 1,
        stagger: {
          each: 0.15,
        },
        onComplete: () => {
          gsap.set(cards, { clearProps: 'transform' });
          this.createHeroTransition();
          document.body.classList.remove('no-scroll');
        },
      },
      '<0.5',
    );

    tl.from(
      '.hero .text div',
      {
        opacity: 0,
        yPercent: 50,
        ease: 'power4.out',
        duration: 2,
        stagger: 0.3,
      },
      '<0.5',
    );
  },

  initClients() {
    const columns = $$('.clients .column');

    columns.forEach((column) => {
      const rows = column.querySelectorAll('p');

      // SCRAMBLE TEXT
      rows.forEach((row) => {
        const splitRow = SplitText.create(row, { type: 'words' });
        gsap.to(splitRow.words, {
          duration: 1.6,
          stagger: 0.02,
          scrambleText: {
            text: '{original}',
            chars: 'lowerCase',
            speed: 0.5,
          },
          scrollTrigger: {
            trigger: row,
            start: 'top 90%',
          },
        });
      });

      // FLOAT IN
      gsap.from(rows, {
        x: (index) => (column.classList.contains('left') ? index * -10 : index * 10),
        opacity: 0,
        // ease: 'none',
        stagger: 0.1,
        scrollTrigger: {
          trigger: columns,
          start: 'top bottom',
          end: 'bottom center',
          scrub: true,
        },
      });
    });

    gsap.to('.column.left', {
      yPercent: -8,
      scrollTrigger: {
        trigger: columns,
        start: 'top bottom',
        end: 'bottom center',
        scrub: true,
      },
    });

    gsap.to('.column.right', {
      yPercent: 8,
      scrollTrigger: {
        trigger: columns,
        start: 'top bottom',
        end: 'bottom center',
        scrub: true,
      },
    });

    // CLIENT LOGO LIST
    gsap.from('.clients-footer .logo-array img', {
      opacity: 0,
      // duration: 10,
      rotate: 10,
      xPercent: 10,
      stagger: 0.1,
      scrollTrigger: '.clients-footer',
    });
  },

  initProjects() {
    // RENDER FINAL POSITIONS
    gsap.from('.selected-projects .project-anim', {
      opacity: 0,
      yPercent: 100,
      stagger: 0.1,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: 'section.selected-projects',
        start: 'top 80%',
      },
    });
  },

  initWhatDoWeDo() {
    const questionLetters = SplitText.create('.what-do-we-do .question', { type: 'chars' });

    gsap.from(questionLetters.chars, {
      opacity: 0,
      yPercent: 100,
      ease: 'expo.out',
      duration: 1.2,
      stagger: {
        each: 0.01,
        from: 'center',
      },
      scrollTrigger: {
        trigger: '.what-do-we-do',
        start: 'top center',
      },
    });

    // PIN QUESTION
    ScrollTrigger.create({
      trigger: '.what-do-we-do .question',
      pin: '.what-do-we-do .question',
      pinSpacing: false,
      start: 'top top',
      end: 'bottom top',
    });

    // CARDS AND POSTERS
    const cards = $$('.what-do-we-do .scroll-item');
    cards.forEach((card, i) => {
      const minBrightness = 0.5;

      if (i < cards.length - 1) {
        gsap.to(card, {
          // opacity: 0,
          scrollTrigger: {
            trigger: card,
            start: 'top top',
            end: 'bottom top',
            pin: true,
            pinSpacing: false,
            scrub: true,
            onUpdate: function (s) {
              const r = s.progress;
              const brightness = 1 - r * minBrightness;
              card.style.setProperty('filter', 'brightness(' + brightness + ')');
            },
          },
        });
      }

      // CARD ROTATION
      const poster = card.querySelector('.img-container');
      gsap.from(poster, {
        rotate: '-=10',
        scrollTrigger: {
          trigger: card,
          scrub: 1,
          start: 'top bottom',
          end: 'top top',
          // markers: true,
        },
      });
    });

    // NUMBER ROLLING
    const statCounters = $$('.scroll-panel .stat-counter');

    statCounters.forEach((statCounter) => {
      const text = statCounter.textContent.trim();

      const match = text.match(/(\d+)(.+)/);
      if (!match) return;

      const endValue = parseFloat(match[1]);
      const suffix = match[2] || '';

      const obj = { value: 0 };

      gsap.to(obj, {
        value: endValue,
        snap: 1,
        duration: 3,
        scrollTrigger: {
          trigger: statCounter,
          start: 'top bottom',
        },
        onUpdate: () => {
          statCounter.textContent = Math.floor(obj.value) + suffix;
        },
      });

      // ScrollTrigger.create({
      //   trigger: statCounter,
      //   start: 'center 80%', // center bottom
      //   once: true,
      //   onEnter: () => {
      //     gsap.to(statCounter, {
      //       // currentValue: y.number,
      //       duration: 3,
      //       ease: 'power2.out',
      //       onUpdate: (p) => (el.innerText = statNumberParsed * p),
      //       // delay: b * 0.1,
      //     });
      //   },
      // });
    });
  },

  initFooter() {
    const footer = $('footer .content');
    const minBrightness = 0.5;

    gsap.from(footer, {
      yPercent: -20,
      ease: 'none',
      scrollTrigger: {
        trigger: footer.parentElement,
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: ({ progress }) => {
          const brightness = progress / 2 + minBrightness;
          footer.style.setProperty('opacity', brightness);
        },
      },
    });
  },

  // Flip animation
  createHeroTransition() {
    const mainCard = $('.hero .card-main');

    // ScrollTrigger.getAll().forEach((t) => t.kill()); // mora bit samo za hero section

    const state = Flip.getState(mainCard);
    mainCard.classList.add('final');
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.hero',
        start: 'center center',
        end: '+=100%',
        scrub: true,
        pin: '.hero',
      },
    });

    tl.add(
      Flip.from(state, {
        simple: true,
        ease: 'none',
      }),
    );
  },
};
