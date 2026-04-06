# Birthday Surprise for Dhanesa 🎂

A beautiful, emotional birthday webpage created with pure HTML, CSS, and JavaScript.

## Features

- Calm pastel gradient background with floating sparkles
- Smooth animations and transitions
- Birthday cake with animated candles
- Confetti effects
- Typewriter message effect
- Glassmorphism design cards
- Memory gallery section (customizable with photos)
- Hidden moon surprise
- Interactive hug button with explosion effect
- Fully responsive design

## How to Use

1. Open `index.html` in any web browser
2. Click through the experience to reveal each section
3. Customize the memory gallery by replacing placeholder images

## Customization

### Adding Photos to Memory Gallery

Replace the `.memory-placeholder` divs in `index.html` with actual images:

```html
<div class="memory-gallery">
    <img src="photo1.jpg" alt="Memory 1">
    <img src="photo2.jpg" alt="Memory 2">
    <img src="photo3.jpg" alt="Memory 3">
    <img src="photo4.jpg" alt="Memory 4">
</div>
```

Then add this CSS to `styles.css`:

```css
.memory-gallery img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 20px;
    transition: all 0.3s ease;
    cursor: pointer;
}

.memory-gallery img:hover {
    transform: scale(1.05);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.2);
}
```

### Adding Background Music (Optional)

1. Add an MP3 file named `birthday-music.mp3` to the same folder
2. Uncomment the music code in `script.js` (lines 145-147)

### Changing Colors

Edit the gradient colors in `styles.css`:

```css
body {
    background: linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%);
}
```

## Browser Compatibility

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Made with ❤️

A heartfelt digital gift for a special friend.
