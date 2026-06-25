# GenoGlyph — GitHub Pages Website

A companion website for the GenoGlyph paper:  
**"Decoding the Language of Histopathology: Pan-Cancer Genomic Inference and Prognostic Stratification from H&E Whole-Slide Images"**

Live site: **https://YOUR_USERNAME.github.io/genoglyph-web**

---

## Pages

| File | URL | Content |
|------|-----|---------|
| `index.html` | `/` | Home — overview, stats, top results, cohort summary |
| `framework.html` | `/framework.html` | Architecture — 6-stage pipeline, feature dimensions, training details |
| `results.html` | `/results.html` | Mutation prediction AUC — filterable explorer, benchmark comparison, LOCO results |
| `survival.html` | `/survival.html` | Survival analysis — HR tables by cohort, landmark significance, key findings |
| `pathways.html` | `/pathways.html` | Pathway concordance — ssGSEA results, VUS annotation framework |

## Files

```
genoglyph-web/
├── index.html          # Home page
├── framework.html      # Architecture page
├── results.html        # Results explorer
├── survival.html       # Survival analysis
├── pathways.html       # Pathway concordance & VUS
├── styles.css          # OSU Scarlet & Gray theme
├── site.js             # Shared header/footer + utilities
├── site-data.js        # All data (stats, results, pathways, cohorts)
├── _config.yml         # Jekyll / GitHub Pages config
└── README.md
```

## Tech Stack

- **Hosting**: GitHub Pages (static, no build step)
- **Styling**: Custom CSS with OSU Scarlet (`#BB0000`) & Gray theme — no framework
- **JavaScript**: Vanilla JS only — no React, Vue, or bundler
- **Fonts**: Google Fonts — Merriweather (display) + Inter (body) + JetBrains Mono (code)
- **Data**: All in `site-data.js` — update this file to change any numbers or results

## Deployment

### Option 1: Push to GitHub Pages

```bash
# 1. Create a new GitHub repository named genoglyph-web
# 2. Push this folder:
git init
git add .
git commit -m "Initial GenoGlyph site"
git remote add origin https://github.com/YOUR_USERNAME/genoglyph-web.git
git push -u origin main

# 3. In GitHub → Settings → Pages → Source: Deploy from branch → main → / (root)
# 4. Site will be live at https://YOUR_USERNAME.github.io/genoglyph-web
```

### Option 2: Custom domain

```yaml
# In _config.yml, set:
baseurl: ""
url: "https://your-custom-domain.com"

# Add CNAME file:
echo "your-custom-domain.com" > CNAME
```

## Customization

### Update paper link
In `site.js`, replace `https://github.com/YOUR_REPO` with your actual paper/GitHub URL.

### Add your own figures
Drop PNG files in the repo and reference them in the HTML:
```html
<img src="brca_heatmap_cindex.png" alt="BRCA C-index heatmap" style="width:100%;border-radius:6px" />
```

### Update baseurl
If your repo is named differently, edit `baseurl` in `_config.yml` to match.

---

## Design

OSU Scarlet & Gray theme:
- **Scarlet**: `#BB0000` — headers, accents, significance markers
- **Dark Gray**: `#3D3D3D` — header background, footers  
- **Light Gray**: `#F2F2F2` — alternating section backgrounds
- **Type**: Merriweather (headings) + Inter (body)

Built in the style of [ImmunoBench](https://yanfang-research.github.io/ImmunoBench-Web/index.html):
pure static HTML + vanilla JS, community submissions via GitHub PRs.
