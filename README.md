# Praxis Dr. med. Felix Renz - Website

Modern, responsive static website for Dr. Felix Renz's medical practice.

## Structure

```
dr-renz-website/
├── index.html          # Main homepage
├── impressum.html      # Legal notice
├── datenschutz.html    # Privacy policy
├── css/
│   └── styles.css      # Main stylesheet
├── js/
│   └── main.js         # JavaScript for interactions
├── fonts/              # Local Inter font files
│   ├── inter-font.css
│   ├── Inter-Light.ttf
│   ├── Inter-Regular.ttf
│   ├── Inter-Medium.ttf
│   ├── Inter-SemiBold.ttf
│   └── Inter-Bold.ttf
└── images/            # Images directory
    └── header-bg.jpg  # (TO BE ADDED: Header background image)
```

## Required Images

Please add the following images:
1. **header-bg.jpg** - Header background image from the original dr-renz.net website
2. Team member photos (optional) - Can replace the placeholder SVG icons

## Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Local font hosting (no external dependencies)
- ✅ Smooth scrolling navigation
- ✅ Mobile hamburger menu
- ✅ Team section with placeholder images
- ✅ Consistent footer across all pages
- ✅ SEO optimized
- ✅ Accessibility features

## Deployment

This is a static website that can be deployed to any web server. Simply upload all files and directories to your web hosting service.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment (GitHub Actions)

Jeder Push auf `main` deployt automatisch per SFTP nach `public_html`
(Workflow: `.github/workflows/deploy.yml`, manuell auch über „Run workflow“).
Benötigte Repo-Secrets: `SFTP_HOST`, `SFTP_USER`, `SFTP_PASSWORD`.
Lokale Deploy-Skripte mit Zugangsdaten sind per `.gitignore` ausgeschlossen.

## Urlaubshinweis pflegen

Der Hinweis steht in `index.html` im Abschnitt `<section class="vacation-notice" data-hide-after="JJJJ-MM-TT">`.
Für einen neuen Urlaub Text, Vertretungen und `data-hide-after` (letzter Urlaubstag) anpassen.
`js/main.js` blendet den Hinweis ab dem Folgetag um 00:00 Uhr automatisch aus; am JavaScript muss nichts geändert werden.
