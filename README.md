# AI gateway guide

A bilingual (English and Dutch) website for beginners that explains what an AI gateway does, how it routes to AWS Bedrock, Microsoft Foundry and on-premise open-weight models, what LiteLLM can do, and how an AI gateway differs from an API gateway.

## Publish

In the repository settings, open **Pages**, choose **Deploy from a branch**, then select `main` and `/ (root)`. The site appears at <https://jk-developing.github.io/ai/>.

## Files

| Path | Contents |
| --- | --- |
| `en/index.html`, `nl/index.html` | The short, visual start page in each language |
| Other pages in `en/` and `nl/` | More detail per topic. File names are the same in both languages; edit both when content changes. |
| `index.html` | Sends visitors to their language |
| `assets/` | Styles, script and self-hosted fonts |
| `examples/` | The LiteLLM examples shown on the pages. Update the pages when you change one. |
| `PROMPT.md` | The prompt (in Dutch) that describes this site |

There is no build step. To preview locally, run `python3 -m http.server` and open <http://localhost:8000>.

The simulator in `assets/app.js` mirrors the routes in `examples/config.yaml`. Change them together.

The fonts Inter and Space Grotesk are used under the SIL Open Font License; see `assets/fonts/`.
