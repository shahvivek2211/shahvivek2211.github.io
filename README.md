# Vivek Shah — Product Management Portfolio

A responsive, dependency-free personal portfolio for GitHub Pages.

## Local preview
Open `index.html` in a browser, or run `python -m http.server 8000` from the repository root.

## Updating content
- Edit `index.html` for career history, profile copy, credentials, tools and contact information.
- Add case studies, AI experiments and articles to `content.js`; each entry includes a category, title, summary and link to its detail page. Include published pages in `sitemap.xml`.
- Update the visual design in `styles.css`.
- Replace `assets/vivek-shah-resume.pdf` with a public-safe version of your updated resume.
- Keep case studies honest and anonymize confidential client or employer information.

## Deployment
The repository root contains the website. Changes to the configured GitHub Pages publishing branch and path are deployed automatically by GitHub Pages. The Sticker Generator is a separate linked project and is not changed here.

The contact form prepares an email draft in the visitor's email application; there is no server-side form service or stored submission.
