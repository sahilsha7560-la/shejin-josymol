# Shejin & Josymol — Wedding Invitation

Tuesday, 26 January 2027, 11:30 AM · Infant Jesus Parish Church, Thalore

Static site (plain HTML, CSS and JavaScript, no build step).

## Deploy on Vercel
Upload or import this folder as a project named `shejin-josymol` (this gives the address below). Framework preset: **Other**. No build command.

The link and preview tags use `https://shejin-josymol.vercel.app/`. If your final address is different, find-and-replace that text in `index.html`. WhatsApp needs the full address to show the preview picture.

## Files
| File | What it is |
|---|---|
| `assets/opening.mp4`, `opening-poster.jpg` | Opening doors video and its first frame (from the original design) |
| `assets/dance.mp4`, `dance-poster.jpg` | Looping dancing couple on the Tuscan terrace, and its still image (from the original design) |
| `assets/gallery/shejin-josymol-01…04.jpg` (+ `-800`) | The couple's photographs |
| `assets/og-image.jpg` | WhatsApp / social preview, 1200 × 630. If you replace it, raise the number in `og-image.jpg?v=2` in `index.html` so apps fetch the new one |
| `assets/monogram.svg`, `monogram-gold.svg` | SJ monogram traced from the invitation card |
| `assets/favicon.svg`, `favicon.png`, `apple-touch-icon.png` | Browser and home-screen icons |
| `assets/song.mp3` | Background music (from the original design) |
| `assets/bg-tuscan.jpg`, `couple-footer-bg.jpg` | Section backgrounds |
| `assets/couple-frames.jpg`, `venue-bg.jpg` | Spare backgrounds kept from the original structure (not currently used) |

## Settings (top of `script.js`)
- `betrothalMapUrl`, `ceremonyMapUrl`, `receptionMapUrl` — currently Google Maps searches by venue name. Paste exact share links when you have them.
- `weddingDate` — `2027-01-26T11:30:00+05:30` (India time). "Just Married!" appears from this moment.
- `galleryCount` — how many gallery photos to show (1 to 4).

## Replace the videos (no code changes)
Keep the same file names. Use portrait 9:16 (720 × 1280), H.264 MP4, ideally under 3 MB.

1. **Dancing loop (optional):** replace `assets/dance.mp4`. It plays muted on repeat, so make the start and end match. Keep the top 45% fairly clear, because the names sit there.
2. Replace `assets/dance-poster.jpg` with the new video's first frame. It shows while the video loads:
   `ffmpeg -y -i assets/dance.mp4 -frames:v 1 -q:v 3 assets/dance-poster.jpg`
3. **Opening video (optional):** replace `assets/opening.mp4` and `opening-poster.jpg` the same way. End on a calm, light frame, because dark gold names appear over the middle of it.

## Replace the photographs
1. Save the new photo over the matching file in `assets/gallery/` (`shejin-josymol-01.jpg` to `04.jpg`). Portrait 4:5 works best (photo 02 is 2:3).
2. Save an 800-pixel-wide copy with `-800` in the name, such as `shejin-josymol-01-800.jpg`.
3. If the new photo has a different shape, update its `width` and `height` in `index.html`.
4. To show fewer photos, lower `galleryCount` in `script.js`.

## Still needed from the family
- [ ] Exact Google Maps links for St. James Church, Infant Jesus Parish Church and TSC Hall

