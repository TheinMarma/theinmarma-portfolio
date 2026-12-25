# Rehearsal: product card demos

Two short demos at the top of the Products cards. Each plays once when it
scrolls into view and rests on its result.

Gold: `static-card` (the crop and quiet rows) and `table-edit` (a value changes,
then the total it feeds rolls). Changed: each product's own colors and words,
no window chrome on Whatisdue, no cursor on aaine.

Beats, Whatisdue: the cursor reaches Record → press → the button becomes Paid →
balance $3,000 to $1,500, 40% to 70%, the bar fills → the cursor moves clear.
Beats, aaine: a new inquiry opens at the top of Leads → the rows make room →
12 becomes 13 → its highlight fades. Beside Whatisdue it waits for that one.

Captured: 1280 and 390 with `film.mjs --gate`; the page at 320, 390, 600, 700,
768, 860, 861, 900, 1280; reduced motion (shows the result, nothing moves).

Gate: `rehearsal passed` for both demos at 1280 and 390, filmed in a small Vite
page that imports this kit and these files.

Film:
- `kit override` on the site itself (dev and production): the tool identifies kit
  CSS by its file path, which Next's bundled stylesheets lose. Gone in the Vite page.
- `jump` / `settle snap` on the balance: `Count` puts its hidden digit strip back
  after rolling. Same digit in the window; stills across the end show no change.
- Sampling gaps up to 40ms at the last pass, so the tool calls coverage
  inconclusive.

Review: by the author from the stills, not by a fresh reviewer.
Assumptions: the names, amounts and matters are invented; the labels are a
simplified version of each product, not a copy of its screens.
Not checked: Safari, Firefox, a physical phone.
