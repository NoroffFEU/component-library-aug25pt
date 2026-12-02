# Stitch Loader

A sewing-themed loading indicator with a needle, a thread and six stitches. The stitches darken in a wave from left to right and the needle dips as the wave reaches the middle of the row.

## How to use

1. Copy the `.stitch-loader` block from `index.html`.
2. Copy the loader rules from .needle-and-thread up to the Morph Button styles in style.css, including both @keyframes rules and the prefers-reduced-motion media query. The body and .demo rules provide the background, text styling and centering for the demo page.
3. Show the loader while your content is loading and hide it when the operation finishes. You can change `Loading...` to a more specific message, such as `Loading products...`.

## Design decisions

- Flexbox keeps the six stiches in a single row with even spacing.
- Each stitch starts 0.12 seconds after the previous one, creating a wave from left to right.
- The needle and thread share a wrapper so they move together when the needle dips.
- The illustration is decorative and uses aria-hidden="true". When the loader is used independently, the loading text stays available to screen readers inside the role="status" element.
- When reduced motion is enabled, both animations stop and the loading text stays visible.

## Morphing button (added by Mathilde)

An interactive button that integrates the original Stitch Loader into a simulated saving operation. The button switches between default, loading and success states before returning to its original appearance.

- CSS Grid places the button and loader in the same grid area, while a dashed border created with `::after` connects the button visually to the sewing theme.
- `setState()` manages the component states through the `data-state` attribute, while `handleClick()` controls the sequence and timing.
- Repeated activation is prevented during the loading and success states using a state check, with `aria-disabled` communicating the button's availability.
- A visually hidden status message provides loading and success feedback to assistive technology.
- The original reduced-motion support is retained.
- To reuse the combined component, copy the `.morph-button-container` HTML structure, include both sets of CSS rules and connect `script.js` using the `defer` attribute.

## Known limitations

- The animation loops while loader is visible and gives no estimate of how much loading remains.
- The component using the loader controls when it appears and disappears.
- The saving operation is simulated using `setTimeout()` and is not connected to an API or database.
- The loading and success states each last approximately two seconds.
- The current JavaScript implementation supports one morphing button instance per page.
