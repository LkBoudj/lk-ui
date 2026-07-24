# LK UI

A lightweight, framework-independent JavaScript UI component library built to explore and apply professional component architecture using modern vanilla JavaScript.

## Description

**LK UI** is a reusable user interface component library built entirely with vanilla JavaScript.

The project provides structured UI components with configurable options, lifecycle management, event handling, and a simple public API—without relying on frameworks such as React, Vue, or Angular.

LK UI is also a practical learning project focused on understanding how component systems work internally. Instead of only using existing libraries, the project explores the architectural ideas behind them, including component initialization, state management, cleanup, inheritance, and reusable APIs.

The goal is to gradually develop LK UI into a small but well-structured library that can be used in different web projects.

## Why LK UI?

Many JavaScript projects contain repeated UI logic for buttons, modals, dropdowns, tabs, and other interactive elements.

Without a clear structure, this logic can become difficult to reuse, maintain, and clean up.

LK UI addresses this problem by providing a shared component foundation that allows each UI component to:

- Use configurable options.
- Manage its initialization state.
- Register and clean up event listeners.
- Expose a clear and reusable public API.
- Share common behavior through inheritance.
- Work independently from JavaScript frameworks.

This project was created to strengthen practical JavaScript skills while exploring topics such as object-oriented programming, class inheritance, private methods, DOM manipulation, event management, component state, and API design.

## Features

- Built with modern vanilla JavaScript.
- No external framework dependency.
- Reusable and configurable UI components.
- Shared base `Component` class.
- Default options that can be overridden.
- Component lifecycle with `init()` and `destroy()`.
- Automatic event cleanup using `AbortController`.
- Protection against duplicate initialization.
- Support for method chaining.
- Private internal methods using JavaScript private class fields.
- Clear public API through a central entry point.
- Extensible architecture for adding new components.
- Button state management for disabled and loading states.

## Current Components

## Button

The `Button` component provides a reusable API for controlling button behavior, including click handling, disabled state, loading state, and dynamic text updates.

### HTML

```html
<button id="save-button">Save</button>
```

### JavaScript

```js
import { Button } from "./lk-ui/index.js";

const saveButton = new Button("#save-button", {
  disabled: false,
  loading: false,
  loadingText: "Saving...",

  onClick(event, button) {
    button.setLoading(true);

    setTimeout(() => {
      button.setText("Saved");
      button.setLoading(false);
    }, 2000);
  },
}).init();
```

When the user clicks the button:

1. The button enters the loading state.
2. Its text changes from `Save` to `Saving...`.
3. The button is disabled to prevent repeated clicks.
4. After two seconds, its text changes to `Saved`.
5. The button becomes available again.

### Options

| Option | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | `false` | Determines whether the button is initially disabled. |
| `loading` | `boolean` | `false` | Determines whether the button starts in a loading state. |
| `loadingText` | `string` | `"Loading..."` | Text displayed while the button is loading. |
| `onClick` | `function \| null` | `null` | Callback executed when the button is clicked. |

The `onClick` callback receives two arguments:

```js
onClick(event, button) {
  // event: native click event
  // button: current Button instance
}
```

### Methods

#### `init()`

Initializes the component, applies its initial state, and registers the click event.

```js
saveButton.init();
```

Calling `init()` multiple times does not register duplicate event listeners.

#### `enable()`

Enables the button.

```js
saveButton.enable();
```

#### `disable()`

Disables the button.

```js
saveButton.disable();
```

#### `setDisabled(value)`

Updates the disabled state.

```js
saveButton.setDisabled(true);
saveButton.setDisabled(false);
```

The provided value is converted to a Boolean.

#### `setLoading(value)`

Starts or stops the loading state.

```js
saveButton.setLoading(true);
saveButton.setLoading(false);
```

While loading:

- The button is disabled.
- The loading text is displayed.
- Additional clicks are ignored.

If the button was explicitly disabled before loading, it remains disabled after loading ends.

#### `setText(text)`

Changes the button's main text.

```js
saveButton.setText("Update");
```

When called during loading, the loading text remains visible. The new text appears when loading ends.

```js
saveButton.setLoading(true);
saveButton.setText("Saved");
saveButton.setLoading(false);
```

#### `destroy()`

Removes registered event listeners and marks the component as uninitialized.

```js
saveButton.destroy();
```

The component can be initialized again:

```js
saveButton.destroy();
saveButton.init();
```

### Method Chaining

Button methods return the current instance, allowing multiple operations to be chained.

```js
saveButton
  .setText("Submit")
  .disable()
  .enable();
```

### Complete Example

```html
<button id="save-button">Save</button>

<script type="module">
  import { Button } from "./lk-ui/index.js";

  const saveButton = new Button("#save-button", {
    loadingText: "Saving...",

    onClick(event, button) {
      button.setLoading(true);

      setTimeout(() => {
        button
          .setText("Saved")
          .setLoading(false);
      }, 2000);
    },
  }).init();
</script>
```