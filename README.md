## Run the portfolio locally

This is a static HTML, CSS, and JavaScript portfolio. It has no build step or package dependencies. Start a local web server from the repository root so the browser can load each section:

1. Open PowerShell in this folder.
2. Run `py -m http.server 8000` (or `python -m http.server 8000` if `py` is unavailable).
3. Open [http://localhost:8000](http://localhost:8000) in your browser.
4. Stop the server with `Ctrl+C` when you are finished.

Opening `index.html` directly as a `file://` URL will not load the HTML section files; use the local server instead.

## Portfolio structure

```text
index.html
style.css
script.js
sections/
  home/index.html
  about/index.html
  certificates/index.html
  projects/index.html
  contact/index.html
assets/
  readme/             # Project illustration SVGs
  resume/             # Downloadable résumé
```

`index.html` provides the shared page shell and navigation. `script.js` loads each section, manages the mobile menu and reduced-motion-aware reveal animations, and prepares contact messages in the visitor’s email app. `style.css` contains the shared visual system and responsive layouts. Each section’s markup lives in its own folder under `sections/`.

To personalize the portfolio, update the relevant section HTML, replace the résumé in `assets/resume/`, and use your own LinkedIn profile URL in `sections/contact/index.html`. The certificates section currently shows an honest empty state because no certificate details were provided. The contact form uses `mailto:` and requires an email app; it does not submit to a server.

## Profile and featured work

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/hero-dark.svg">
    <img src="assets/readme/hero-light.svg" alt="Pankaj Kamble, aspiring developer. Curious by nature. Building with data." width="100%">
  </picture>
</p>

<p align="center">
  <a href="https://github.com/pkamble1507">GitHub</a> ·
  <a href="mailto:pkamble1507@gmail.com">Email</a> ·
  <a href="https://github.com/pkamble1507-rgb/pkamble1507-rgb">Portfolio repository</a>
</p>

## A little about me

I’m Pankaj Kamble, an aspiring developer and curious problem solver. I build useful projects with web technologies, programming, and data, and I’m working toward becoming a thoughtful software developer.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/divider-dark.svg">
  <img src="assets/readme/divider-light.svg" alt="" width="100%">
</picture>

## Featured projects

### Personal Portfolio Website

<a href="https://github.com/pkamble1507-rgb/pkamble1507-rgb">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/project-portfolio-dark.svg">
    <img src="assets/readme/project-portfolio-light.svg" alt="Personal Portfolio Website: a responsive browser-window illustration for an HTML and CSS portfolio." width="100%">
  </picture>
</a>

A responsive home for my work, skills, and story, built with semantic HTML and custom CSS. **Tech:** HTML, CSS.

### Air Quality Index Prediction

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/project-aqi-dark.svg">
  <img src="assets/readme/project-aqi-light.svg" alt="Air Quality Index Prediction: a data trace inside concentric air-quality contours." width="100%">
</picture>

A machine-learning project exploring environmental data to estimate air quality and make trends easier to understand. **Tech:** Python, machine learning.

### Traffic Sign Recognition

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/project-traffic-dark.svg">
  <img src="assets/readme/project-traffic-light.svg" alt="Traffic Sign Recognition: a route passing through custom sign markers, representing image classification." width="100%">
</picture>

A convolutional neural network experiment that classifies traffic signs from image data. **Tech:** Python, CNN.

Project repository links for Air Quality Index Prediction and Traffic Sign Recognition are not listed in the portfolio yet.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/divider-dark.svg">
  <img src="assets/readme/divider-light.svg" alt="" width="100%">
</picture>

## Tech stack

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/stack-dark.svg">
  <img src="assets/readme/stack-light.svg" alt="Skills grouped by practice: HTML and CSS for the web, Python and Java for programming, and SQL for databases." width="100%">
</picture>

- **Web:** HTML, CSS
- **Programming:** Python, Java
- **Database:** SQL

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/divider-dark.svg">
  <img src="assets/readme/divider-light.svg" alt="" width="100%">
</picture>

## Experience highlights

My experience so far is project-led: building a responsive portfolio, exploring air-quality prediction, and experimenting with traffic-sign image classification. The source portfolio does not list employers or formal roles.

**Education:** The portfolio lists a Bachelor’s Degree in Computer Science, expected 2022–2026. The college and city fields are still placeholders and need confirmation.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/divider-dark.svg">
  <img src="assets/readme/divider-light.svg" alt="" width="100%">
</picture>

## Contact

For project conversations, reach me at [pkamble1507@gmail.com](mailto:pkamble1507@gmail.com) or find me on [GitHub](https://github.com/pkamble1507).

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/footer-dark.svg">
    <img src="assets/readme/footer-light.svg" alt="Pankaj Kamble. Keep exploring." width="100%">
  </picture>
</p>