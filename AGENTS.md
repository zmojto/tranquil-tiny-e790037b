# Project conventions

- Store retreat booking deadline copy in the optional `bookingDeadlineText` catalog field and render it with explicit strong emphasis; this keeps formatting independent of wording or dates.
- Mark gallery photos whose key detail touches the top edge in the optional `galleryTopAnchoredImages` catalog field; the hover zoom then grows from the top so the detail is never clipped.
- Serve migrated photographs as WebP files under `public/images` and reference them with literal `/images/...` paths instead of CDN pointer imports; this keeps image URLs independent of the editor and bundler.
