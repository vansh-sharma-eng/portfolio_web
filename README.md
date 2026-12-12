# Vansh Sharma — Portfolio

Personal portfolio built with **React** and **Vite**.

## Features

- **Hero & Intro**: Overview, status indicator, portrait card, and quick links (GitHub, LinkedIn, Email, Resume).
- **Skills**: Organized into Frontend, Backend (Java, Spring Boot, REST APIs, MVC Architecture), Database (MySQL, PostgreSQL, MongoDB), and Tools (Git, GitHub, VS Code, IntelliJ IDEA, Postman, Docker).
- **Projects**: Numbered project cards including **Job Tracker** (with Live Demo & GitHub links), **Employee Management System**, and **API Gatekeeper**.
- **Education & Achievements**: B.Tech in AI & Robotics (CGPA 7.47) and 300+ DSA problems solved on LeetCode.
- **Certificates**: Horizontal scrollable showcase with live PDF previews, arrow navigation, and hover zoom.
- **Contact**: Formspree-powered contact form with light/dark theme toggle.

## Project Structure

```text
├── public/
│   ├── certificates/      # Certificate PDFs
│   ├── home-img.jpg       # Portrait image
│   └── Resume.pdf         # Downloadable resume
├── src/
│   ├── components/        # Header, Hero, Skills, Projects, Education, Certificates, Contact, Footer
│   ├── data/vansh.js      # Portfolio content & links
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Run Locally

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```
