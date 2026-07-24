import { Component } from "../core/Component.js";

export class Button extends Component {
  static defaultOptions = {
    disabled: false,
    loading: false,
    loadingText: "Loading...",
    onClick: null,
  };

  init() {
    if (this.initialized) return this;
    super.init();
    this.originalText = this.element.textContent;

    this.setDisabled(this.options.disabled);
    this.setLoading(this.options.loading);

    this.listen("click", this.#handleClick.bind(this));
    return this;
  }
  enable() {
    return this.setDisabled(false);
  }

  disable() {
    return this.setDisabled(true);
  }

  setDisabled(value) {
    const disabled = Boolean(value);
    this.options.disabled = disabled;
    this.element.disabled = disabled || this.options.loading;

    return this;
  }
  setLoading(value) {
    const loading = Boolean(value);
    console.log("Setting loading state:", loading);
    this.options.loading = loading;
    this.element.disabled = this.options.disabled || loading;
    this.element.textContent = loading
      ? this.options.loadingText
      : this.originalText;
    return this;
  }

  setText(text) {
    const val = String(text);
    this.originalText = val;
    if (!this.options.loading) {
      this.element.textContent = val;
    }
    return this;
  }
  #handleClick(event) {
    if (this.options.disabled || this.options.loading) return;
    if (typeof this.options.onClick === "function") {
      this.options.onClick(event, this);
    }
  }
}
