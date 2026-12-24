# uyog.github.io

Personal portfolio of Sean Mark Uyoga Onyango, showcasing engineering, software development, innovation, academic background and independent projects through an interactive 3D web experience.

## MicroGuard 12 showcase

The MicroGuard-12 project card now links directly to the interactive PCB presentation at
`projects/microguard-12/index.html`. The original technical report and CAD-derived
board preview are bundled in the same directory. The showcase includes a Portfolio
return link and works offline as well as on GitHub Pages.

### Update the existing GitHub Pages site

1. Back up any local changes. Extract this ZIP and copy only the changed files
   (`script.js`, `styles.css`, `README.md`, `README.txt`, and the
   `projects/microguard-12/` folder) into your existing local Git repository (the one
   containing `.git`, connected to `https://github.com/Uyog/uyog.github.io.git`).
   Keep the existing `.git` folder. This delivery intentionally omits .git.
2. Open `index.html` locally and check Projects → MicroGuard-12 → Explore 3D showcase.
3. In PowerShell, from the existing repository root, run:

   ```powershell
   git status
   git add script.js styles.css projects/microguard-12 README.md README.txt
   git diff --cached --stat
   git commit -m "Add MicroGuard 12 interactive project showcase"
   git push origin main
   ```

4. When GitHub Pages finishes its deployment, visit the portfolio and test the
   project at https://uyog.github.io/projects/microguard-12/index.html.
   This URL assumes GitHub Pages is configured to serve the main branch root.

The engineering status is CAD design complete; physical prototype validation remains pending.
