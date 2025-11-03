class CombinedCounterB extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    const title = this.getAttribute('title') || 'Varian B Counter';
    const value = parseInt(this.getAttribute('value')) || 0;

    // Shadow DOM template
    this.shadowRoot.innerHTML = `
      <style>
        .wrapper {
          border: 1px solid #000;
          padding: 1px;
          width: 180px;
          font-family: sans-serif;
        }
        counter-display-b {
          display: block;
        }
      </style>
      <div class="wrapper">
        <counter-display-b id="displayB" title="${title}" value="${value}"></counter-display-b>
        <counter-controls-b id="controlsB" target="internalDisplayB"></counter-controls-b>
      </div>
    `;
  }

  connectedCallback() {
    // Fix the target reference after elements are created
    const display = this.shadowRoot.getElementById('displayB');
    const controls = this.shadowRoot.getElementById('controlsB');

    // Since shadowRoot can't use document.getElementById(),
    // we'll manually wire them up.
    controls.updateTarget = (delta) => {
      display.count += delta;
    };
  }
}

customElements.define('combined-counter-b', CombinedCounterB);
