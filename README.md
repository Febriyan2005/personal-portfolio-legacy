# Personal Portfolio Legacy (Starry Sky Theme)

## Overview
An early personal portfolio website prototype featuring a starry night-sky background with twinkling stars and CSS shooting-star animations. This repository preserves the legacy HTML/CSS/JS implementation separately from the later 3D WebGL portfolio (*ASCEND — The Rift Chronicle*).

## Project Objectives
- Practice multi-section static portfolio layout (Home, Work, About, Project).
- Experiment with pure CSS keyframe animations (twinkling `box-shadow` starfield and diagonal shooting stars) and smooth anchor scrolling in vanilla JavaScript.

## Technologies Used
- **HTML5**
- **CSS3** (Flexbox, linear/radial gradients, keyframe animations)
- **Vanilla JavaScript** (scroll-spy active navigation links and smooth scrolling)
- **Google Fonts** (`Poppins` via CDN)

## Project Structure
```text
personal-portfolio-legacy/
├── .gitignore
├── README.md
├── index.html                      # Moved from .vscode/ to repository root for standard static hosting
├── style.css                       # Starry-sky background, hero layout, and section styling
├── script.js                       # Scroll-spy and smooth navigation handler
└── gambar/
    └── avatar-placeholder.svg      # Original SVG placeholder replacing personal photo
```

## Installation / Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/Febriyan2005/personal-portfolio-legacy.git
   cd personal-portfolio-legacy
   ```
2. No build tools or Node.js dependencies are required.

## How to Run
Open `index.html` directly in a web browser, or serve the root directory with any static HTTP server (e.g., VS Code Live Server or `npx serve .`).

## Learning Outcomes
- Building atmospheric CSS backgrounds without external animation libraries.
- Implementing intersection/offset-based navigation highlighting in plain JavaScript.

## Notes and Limitations
- **Legacy Archive:** This is a preserved historical draft, not the current production portfolio.
- **Directory Normalization:** The original local files were stored inside a `.vscode/` directory; they were moved to the repository root in this migration copy so static hosting works cleanly.
- **Privacy Sanitization:** The personal portrait photo (`Riyan.jpg`) was excluded from the public repository and replaced with an original SVG placeholder (`gambar/avatar-placeholder.svg`). No email, phone number, address, or student ID is included.
- **Incomplete Draft Elements:** Placeholder copy (*Lorem ipsum...*) and three uncreated work thumbnail references (`gambar/work1.jpg`, `work2.jpg`, `work3.jpg`, which did not exist in the local folder) remain in `index.html` as part of the original unfinished draft; the *Hire Me* and *View Project* buttons are static styling elements without event handlers.
