# Birthday Surprise — Project Progress

## Project Overview
A cute, emotional, and aesthetic birthday surprise webpage for **Dhanno** (Dhanesa).
Built with pure HTML, CSS, and JavaScript — no frameworks.

---

## What's Been Built

### Core Pages & Flow
- Loading screen with bouncing emoji and animated progress bar
- Welcome screen — "Hey Dhanno…" with glowing surprise button
- Birthday reveal — animated cake with 3 interactive candles (click to blow out)
- Main content — scrollable sections that reveal on scroll

### Sections (in order)
1. Days Counter — animated number roll-up from friendship start date (Oct 1, 2025)
2. Heartfelt Message — typewriter-style letter "Dear Dhanno…"
3. Why You Are Amazing — 5 animated list items sliding in one by one
4. Our Story (Timeline) — 4 milestones with emoji dots
5. Memory Gallery — 3 polaroid-style photos with rotation and hover effects
6. Video Memories — 2 videos in styled white cards
7. Send a Wish to the Stars — input field, wish floats up and fades
8. Hidden Moon Surprise — click 🌙 for a popup message
9. Final Section — floating hearts + "Send Birthday Hug" button with explosion

### Features & Interactions
- Custom 🌸 cursor (desktop)
- Falling petals background (🌸🌷🌺)
- Floating sparkles background
- Confetti on button clicks
- Lightbox — click any photo to open full screen
- Music player (top-right pill) with animated equalizer bars
- Shake to confetti on mobile (devicemotion)
- Scroll-reveal animations via IntersectionObserver
- Hug button — emoji explosion + confetti

---

## Files
| File | Purpose |
|------|---------|
| `index.html` | Full page structure |
| `styles.css` | All styling and animations |
| `script.js` | All interactions and logic |
| `images/` | Photo memories folder |
| `videos/` | Video memories folder |
| `birthday-music.mp3` | Optional background music (add manually) |

### Current Media Files
**Images** (in `images/`)
- WhatsApp Image 2026-03-10 at 20.55.00.jpeg
- WhatsApp Image 2026-03-10 at 20.55.00 (1).jpeg
- WhatsApp Image 2026-03-10 at 20.55.06.jpeg

**Videos** (in `videos/`)
- WhatsApp Video 2026-03-10 at 20.55.00.mp4
- WhatsApp Video 2026-03-10 at 20.55.06.mp4

---

## Key Customisations Made
- Name changed from "Dhanesa" → "Dhanno" everywhere
- "Late Night Talks" timeline text → "I am still waiting for this to happen 😅"
- Friendship start date set to `2025-10-01` (Oct 1, 2025 — ~6 months ago)

---

## Things To Do / Ideas for Later
- [ ] Add real background music file (`birthday-music.mp3`)
- [ ] Customise timeline milestone dates and text
- [ ] Add more photos/videos to the galleries
- [ ] Add captions to photos that describe the actual memory
- [ ] Deploy online (GitHub Pages, Netlify, etc.) to share via link
