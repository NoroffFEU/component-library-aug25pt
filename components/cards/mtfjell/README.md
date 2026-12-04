# Product Card

A responsive product card for a contemporary furniture store, displaying a product image, object number, category, title, price, description and call-to-action.

## How to use

Copy the `.card-container` HTML structure and include `style.css`. Replace the product image, alt text and product information with your own content.

Use `.card-grid` to display multiple cards in a responsive layout.

## Design decisions

- CSS custom properties keep colours, typography and spacing consistent.
- CSS Grid creates a responsive layout with one, two or three columns.
- Flexbox structures the card content and aligns the buttons within each row.
- `object-fit: cover` prevents image distortion.
- A background colour on the object label improves readability across different images.
- Rounded corners, a subtle border and a box-shadow define the card.
- Hover and keyboard focus states provide visual feedback.

## Quick view (added by Kacper)

"View product" opens a quick view: one shared native `<dialog>` that shows a larger image, the category, title, price and description of the clicked card.

- `script.js` copies the content from the card the button belongs to (`button.closest(".card-container")`), so the card markup stays the single source of truth and it works for any number of cards.
- `showModal()` gives the backdrop, Esc to close, focus moved into the dialog and an inert page behind it. The script adds closing on a backdrop click and moves focus back to the button that opened the dialog.
- Each button has an `aria-label` with the product name (e.g. "View product: Arc desk lamp" – it starts with the visible text, so voice control users can say what they see) and `aria-haspopup="dialog"`.
- To add a card: copy a `.card-container` and keep `data-quickview` on its button.
- `.quickview__extra` is an empty slot for the next developer in the chain.

## Known limitations

- Product information is static.
- The quick view shows the same information as the card – there is no separate product page yet.
- Product images may be cropped to fit the image container.
