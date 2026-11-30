# Salman // Staff Software Engineer Portfolio

> **Engineered Precision**: A high-performance, accessible, and lightweight portfolio engineered with pure HTML5, CSS3, and vanilla JavaScript. Designed for zero-bloat, sub-50ms paint times, and responsive technical presentation across all devices.

---

## ⚡ Architecture & Design Principles

- **Pure Web Stack**: Built strictly according to [Rules.md](Rules.md) with pure HTML5, modern CSS3, and minimal vanilla JavaScript (`js/main.js`). Zero external UI frameworks (no React, Bootstrap, or Tailwind).
- **Design System**: Fully aligned with [DESIGN.md](DESIGN.md) ("Engineered Precision"), employing clinical high-contrast surfaces (`#ffffff`, `#f8fafc`, `#f1f5f9`), hairline layout dividers (`#e2e8f0`, `#cbd5e1`), and high-chroma cyan/teal accents (`#0891b2`).
- **Typography**: Dual-font architecture featuring **Geist** for proportional display hierarchy and **JetBrains Mono** for architectural telemetry and code artifacts.
- **Responsive Geometry**: 12-column desktop grid collapsing into single-column mobile views with zero horizontal overflow and strict $\ge 44\text{px}$ touch targets.

---

## 🚀 Live Deployment

The site is deployed via **GitHub Pages**:
- **Live URL**: [https://salmanabdulwahid9-commits.github.io/portfolio/](https://salmanabdulwahid9-commits.github.io/portfolio/)

---

## 📁 Repository Structure

```text
├── index.html          # Semantic HTML5 architecture & content
├── css/
│   └── style.css       # Design tokens, responsive grid & component styles
├── js/
│   └── main.js         # Mobile drawer, FAQ accordion, filters & form validation
├── DESIGN.md           # Visual design system specifications
├── Rules.md            # Technical constraints & responsive rules
└── .gitignore          # Security exclusions preventing token leakage
```

---

## 🛠 Local Development

To run the site locally:
```bash
# Using Python built-in server
python -m http.server 8000

# Or using Node http-server / npx serve
npx serve .
```
Navigate to `http://localhost:8000` in any modern web browser.
