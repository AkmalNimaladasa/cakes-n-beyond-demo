# Cakes n Beyond · Website concept
Five static pages for a Colombo bakery: Home, Weddings, Cakes & Treats, Gallery, and Order. The homepage uses eleven distinct original Instagram post embeds; CSS 3D artwork is original, and the WhatsApp form creates a draft without accepting payments, storing data, or sending automatically.

An unofficial, noindex portfolio concept. Instagram content remains hosted by Instagram. No contact was made and no order was placed while testing.

## Optional homepage film

With the bakery's permission, add an original, preferably landscape 1080p, silent H.264 MP4 as `assets/atelier-film.mp4` and a WebP poster of the same frame as `assets/atelier-film.webp`. Use a short, center-safe cut, H.264/yuv420p, and an MP4 optimized for streaming (`faststart`). Run `python3 build.py` and commit the two assets and rebuilt `index.html`. When both files are present the homepage shows a borderless film with silent inline autoplay while in view, no player UI, and a still image for reduced-motion preferences. Without both assets, it renders the existing homepage without a blank film section.
