# Deploy Publicly With Jekyll and GitHub Pages

This site is Jekyll-ready. The easiest public sharing path is GitHub Pages.

## Option 1: GitHub Pages UI

1. Create a new GitHub repository.
2. Upload these project files to the repository root.
3. Go to `Settings` > `Pages`.
4. Under `Build and deployment`, choose `GitHub Actions`.
5. The included workflow in `.github/workflows/jekyll-pages.yml` will publish the site.

Your public URL will look like:

```text
https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/
```

## Option 2: Git Command Line

```bash
git init
git add .
git commit -m "Publish T-shirt customizer"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git push -u origin main
```

Then enable GitHub Pages with `GitHub Actions` as the source.

## Local Preview

The project can still be previewed without Ruby:

```bash
node server.mjs
```

Then open:

```text
http://localhost:4173
```
