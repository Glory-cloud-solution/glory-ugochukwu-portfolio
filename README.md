# Glory Ugochukwu | Customer Success and Customer Support portfolio

Portfolio website of Glory Ugochukwu, a Customer Success and Customer Support professional open to remote roles worldwide.

**Live site:** https://glory-cloud-solution.github.io/glory-ugochukwu-portfolio/
**Contact:** glorynugochukwu@gmail.com | [LinkedIn](https://www.linkedin.com/in/glory-ugochukwu/)

## What is on the site
- Services for Customer Success and Customer Support, plus revenue-side support and automation with AI
- Three project walkthroughs (RetailCore Africa, SwiftHaul Logistics, NovaPay), each explained step by step with screenshots from the working files. These are training projects on simulated accounts, documented in Notion
- A first 30 days plan as a new Customer Success Manager
- Real work from previous roles: the problem, what I did and the result
- Experience, tools, credentials, writing and downloadable CVs

## How the repository is organised
| Path | What it is |
| --- | --- |
| `docs/` | The built website. GitHub Pages serves this folder |
| `src/` | Source code: `App.tsx` (words, links, sections) and `portfolio.css` (colours, layout, animation) |
| `public/` | Photos, video, project screenshots and CV PDFs used by the site |
| `index.html` | Page title, description and share-card settings |

## Update the site
1. Change text in `src/App.tsx`, or add files to `public/` (CVs go in `public/cv/`).
2. Run `npm install` once, then `npm run build`. This rewrites the `docs/` folder.
3. Commit and push. GitHub Pages updates in a minute or two.

## Add the intro video
Paste a Loom share link into `INTRO_VIDEO` at the top of `src/App.tsx`, then rebuild.
