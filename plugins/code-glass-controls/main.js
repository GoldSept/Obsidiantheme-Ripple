const { Plugin } = require('obsidian');

const liveFilter = '--cb-glass-live-filter';

function readSlider(style, name, fallback, min, max) {
  const text = style.getPropertyValue(name).trim();
  const value = text === '' ? fallback : Number(text);
  return Number.isFinite(value) ? Math.min(max, Math.max(min, Math.round(value))) : fallback;
}

function filterUrl(frequency, strength) {
  if (strength === 0) return 'none';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg">
    <filter id="crystal" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${frequency / 1000}" numOctaves="2" seed="92" result="noise"/>
      <feGaussianBlur in="noise" stdDeviation="2" result="blurred"/>
      <feDisplacementMap in="SourceGraphic" in2="blurred" scale="${strength}" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}#crystal")`;
}

module.exports = class CodeGlassControls extends Plugin {
  onload() {
    const docs = new Set([document]);
    const sync = () => {
      const style = getComputedStyle(document.body);
      const frequency = readSlider(style, '--cb-glass-frequency', 6, 1, 20);
      const strength = readSlider(style, '--cb-glass-strength', 45, 0, 200);
      const url = filterUrl(frequency, strength);
      for (const doc of docs) {
        const root = doc.documentElement.style;
        if (root.getPropertyValue(liveFilter) !== url) root.setProperty(liveFilter, url);
      }
    };

    const workspace = this.app.workspace;
    workspace.iterateAllLeaves(leaf => docs.add(leaf.containerEl.ownerDocument));
    this.registerEvent(workspace.on('css-change', sync));
    this.registerEvent(workspace.on('window-open', (_, win) => {
      docs.add(win.document);
      sync();
    }));
    this.registerEvent(workspace.on('window-close', (_, win) => docs.delete(win.document)));
    this.register(() => {
      for (const doc of docs) doc.documentElement.style.removeProperty(liveFilter);
      docs.clear();
    });
    sync();
  }
};
