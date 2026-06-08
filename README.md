Interactive Image Gallery

A lightweight, responsive image gallery with category filters and a keyboard-accessible lightbox.

Features
- Filter images by category: All, Nature, Architecture, Animals
- Click any image to open a fullscreen lightbox with caption
- Keyboard navigation: Esc to close, Arrow keys to move between images
- Responsive grid layout and smooth hover effects
- No build steps or dependencies — plain HTML/CSS/JS

Files
- `image_gallery.html` — main page
- `image_gallery.css` — styles
- `image_gallery.js` — interaction and lightbox logic

Quick Preview (recommended)
1. Open the folder in PowerShell:

```powershell
cd "C:\Users\Admin\Desktop\CodeAlpah_ImageGallery"
```

2a. Quick open in default browser (Windows):

```powershell
Start-Process "image_gallery.html"
```

2b. Or serve locally (works better for some browsers):

```powershell
python -m http.server 8000
# Then open: http://localhost:8000/image_gallery.html
```

Notes
- Images are loaded from https://picsum.photos. An active internet connection is required to fetch them.
- To add images, edit `image_gallery.html` and add more `.gallery-item` elements inside the `.gallery-grid`.

Contributing / License
Feel free to modify; place improvements in a branch and open a PR. Use any permissive license you prefer (e.g., MIT).