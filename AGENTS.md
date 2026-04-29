# AGENTS.md

Chrome extension (Manifest V3) that adds a "like" button to Radio Swiss Classic tracks.

## Structure

- `content.js` - content script injected on `*.radioswissclassic.ch/*`
- `style.css` - styles for the custom button
- `manifest.json` - extension config (V3, no background service worker)

## Development

No build step. Load the directory directly in Chrome via `chrome://extensions` → "Load unpacked".

`popup.html` and `icon.png` are referenced in `manifest.json` but do not exist yet.

## Testing

No tests configured. `npm test` exits with error.

## Notes

- `package.json` is a stub; this is not a Node app
- Supabase permission declared in `host_permissions` but not yet used
- Content script traverses DOM with hardcoded parent traversal (line 12 of `content.js`)
