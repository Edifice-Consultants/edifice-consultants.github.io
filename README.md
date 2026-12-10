<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/d18abedc-6f48-44c7-8c20-5e1ed991e173

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Publish with GitHub Pages

The website can be published automatically from the `main` branch with the
workflow in `.github/workflows/pages.yml`. For the company-branded URL
`https://edifice-consultants.github.io`, the repository must be named
`edifice-consultants.github.io` inside the `edifice-consultants` GitHub
organization. In the repository settings, enable GitHub Pages and select
**GitHub Actions** as the build and deployment source.

After each push to `main`, GitHub Actions builds and publishes the site. Keep
the repository public so the website is publicly accessible on GitHub's free
Pages plan. Only organization members with write access can change the source
code; visitors can view the published site.

The large Buruz Bay brochure is tracked with Git LFS. Keep Git LFS enabled when
cloning or checking out this repository so it is included in the published
site.
