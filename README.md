# Beyond the Algorithm — The Humans Experiment

A static exhibition website with four pages. It needs no build step and no dependencies.

| Route | Page |
|---|---|
| `/` | Exhibition homepage |
| `/letters-between-two-worlds/` | Gallery 1: The Wall of Unopened Letters |
| `/the-listening-room/` | Gallery 2: magazine, Listening Room and questionnaire |
| `/beyond-the-label/` | Gallery 3: The Mirror of Labels |

## Run it

```
python serve.py
```

Then open http://localhost:8080. The server supports byte ranges, so the audio player can jump to each answer. Plain `python -m http.server` cannot do this.

## Where to edit content

| What | File |
|---|---|
| Drive folder links and every media/document asset (Drive IDs, local files, durations, transcripts, captions) | `assets/data/driveAssets.js` |
| Questionnaire endpoint (empty means answers stay in the visitor's browser) | `assets/data/driveAssets.js` → `BTA.surveyConfig` |
| Gallery text, lenses, letters, labels, AI answers, article, recommendation, sources | `assets/data/galleries.js` |
| Accessibility article (5 slides) | `assets/data/accessibilityArticle.js` |
| Listening Room questions, timestamps and transcripts | `assets/data/listeningRoom.js` |
| Homepage copy, process, voices, research questions | `assets/data/exhibition.js` |

Any value left empty (`""` or `null`) shows a labelled "Group evidence to be added" or "Transcript not yet provided" placeholder.

## Still missing

- **Letters Between Two Worlds:** the bilingual proposal and recording transcripts.
- **The Listening Room:**
  - the annotated route map;
  - captions or a transcript for the podcast episode;
  - timestamps and transcripts for the AI 1 and AI 2 recordings (the human recording has them).
- **Beyond the Label:**
  - AI 1 and AI 2 videos;
  - a transcript of the human interview;
  - the matched-prompt bias test (six outputs);
  - the anti-stereotyping campaign;
  - two credible sources and the 10 media stereotype examples.

## Before publishing

- Drive-hosted media only play for visitors who can open the file. For a public site, set each file to "Anyone with the link" (only if sharing is approved). Otherwise visitors see an "Open in Google Drive" link.
- Confirm public-sharing consent for the following:
  - Gallery 1 names Rani and shows her photo and podcast.
  - Gallery 3 shows the interview video, which includes the student's face and voice.
  - The Listening Room plays the human participant's voice (approved; labelled "Human participant").
- Deploy to any static host that serves byte ranges, such as Netlify, GitHub Pages or Cloudflare Pages. The `media/` folder must be uploaded with the site.
