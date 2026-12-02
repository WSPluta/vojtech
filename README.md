# Wojciech (Wojtek) Pluta — GitHub Pages Portfolio

Zero-build static portfolio site for **`https://wspluta.github.io/`** showcasing:
- `oracle-devrel` (`317` repos, `1,135` followers) & `oracle-ai-developer-hub` (`4,509 ★`, `860` forks)
- Published **NVIDIA NIM inference**, **distributed data parallelism training**, and **Google Vertex AI multicloud** solutions
- All **14 technical blog articles** across *The New Stack* and *Oracle Developers Blog*, with instant topic filtering and search

---

## Publish to GitHub Pages (60 Seconds)

### Option A — Personal Root Site (`https://wspluta.github.io/`) *(Recommended)*
1. Create a public GitHub repository named **`wspluta.github.io`** under `WSPluta`.
2. Push the contents of `E:\LifeOS\portfolio-site` to `main`:
   ```powershell
   cd E:\LifeOS\portfolio-site
   git init -b main
   git add .
   git commit -m "Publish portfolio site"
   git remote add origin https://github.com/WSPluta/wspluta.github.io.git
   git push -u origin main
   ```
3. GitHub automatically publishes it at **`https://wspluta.github.io/`** (check **Settings → Pages** to confirm `Deploy from a branch: main / (root)`).

### Option B — Publish Inside `WSPluta/vojtech` (`https://wspluta.github.io/vojtech/`)
If you prefer keeping `WSPluta/vojtech` as a project site:
1. Put these files into a `docs/` folder (or a `gh-pages` branch) in `WSPluta/vojtech`.
2. In **Settings → Pages**, set **Source** to `Deploy from a branch`, select `main` + `/docs` (or `gh-pages`), and save.
3. Also note: if you rename `WSPluta/vojtech` → `WSPluta/WSPluta` for your Profile README, use **Option A (`wspluta.github.io`)** for this site so both your GitHub Profile README and your custom portfolio site live at clean top-level URLs.
