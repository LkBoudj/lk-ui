export class Component {
  static defaultOptions = {};

  constructor(element, options = {}) {
    this.element =
      typeof element === "string"
        ? document.querySelector(element)
        : element;

    if (!(this.element instanceof HTMLElement)) {
      throw new TypeError("A valid HTML element is required.");
    }

    this.options = {
      ...this.constructor.defaultOptions,
      ...options,
    };

    this.abortController = null;
    this.initialized = false;
  }

  init() {
    if (this.initialized) return this;

    this.abortController = new AbortController();
    this.initialized = true;

    return this;
  }

  listen(eventName, handler, options = {}) {
    
    if (!this.initialized) {
      throw new Error("Initialize the component before adding events.");
    }

    this.element.addEventListener(eventName, handler, {
      ...options,
      signal: this.abortController.signal,
    });

    return this;
  }

  destroy() {
    if (!this.initialized) return this;

    this.abortController.abort();
    this.abortController = null;
    this.initialized = false;

    return this;
  }
}