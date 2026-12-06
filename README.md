# Brads Windows

Static marketing and quote site for Brads Windows, a UK supply-only business selling made-to-measure uPVC windows, uPVC doors, and aluminium windows and doors.

The site is plain HTML, CSS and JavaScript, with no build step. It is meant to be served from the repository root on GitHub Pages:

https://byrnesphone-droid.github.io/brads-windows/

Internal links and assets are relative, so they keep working under the `/brads-windows/` path. Placeholders still to fill, image credits, and how to update the quote form are in [NOTES.md](NOTES.md).

To preview locally, from this folder:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`. For a closer match to GitHub Pages, serve a parent directory that contains this folder as `brads-windows`.
