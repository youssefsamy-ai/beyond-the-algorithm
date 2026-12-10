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
| Every recording and photo (files in `media/`, durations, transcripts, captions) | `assets/data/mediaAssets.js` |
| Questionnaire endpoint (empty means answers stay in the visitor's browser) | `assets/data/mediaAssets.js` → `BTA.surveyConfig` |
| Gallery text, lenses, letters, labels, AI answers, article, recommendation, sources | `assets/data/galleries.js` |
| Accessibility article (5 slides) | `assets/data/accessibilityArticle.js` |
| Listening Room questions, timestamps and transcripts | `assets/data/listeningRoom.js` |
| Homepage copy, process, voices, research questions | `assets/data/exhibition.js` |

Any value left empty (`""` or `null`) shows a labelled "Group evidence to be added" or "Transcript not yet provided" placeholder.

## Still to add

Copy each file into `media/` (under 100 MB each) and set its `src` in `assets/data/mediaAssets.js`.

- **Letters Between Two Worlds:** transcripts for the three recordings.
- **The Listening Room:** captions for the podcast episode; timestamps and transcripts for the AI 1 and AI 2 recordings.
- **Beyond the Label:** captions or a transcript for the interview video, the AI 1 and AI 2 videos, and the anti-stereotyping campaign.

## Before publishing

- The site contains no cloud-storage links: every recording is served from `media/`, so anyone with the link can play and download it.
- Confirm public-sharing consent for Rani's name, photo and podcast, for the Gallery 3 student's face and voice, and for the Listening Room recording.
- Publish with `.\publish "what changed"`.
