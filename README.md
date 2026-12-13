# ESP32 MQTT Lab

Virtual ESP32 MQTT Telemetry and Remote Control Using Wokwi and HiveMQ.

ECE551 Multimedia Systems and Applications, Project 2 (individual).
Author: Halim Bin Rozman (2024878972), Universiti Teknologi MARA (UiTM).

## Pages
| File | Page |
|---|---|
| `index.html` | Home |
| `overview.html` | Project overview |
| `architecture.html` | System architecture |
| `dashboard.html` | Interactive dashboard demo (simulated telemetry, two charts, virtual LED) |
| `tools.html` | Explore Wokwi and HiveMQ, with a tutorial video and a 2x3 link table |
| `gallery.html` | Project 1 poster, animation and YouTube video |
| `about.html` | About the website, student details and use of generative AI |
| `contact.html` | Contact Us (email, phone, Gmail, WhatsApp, copy email) |

## Folder structure
```
index.html ... contact.html   the eight pages above
css/style.css                 styles for all pages (dark and light themes)
js/main.js                    dropdown menu and light/dark toggle
js/dashboard.js               dashboard demo and charts
js/contact.js                 copy-email button
assets/images/                logo.png, poster.svg, animation.gif, selfpic.jpeg
```

## Images to add
Put these files in `assets/images/` (the names must match):
- `logo.png`: website logo
- `poster.svg`: Project 1a e-poster
- `animation.gif`: Project 1b animation
- `selfpic.jpeg`: profile photo for the About page

## Run locally
The embedded YouTube videos need a web address, not a double-click on the file:
```
python -m http.server 8000
```
Then open http://localhost:8000/ (press Ctrl+C to stop).

## Deployment (Project 2 requirements)
- Host the whole folder on a VPS with a web server (Apache, NGINX or Caddy).
- Use a .my domain pointing to the VPS, with HTTPS enabled.
- Submit all HTML files and the documentation report as one ZIP in UFUTURE.
