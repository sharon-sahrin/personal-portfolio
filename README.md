# Sharon Sahrin Mim — Personal Portfolio

A multi-page personal portfolio website for **Sharon Sahrin Mim**, a Computer Science & Engineering undergraduate at Leading University and Research Assistant at DeepNet Lab, covering software projects, research interests, and an IEEE-published paper.

Built with **HTML, CSS, and a small amount of JavaScript** (mobile menu, copy buttons, and the contact form buttons).

## Links

- **Live website:** https://sharon-sahrin.github.io/personal-portfolio/
- **Source code:** https://github.com/sharon-sahrin/personal-portfolio

## Pages

| Page | File | What it contains |
|---|---|---|
| Home | `index.html` | Header, navigation, profile image, short introduction, selected software projects, research interests, featured publication, footer |
| About | `about.html` | Personal information, education timeline, experience, skills lists, academic results and milestones table |
| Research & Projects | `projects.html` | IEEE QPAIN 2026 publication and three software projects with images and descriptions |
| Contact | `contact.html` | Contact details and a form with text, email, textarea, checkbox, radio, dropdown, Submit, Reset, and Alert buttons |

## Assignment Requirements Covered

- Multi-page website with navigation linking every page
- Semantic HTML structure (`header`, `nav`, `main`, `section`, `footer`)
- Images, an HTML table, and HTML lists
- Contact form with all required input types and Submit, Reset, and Alert buttons
- External CSS styling for background, fonts, navigation, images, table, and form
- Responsive layout for desktop, tablet, and mobile

## Software Projects Featured

| Project | Description | Repository |
|---|---|---|
| CookBook | Recipe discovery app with meal filters and moderation (Flutter, Dart, Provider, Supabase) | [CookBook-App](https://github.com/sharon-sahrin/CookBook-App) |
| TreatTrace | Healthcare app for appointment booking, live queue tracking, visits, and prescriptions (Flutter, Supabase) | [TreatTrace](https://github.com/MDAlmasAli/TreatTrace) |
| BornoCompiler | Java-based Bangla programming language compiler targeting Python or WebAssembly text (team project at Leading University) | [BornoCompiler](https://github.com/mahdi867858/BornoCompiler) |

Project cover images on the Projects page are illustrative concept graphics, not screenshots of the running apps.

## Featured Publication

**An Explainable Transformer-Based Framework for Multi-Class Lung Cancer Detection from Chest Imaging**
IEEE QPAIN 2026 · IEEE Xplore · DOI: [10.1109/QPAIN69676.2026.11545731](https://doi.org/10.1109/QPAIN69676.2026.11545731)

## Project Structure

```text
personal-portfolio/
├── index.html
├── about.html
├── projects.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   └── images/
└── README.md
```

## Run Locally

No build step is needed.

1. Clone or download the repository.
2. Open `index.html` in a browser, or serve the folder locally:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Contact Form Note

This is a static site with no backend. Submitting the contact form validates the input in the browser and prepares an email draft to `sahrinsharon@gmail.com`; it does not send messages by itself. To receive messages directly, connect a form service.

## Contact

- Email: sahrinsharon@gmail.com
- LinkedIn: https://www.linkedin.com/in/sharonsahrin/
- GitHub: https://github.com/sharon-sahrin
- ResearchGate: https://www.researchgate.net/profile/Sharon-Mim

&copy; 2026 Sharon Sahrin Mim. All rights reserved.
