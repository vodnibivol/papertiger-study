import { $, shuffledArray, _renderString, _repeatString } from './_utils.js';

function renderProjectCards() {
  const HTMLTemplate = $('template[for="project-card"]').innerHTML;
  const projectData = [
    {
      thumbnail: './img/project-cards/project-1.avif',
      title: 'Vibrant',
      desc: 'Unified branding and website for a health and longevity practice',
    },
    {
      thumbnail: './img/project-cards/project-5.avif',
      title: 'Just Salad',
      desc: 'Playful web experience bringing BBMG’s iconic branding to life',
    },
    {
      thumbnail: './img/project-cards/project-6.avif',
      title: 'Eppright Homes',
      desc: 'Luxury homebuilder site with flexible Webflow components',
    },
    {
      thumbnail: './img/project-cards/project-4.avif',
      title: 'PBS - North Carolina',
      desc: 'Interactive website for a storied regional broadcaster',
    },
    {
      thumbnail: './img/project-cards/project-3.webp',
      title: 'Titan',
      desc: "Webflow site to support a modern RIA's growth strategy",
    },
    {
      thumbnail: './img/project-cards/project-2.jpg',
      title: 'Betterment',
      desc: 'Product-grade design system for a leading fintech platform',
    },
  ];

  const renderedHTML = _renderString(HTMLTemplate, projectData);
  $('.project-cards').insertAdjacentHTML('beforeend', renderedHTML);
}

function renderProjects() {
  const HTMLTemplate = $('template[for="scroll-panel"]').innerHTML;
  const projectData = [
    {
      index: 1,
      description:
        "We partner with brands to create design systems that scale. Our work includes art direction, responsive web design, and visual content that communicates what words can't.",
      verb: 'Design',
      posterFilename: 'poster-1.webp',
      posterText: '99%',
    },
    {
      index: 2,
      description:
        'We build websites that empower founders and marketers to react quickly, test concepts, and measure results. We cut our teeth as full-stack developers on enterprise platforms and custom builds, and we apply that same discipline to low-code systems like Webflow. We specialize in large-scale migrations from WordPress to Webflow, helping organizations move past painful maintenance and frankenstein builds to clean, modern systems.',
      verb: 'Engineering',
      posterFilename: 'poster-2.webp',
      posterText: '590+',
    },
    {
      index: 3,
      css: {
        backgroundColor: '#6DC9BC',
      },
      description:
        'Our approach to strategy is precise, efficient, and grounded in expertise. We consider everything from competitive landscape and project goals to tactical plans for SEO and conversion optimization. Strategic planning sets the foundation for creative work, so we move through it quickly and deliberately. Our process eliminates the bottlenecks and endless conceptual discussions that drag out early phases and cause delays downstream.',
      verb: 'Strategy',
      posterFilename: 'poster-3.webp',
      posterText: '150B',
    },
  ];

  const renderedHTML = _renderString(HTMLTemplate, projectData);
  $('.scroll-panel').insertAdjacentHTML('beforeend', renderedHTML);
}

function renderMovingText() {
  const HTMLWordTemplate = $('template[for="moving-text-word"]').innerHTML;

  const lineData = [
    { sup: '18+', word: '18 Years' },
    { sup: '525', word: 'Projects' },
    { sup: '(917)', word: 'New York City' },
    { sup: '123', word: 'Stat Here' },
    { sup: 'ZERO', word: 'Scrubs' },
    { sup: '(201)', word: 'New Jersey' },
    { sup: '6', word: 'Countries' },
    { sup: 'ZERO', word: 'Reptilians' },
    { sup: '2', word: 'Brothers' },
  ];

  let renderedHTML = '';
  const LINES_NO = 5;

  for (let i = 0; i < LINES_NO; i++) {
    let html = '<div class="text-line">';
    const shuffledWords = shuffledArray(lineData);
    html += _repeatString(2, shuffledWords.map((object) => _renderString(HTMLWordTemplate, object)).join(''));
    html += '</div>';
    renderedHTML += html;
  }

  $('.text-lines').insertAdjacentHTML('beforeend', renderedHTML);
}

function renderNews() {
  const data = [
    {
      category: 'Work',
      text: "Behind the Build: Betterment's Design System",
      thumbnail: 'news-1.jpg',
    },
    {
      category: 'News',
      text: 'Partner Mirko Santangelo Named "Community Leader in AI" by Friends of Figma',
      thumbnail: 'news-2.webp',
    },
    {
      category: 'Work',
      text: 'New Launch: Titan',
      thumbnail: 'news-3.jpg',
    },
  ];

  const HTMLWordTemplate = $('template[for="news-list-item"]').innerHTML;
  const renderedHTML = _renderString(HTMLWordTemplate, data);

  $('.news-list').insertAdjacentHTML('beforeend', renderedHTML);
}

export function render() {
  renderProjectCards();
  renderProjects();
  renderMovingText();
  renderNews();
}
