# Nathan Toh portfolio

Static portfolio site: plain HTML, CSS and JavaScript, no build step.

```
index.html            page content
css/style.css         all styles
js/main.js            certificate viewer (click a thumbnail to enlarge)
assets/certs/         certificate images
favicon.svg           browser tab icon
.nojekyll             tells GitHub Pages to serve files as-is
```

## Deploy on GitHub Pages

1. Create a new **public** repository on GitHub.
   - Name it `<your-username>.github.io` to get the site at `https://<your-username>.github.io`.
   - Any other name works too; the site is then at `https://<your-username>.github.io/<repo-name>/`.
2. Upload everything in this folder to the root of the repository, including `.nojekyll`.
   - Browser: on the repo page, **Add file > Upload files**, drag the folder contents in, then **Commit changes**.
   - Command line:
     ```
     git init
     git add .
     git commit -m "Portfolio site"
     git branch -M main
     git remote add origin https://github.com/<your-username>/<repo-name>.git
     git push -u origin main
     ```
3. In the repository, go to **Settings > Pages**.
4. Under **Build and deployment > Source**, choose **Deploy from a branch**.
5. Pick branch **main** and folder **/(root)**, then **Save**.
6. Wait a minute or two, refresh the Pages settings, and open the URL shown at the top.

## Updating

Edit the files, then commit and push (or upload again). GitHub Pages republishes automatically.

## Preview locally

Open `index.html` in a browser, or run `python -m http.server` in this folder and visit `http://localhost:8000`.
