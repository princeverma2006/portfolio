# Portfolio files

Open `index.html` in a browser to view the portfolio. The page remains a single scrolling page, so its original navigation and layout are unchanged.

## Where things go

- `css/styles.css` — all visual styles.
- `js/main.js` — interactions and animations.
- `js/data.js` — skills and experience content.
- `js/projects.js` — editable project objects used to build the project cards.
- `assets/images/` — hero backgrounds and profile photo.
- `assets/projects/` — project card images.
- `js/certificates.js` — editable certificate objects used to build the certificate cards.
- `assets/certificates/` — certificate images.
- `backup/portfolio-before-reorganization.html` — the original, unchanged single-file version.

The certificate entries currently in `js/certificates.js` are clearly labeled demo data. Replace them with your real certificates before publishing.

To replace the profile photo, copy your image into `assets/images/` and change the `--av` image path near the top of `css/styles.css` to its filename, for example `url("../assets/images/my-photo.jpg")`.

## Adding a project

1. Copy the project's thumbnail into `assets/projects/`.
2. Add an object to the `PROJECTS` array in `js/projects.js`:

   ```js
   {
       title: "Project name",
       description: "What the project does",
       category: "Web App",
       technologies: ["HTML", "CSS", "JavaScript"],
       image: "assets/projects/project-image.jpg",
       link: "https://example.com"
   }
   ```

3. Save the file and refresh `index.html`. The card and carousel dot are generated automatically.

## Adding a certificate

1. Copy the certificate image into `assets/certificates/`.
2. Add an object to the `CERTIFICATES` array in `js/certificates.js`:

   ```js
   {
       title: "Certificate name",
       issuer: "Organization",
       date: "2026",
       image: "assets/certificates/certificate-image.jpg",
       link: "assets/certificates/certificate-image.jpg"
   }
   ```

3. Save the file and refresh `index.html`. The certificate card and carousel dot are generated automatically.