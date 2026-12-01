# Far West Museum — Group 2: Chinese Immigrants (Exhibit Website)

Static site skeleton. **All narrative content is intentionally placeholder** (`[PLACEHOLDER]`,
`[IMAGE PLACEHOLDER]`, `[NUMBER]`) so the structure can be reviewed before drafting copy.

## Run it

```bash
cd exhibit
python3 -m http.server 8099      # then open http://localhost:8099/
```

Or simply open `exhibit/index.html` in a browser — no build step, no dependencies.

## Files

| Path | Purpose |
|---|---|
| `exhibit/index.html` | All six timed sections + appendix, semantic markup |
| `exhibit/assets/styles.css` | Museum palette, card/grid layout, placeholder & image-slot styling, print styles |
| `exhibit/assets/app.js` | 10-minute timer bar, checkpoint jumps, reveal-on-scroll, placeholder counter, inline draft mode |
| `chinese_immigrants_exhibit_outline.md` | Original planning outline (source of the section/time budget) |

## Structure & time budget

| Section | Time | Anchors |
|---|---|---|
| 1. Introduction / Hook | 0:00–1:00 | `#section-1` |
| 2. History — Who Came & Why | 1:00–3:00 | `#section-2` |
| 3. Disadvantages & Adversity | 3:00–5:00 | `#section-3` |
| 4. Successes & Contributions | 5:00–7:30 | `#section-4` |
| 5. Failures & Losses | 7:30–8:30 | `#section-5` |
| 6. Conclusion & Takeaway | 8:30–10:00 | `#section-6` |
| Appendix — Production Notes | not presented | `#appendix` |

## Built-in helpers

- **Sticky timer bar** — Start/Pause/Reset; progress ticks mark each section boundary; turns red past 10:00.
- **Checkpoint jump buttons** (Appendix) — set the clock to 1:00 / 3:00 / 5:00 / 7:30 / 8:30 / 10:00 for rehearsals.
- **Placeholder counter** — footer reports how many placeholders remain unfilled.
- **Inline draft mode** — double-click any placeholder paragraph to type (not saved; edit the HTML to persist).
- **Image slots** — dashed boxes with aspect ratios ready to swap for real `<img>` tags (hero, maps, portraits, gallery, artifact cards).

## Next step

Fill content section by section, e.g. "write Section 2" or "fill everything".
