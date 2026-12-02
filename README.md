# Tarun G — Developer Portfolio

A responsive static portfolio for GitHub Pages. No framework installation or build command is required.

## Run locally

Open `index.html`, or run `python -m http.server 8000` in this folder and visit http://localhost:8000.

## Publish the update

1. Extract the ZIP. Upload the **contents** of the extracted folder to the root of your existing `tarung-15.github.io` repository on GitHub. Keep the `assets/` folder structure.
2. Commit the changed files to `main`.
3. GitHub Pages should redeploy from the configured source (Settings → Pages → main / root). Check the Actions tab for deployment status.
4. Open https://tarung-15.github.io/ and hard refresh if needed.

## Resume and content

- `assets/Tarun-G-Resume.pdf`: latest supplied resume PDF, copied unchanged. The navigation and hero link open it; the About section offers a download.
- `data.js`: profile, skills, training, internship, projects, education, certifications, and contact details. Use `resume` to change the resume path; keep the current filename when replacing the PDF so old links remain valid.
- `index.html`, `styles.css`, `script.js`: page layout, styling and interactive behavior.
- `assets/linkedin img.jpeg`: shared profile image; crop and zoom can be set in `data.js`.

The three resume projects are listed first, followed by the existing Pharmaceutical Management System. Additional public, non-fork, non-archived repositories are fetched from GitHub; the portfolio repository itself is excluded. The curated projects remain available even if GitHub API calls fail or are rate-limited. Project cards link to source code, not unverified live demos. AI-assisted work and foundational skills are identified in the content.

## Update the resume again

Replace `assets/Tarun-G-Resume.pdf` with the new PDF using the same filename, then commit the changes. No HTML or JavaScript edits are needed.

This site is public. Do not put credentials, API tokens or private data in the repository. The resume and contact information are publicly accessible.
