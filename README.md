# AI Resume Studio

A responsive resume builder with a premium 3D visiting-card opening animation. In its default mode, it formats only the information supplied by the user in the browser. It does not call an AI service or invent missing details.

## Run locally

Open `index.html` in a browser, or run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Personalize the sample

Edit `RESUME_STUDIO.sample` in `config.js`. Those values appear as the initial example in the form and preview. The user can replace or clear them. Pasted resumes can be organized when they use recognizable headings such as Summary, Experience, Education, Skills, Projects, and Certifications.

## Optional AI integration

Set `RESUME_STUDIO.aiEndpoint` to an endpoint you control to enable the AI action. The browser sends a POST request with `{ resumeData, instructions }` and expects JSON shaped like `{ "resumeData": { "name": "...", "summary": "..." } }`. Return only user-supported information. Keep provider API keys on the server; never add secrets to `config.js`.

## Resume actions

The preview can be edited directly. Copy exports its visible text. Download creates a print-ready HTML file; open it in a browser and choose Print → Save as PDF if a PDF is needed.

Google Fonts are loaded from Google when online. The interface and local resume formatting work without an AI provider.
