# SITE 1101 — Personal Portfolio Website

Static personal portfolio website built with HTML5, CSS3, and vanilla JavaScript for **SITE 1101: Principles of Information Systems**.

## Features

- **Home (`index.html`)**: Profile introduction, current focus areas, and featured coursework.
- **About & Interactive Quest (`about.html`)**: Playable grid-based interactive resume quest (keyboard, D-pad, and click navigation with XP progress) alongside qualifications and activities.
- **Projects (`projects.html`)**: Showcase of Project 1 (Logic Gates), Project 2 (Hour of Code), Project 3 (Autonomous Robotics), and Project 4 (Personal Portfolio) with category filters.
- **Responsive & Accessible**: Mobile navigation menu, semantic markup, and light/dark theme switcher.

## Project Structure

```text
SITE-1101/
├── index.html
├── about.html
├── projects.html
├── css/
│   ├── base.css
│   ├── components.css
│   └── quest.css
├── js/
│   ├── main.js
│   └── quest.js
├── assets/
│   └── images/
│       ├── profile.svg
│       ├── project-1.svg
│       ├── project-2.svg
│       ├── project-3.svg
│       └── project-4.svg
└── README.md
```

## Running Locally

Open `index.html` directly in a browser, or run a local static server:

```bash
python3 -m http.server 8000
```
