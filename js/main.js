'use sctrict';

import { render } from './modules/_render.js';
import { Events } from './modules/_events.js';

const Main = (function () {
  // INIT
  function init() {
    render();
    Events.init();
  }

  return { init };
})();

Main.init();
