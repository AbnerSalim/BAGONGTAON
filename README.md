# For KC, With Love ♡

A responsive, romantic New Year surprise website made with HTML, CSS, and vanilla JavaScript.

## Preview locally
1. Extract the ZIP.
2. Open `index.html` in a modern browser, or use VS Code's Live Server extension.
3. Press **Play lofi music** after adding your audio file.
4. Click **Open your surprise** to start the experience.

## Add your personal photos
Put your photos in `assets/images/` and name them exactly:
- `photo1.jpg`
- `photo2.jpg`
- `photo3.jpg`
- `photo4.jpg`
- `photo5.jpg`

You can use `.png` or `.webp` too, but if you do, update the matching filenames in `js/slideshow.js` and the initial image paths in `index.html`.

The slideshow changes every five seconds. Captions can be edited in `js/slideshow.js`.

## Add lofi background music
Add a royalty-free or personally licensed audio file named `lofi.mp3` inside `assets/music/`.
The browser will only play it after the visitor presses the music button. This is normal browser autoplay behavior.

## Narration
The complete Taglish letter is visible on the letter screen before narration starts. Its Play, Pause, Resume, and Restart controls use the browser's built-in Speech Synthesis (text-to-speech), with sentence-by-sentence highlighting. The voice and language availability depend on the visitor's browser and device. It is not a cloud AI voice service, and it does not require an API key. The narration text is in `js/narration.js`; edit it there if you change the letter.

## Countdown
The countdown targets **January 1, 2027 at midnight, Philippine time (UTC+8)**. After that moment it displays zeros and the new-chapter message.

## Publish with GitHub Pages
1. Create a new GitHub repository, for example `kc-new-year-surprise`.
2. Upload the contents of this folder (not the ZIP itself).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site and open the provided URL.

## Privacy
Use only photos you have permission to share. If the repository is public, the website's photos and audio files may be publicly accessible.

Happy New Year 2027 ❤️
