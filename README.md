# Tarun G — Developer Portfolio

A responsive, static portfolio inspired by the supplied reference: near-black background, purple/magenta flowing hero artwork, sticky navigation, alternating experience timeline, project cards, and a contact section.

## Run locally

Open `index.html` in a browser. For a local server, run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Update your content

Most portfolio content lives in `data.js`:
- `name`, `headline`, `about`, `aboutMore`
- `skills`
- `experience`
- `projects` (curated / featured projects)
- `education`, `achievements`
- `email`, `phone`, `location`, `socials`
- `githubUsername`

The projects section also fetches up to 300 public, non-fork, non-archived repositories from the configured GitHub username and appends them automatically. It refreshes when a visitor opens the portfolio. Repositories already listed in `projects` are not duplicated. The search field filters both curated and automatically loaded repositories.

**Important:** Public GitHub repositories can be loaded automatically. Private repositories cannot be shown on a public static portfolio. Add a project manually to `data.js` if you want a custom description, technology list, demo link, or a featured position.

## Add a featured project

Add an object to the `projects` array in `data.js`:

```js
{
  number: "05",
  name: "Project name",
  category: "FULL-STACK WEB",
  description: "What the project does and what you built.",
  tech: ["React", "Node.js", "MongoDB"],
  github: "https://github.com/YOUR_USERNAME/REPOSITORY",
  demo: "https://your-live-demo.example",
  symbol: "✳"
}
```

`demo` is optional. Use a real public URL. Do not add private credentials or API keys to this static site.

## Deploy with Vercel

1. Create a GitHub repository named `tarun-portfolio`.
2. Upload the contents of this folder to the repository root (including `index.html`, `styles.css`, `script.js`, `data.js`, and `assets/`).
3. Sign in to Vercel using GitHub and choose **Add New → Project**.
4. Import `tarun-portfolio`. No build command is needed; this is a static site. Leave the output directory as the project root.
5. Click **Deploy**. Vercel will provide a public URL and automatically redeploy after future pushes to the connected GitHub repository.

You can also use GitHub Pages: repository **Settings → Pages → Deploy from a branch → main → /(root)**.


## GitHub repository integration

Configured for **https://github.com/tarung-15**. Two featured repositories and their live demos were checked against the public GitHub pages:

- [WanderLust-An-airbnb-clone](https://github.com/tarung-15/WanderLust-An-airbnb-clone) — [Live app](https://tarung-15-project.onrender.com/listings)
- [Pharmaceutical-Management-System](https://github.com/tarung-15/Pharmaceutical-Management-System) — [Live app](https://tarung-15-pharmaproject.onrender.com)

The portfolio fetches public, non-fork, non-archived repositories from the GitHub API on page load. GitHub API rate limits may occasionally prevent this list from loading; featured projects remain visible.

Edit the `projects` array in `data.js` to add or modify featured cards. Each entry supports `name`, `category`, `description`, `tech`, `github`, `demo`, `accent`, and `symbol`. Never put private credentials or API tokens in this static website.


## Latest requested changes

- Removed the Download Resume button from the hero section. The About section's resume button is unchanged.
- Added an **Add photo** control inside the circular profile area. It previews and remembers the selected image in that browser using local storage; Remove photo restores the initials.
- To make your photo appear to every visitor after deployment, put your chosen image in `assets/` (for example `assets/tarun-profile.jpg`) and set `profilePhoto: "assets/tarun-profile.jpg"` in `data.js`. The in-browser picker alone is local to the browser where it was selected.
- Project cards now show only the GitHub link. Live Demo links and repository stars/forks/updated metadata are not displayed.


## Add or adjust your profile photo (shared on the live website)

The photo is now configured from `data.js`, not browser local storage. This means the same image is shown to every visitor after deployment.

1. Choose a portrait photo (JPG, PNG or WebP).
2. Copy it into `assets/` and name it `tarun-profile.jpg` (or change the path in `data.js`).
3. Open `data.js` and edit these settings:
   - `profilePhoto`: image path, for example `assets/tarun-profile.jpg`
   - `profilePhotoPosition`: crop focal point. `50% 35%` is a good starting point; lower the second number to move the crop upward, increase it to move downward.
   - `profilePhotoZoom`: `1` is normal; try `1.08` for a closer crop.
4. Save and refresh locally. When it looks right, commit/push the `assets` image and `data.js` to GitHub. Vercel will redeploy automatically if connected.

The round frame uses `object-fit: cover`, so it fills the circle without stretching the photo. The image is cropped rather than distorted. The hero/about layout, project cards, skills, experience timeline, navigation and contact form include mobile breakpoints.

Note: because this is a static website, an upload made through a visitor-facing file picker cannot publish the file to the server. Add the image to the repository's `assets` folder to make it public.
