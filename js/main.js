'use sctrict';

import { render } from './modules/render.js';
import { Events } from './modules/events.js';

const Main = (function () {
  // INIT
  function init() {
    render();
    Events.init();
  }

  return { init };
})();

Main.init();
