# Mayur Lindait — 2026 Portfolio Website

A responsive, no-framework portfolio website designed for a Senior Graphic Designer.

## Files

- `index.html` — main website
- `styles.css` — visual design and responsive layout
- `script.js` — interactions, filters and project modal
- `content/projects.js` — **the main file you edit to add/update projects**
- `assets/projects/` — put your project images here
- `assets/favicon.svg` — favicon

## How to add a project

1. Put the project's cover image in `assets/projects/`.
2. Open `content/projects.js`.
3. Copy any existing project object.
4. Change:
   - `id`
   - `title`
   - `category`
   - `subtitle`
   - `year`
   - `cover`
   - `tags`
   - `client`
   - `industry`
   - `role`
   - `scope`
   - `brief`
   - `objective`
   - `strategy`
   - `impact`
   - `roleDetail`
5. For a project gallery, add image paths inside the `gallery` array.
6. Save and refresh the website.

### Example

```js
cover: "assets/projects/my-new-project-cover.jpg",
gallery: [
  "assets/projects/my-new-project-01.jpg",
  "assets/projects/my-new-project-02.jpg"
]
```

## Recommended image sizes

- Project cover: 1600 × 1200 px or larger
- Gallery images: 1600–2400 px wide
- JPG/WebP for photos and finished artwork
- PNG/WebP for transparent graphics
- Keep individual images reasonably compressed for fast loading

## Deploy for free

This is a static website, so you can publish it using GitHub Pages, Netlify, Vercel or another static host.

No database is required.

## Important before publishing

The included project copy is intentionally written as a structure/template. Replace all placeholder client names, descriptions, metrics and artwork with your real work.

Do not publish invented performance results.

## Suggested future structure

01 Integrated Campaign
02 Performance Creative
03 Brand Identity
04 Product Advertising
05 Real Estate Campaign
06 Motion & CGI
07 Social Campaign System
08 AI-Assisted Creative
09 Packaging & FMCG
10 Creative Lab

You can add more projects whenever needed by editing `content/projects.js`.


## Version 2 — recruiter-ready structure

The website now includes dedicated case-study URLs:

`case-study.html?project=integrated-campaign`

The homepage project cards automatically open the correct case study.

### Add a new project

In `content/projects.js`, add:

```js
{
  id: 11,
  slug: "my-new-project",
  title: "My New Project",
  category: "Campaigns",
  subtitle: "Short one-line description.",
  year: "2026",
  cover: "assets/projects/my-new-project-cover.jpg",
  tags: ["Campaign", "Brand", "Motion"],
  client: "Real client",
  industry: "Industry",
  role: "Your real role",
  scope: "Concept · Design · Motion",
  brief: "Real brief.",
  objective: "Real objective.",
  strategy: "Real creative strategy.",
  impact: "Verified outcome or honest description.",
  roleDetail: "Your actual contribution.",
  sections: [
    {title:"Creative Direction", text:"Real story.", image:"assets/projects/my-new-project-01.jpg"},
    {title:"Final Campaign", text:"Real story.", image:"assets/projects/my-new-project-02.jpg"}
  ],
  gallery: []
}
```

### Resume

Put your final PDF at:

`assets/Mayur_Lindait_Resume.pdf`

The homepage already has a Resume button pointing there.

### Domain / hosting

The website is static and can be deployed on Netlify, GitHub Pages or Vercel. No database is required.

### Publishing workflow

1. Add images.
2. Edit `content/projects.js`.
3. Test locally by opening `index.html`.
4. Upload/push the changed files to your host.
5. The new project becomes live.

### Important

The case-study copy and placeholder visuals are structural templates. Replace them with your real work, real clients and verified results before publishing.
