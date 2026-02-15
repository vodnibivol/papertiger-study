// UTILS

export const $ = (sel) => document.querySelector(sel);

export const $$ = (sel) => document.querySelectorAll(sel);

export const _repeatString = (n, string) => new Array(n).fill(string).join('');

export function _renderString(template, data /** Array/String */) {
  // core function for string replacing/rendering
  if (Array.isArray(data)) {
    return data.map((data_item) => _renderElement(template, data_item)).join('');
  } else if (typeof data === 'object' && data !== null) {
    return _renderElement(template, data);
  } else {
    throw new Error('Error rendering string...');
  }
}

function _renderElement(template, data) {
  // set styles
  template = template.replaceAll(/:style\="(\w+)"/g, (match, group1) => {
    return `style="${objectToCSS(data[group1])}"`;
  });

  // set text
  Object.entries(data).forEach(([key, value]) => {
    const regex = new RegExp(`{{\\s*${key}\\s*}}`, 'g');
    template = template.replace(regex, value);
  });
  return template;
}

function objectToCSS(object) {
  return Object.entries(object)
    .map(([key, value]) => `${kebabCase(key)}:${value};`)
    .join('');
}

function kebabCase(string) {
  return string.replace(/([A-Z])/, '-$1').toLowerCase();
}

export function shuffledArray(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}
