# Aashish's Portfolio

A fast, modern portfolio you can host on **GitHub Pages**.

## Deploy (GitHub Pages)
1. Create a public repo (e.g. `aashish-portfolio`).
2. Upload everything in this folder.
3. In **Settings → Pages**, choose **Deploy from branch** → `main` → `/ (root)`.
4. Your site will be live shortly.

## Add/Update Projects
Edit [`projects.json`](./projects.json). Example:
```json
{
  "name": "My Project",
  "description": "One-liner about the project.",
  "tags": ["Flask", "GCP"],
  "link": "https://example.com",
  "repo": "https://github.com/username/repo"
}
```
No HTML changes needed — the grid auto-renders from JSON.

## Customize
- Change colors/radius in `:root` inside [`style.css`](./style.css).
- Replace `assets/avatar.svg` with your photo or logo.
- Update contact links in footer and Contact section.
