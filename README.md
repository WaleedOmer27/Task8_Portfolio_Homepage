# Personal Portfolio Website

A responsive and visually appealing personal portfolio website that showcases your skills, projects, and contact information. It includes modern animations, a mobile-friendly layout, and a dark mode toggle.

## 🌐 Features

- Fully responsive design (desktop, tablet, mobile)
- Dark mode toggle with persistent theme using `localStorage`
- Smooth animations using [AOS (Animate on Scroll)](https://michalsnik.github.io/aos/)
- Interactive skill badges with hover effects
- Animated project cards with external links
- Functional contact form (no backend)
- Downloadable CV button
- Hamburger-style collapsible menu for mobile devices
- "Back to Top" button for easy navigation

## 🛠️ Tech Stack

- **HTML5** & **CSS3**
- **JavaScript (ES6+)**
- **AOS.js** for scroll animations

## 📁 Folder Structure

```
project-root/
│
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── profile.jpg
│   ├── project1.png
│   └── resume.pdf
└── README.md
```

## 🎨 Dark Mode

Dark mode is toggled via a button in the top-right corner of the page. It updates the entire page theme using a `.dark-mode` class added to the `<body>` tag, and remembers your choice using `localStorage`.

## 📸 Sections

- **Home**: Introduction with your name and image.
- **Skills**: Displays your technology stack as interactive badges.
- **Projects**: Cards with project previews and links.
- **Contact**: Simple form to send a message (frontend only).

## 📲 Responsive Design

The layout adapts across screen sizes with the help of media queries and flexbox. On smaller devices, a hamburger icon appears to toggle the navigation links.

## ⚡ How to Use

1. Clone or download this repo.
2. Replace placeholder content (name, images, links, CV).
3. Open `index.html` in any browser.

## 🔧 Customization Tips

- Update skill badges in the Skills section.
- Replace project thumbnails and links in the Projects section.
- Modify contact form behavior if adding a backend (currently just a demo).
- Update `resume.pdf` in the assets folder for download functionality.

## 📦 Dependencies

- AOS.js CDN (included via `<script>` and `<link>` in `index.html`)

## 🌓 Dark Mode Sample

Light Mode | Dark Mode
---------- | ----------
![light mode](assets/lightmode-preview.png) | ![dark mode](assets/darkmode-preview.png)

## 👤 Author

Made with 💻 by [Waleed Bin Omer]