# Stitch Loader

A sewing-themed loading indicator with a needle, a thread and six stitches. The stitches darken in a wave from left to right and the needle dips as the wave reaches the middle of the row.

## How to use

1. Copy the `.stitch-loader` block from `index.html`.
2. Copy the loader rules from `.needle-and-thread` onwards in `style.css`, including both `@keyframes` rules and the `prefers-reduced-motion` media query. The `body` and `.demo` rules provide the background, text styling and centering for the demo page.
3. Show the loader while your content is loading and hide it when the operation finishes. You can change `Loading...` to a more specific message, such as `Loading products...`.

## Design decisions

- Flexbox keeps the six stiches in a single row with even spacing.
- Each stitch starts 0.12 seconds after the previous one, creating a wave from left to right.
- The needle and thread share a wrapper so they move together when the needle dips.
- The illustration is decorative and uses `aria-hidden="true"`. The loading text stays available to screen readers inside the `role="status"` element.
- When reduced motion is enabled, both animations stop and the loading text stays visible.

## Known limitations

- The animation loops while loader is visible and gives no estimate of how much loading remains.
- The component using the loader controls when it appears and disappears.
