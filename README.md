# Muhammed Heydarov — SITE 1101

I built this portfolio for Project 4 in Principles of Information Systems. It runs as a static site on [GitHub Pages](https://mhprimeestate.github.io/).

- [Home](index.html) introduces me and links directly to each team project.
- [About](about.html) covers my IT studies, M&H Estate and car resale. In **Take over my day**, visitors solve three sample problems, see the reasoning after each choice and can replay for a perfect score.
- [Projects](projects.html) explains my part in Logic Gates, Hour of Code and Robotics. The inline SVGs illustrate the gate, a sample certificate and an example route.

## Run locally

Open `index.html` in a browser, or run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root and visit [localhost](http://127.0.0.1:8000/). No build or dependencies are required.

## Files

- `assets/images/profile.jpg` is the portrait on Home and About.
- `css/base.css` defines typography, layout and theme colors.
- `css/components.css` styles navigation, page sections, the quiz and mobile layouts.
- `js/main.js` manages the footer year and theme preference in local storage.
- `js/challenge.js` contains the About questions, scoring and replay logic.
