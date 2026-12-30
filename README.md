# Hedayetul Islam — Jekyll Academic Portfolio

A responsive, light/dark academic research portfolio built for **Jekyll + GitHub Pages**.

## What this package contains

- Jekyll layouts and shared header/footer
- Home, About, Research, Publications, Projects, News, and 404 pages
- Editable YAML collections in `_data/`
- Responsive CSS, light/dark switch, mobile menu, project-category filter
- SEO basics and GitHub Actions Pages deployment workflow

## Important: keep your existing images and documents

This ZIP contains **new source code**, not copies of your existing image or PDF assets. Your GitHub repository already contains `images/` and `Documents/`; **keep both directories** when applying this redesign. Your existing `images/hedayet.jpg`, `images/logo.png`, and `Documents/cv.pdf` are used by the new site. If you build this ZIP in a separate empty directory without those original assets, images and CV links will be missing.

## Deploy to the existing GitHub repository

The original website is preserved in `v1/`, with its unmodified source recorded by the local Git tag `v1.0.0`. The redesign footer links to **Old website (v1)**. See [VERSIONS.md](VERSIONS.md) for the source commit and publishing commands.

1. Sign in to GitHub through your Git client and push the backup tag, then `master`, as described in `VERSIONS.md`.
2. In GitHub repo **Settings → Pages → Build and deployment**, choose **GitHub Actions** as source.
3. Wait for the **Deploy Jekyll website** workflow to succeed.
4. Visit https://hedayet13.github.io for the redesign and https://hedayet13.github.io/v1/ for the original website.

Keep the root and archived `images/` and `Documents/` directories when updating either version.

## Run locally

Install Ruby, Bundler, and dependencies and run:

```bash
bundle install
bundle exec jekyll serve --livereload
```

Visit http://127.0.0.1:4000.

## How to edit your site

| Content | File |
|---|---|
| Name, email, links, CV and image paths | `_config.yml` |
| Homepage | `index.html` |
| Research interests | `_data/research.yml` |
| Publications | `_data/publications.yml` |
| Projects | `_data/projects.yml` |
| News | `_data/news.yml` |
| About/education/awards | `about.md` |
| Colors, typography, spacing | `assets/css/style.css` |

### Publication accuracy

The publication list was checked against Google Scholar and publisher DOI records on December 29, 2026. Published papers and preprints have explicit status labels and DOI links. Additional ASME conference-program entries are stored separately in `_data/conference_work.yml`; NAMRC manuscripts supplied by the author on December 30 are stored in `_data/submissions.yml` with status **Submitted**. See [PUBLICATION_SOURCES.md](PUBLICATION_SOURCES.md) for verification notes. Update these records when final publication details become available.

### CV

The site links to `/Documents/cv.pdf`, already present in the repository. Replace that file with your latest public-facing CV.

### Deployment notes

- Workflow defaults to your repository's `master` branch. If you change the default branch, change `branches: [master]` in `.github/workflows/pages.yml`.
- The site uses no external Jekyll plugins, so it works on GitHub Pages' standard Jekyll build.
- Keep `baseurl: ""` for `hedayet13.github.io`.
- Theme choice is stored locally in the viewer's browser.
