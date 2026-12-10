/* =====================================================================
   CENTRAL MEDIA CONFIGURATION: edit this file to connect recordings.
   ---------------------------------------------------------------------
   Every file is hosted inside this site. To add one:
     1. copy the file into /media (under 100 MB each, GitHub's limit)
     2. set its `src`, for example  src: "media/letters/rani-podcast.mp3"
   Leave `src` empty to show a "recording to be added" space.
   • transcript: paste text, or leave empty to show "Transcript not yet provided".
   • consent: set false to hide a recording behind a notice.
   ===================================================================== */
window.BTA = window.BTA || {};

/** @typedef {{id:string,title:string,source:"human"|"ai1"|"ai2"|"group",
 *  kind:"audio"|"video"|"image",src:string,transcript?:string,captionsUrl?:string,
 *  description?:string,duration?:string,consent?:boolean}} MediaAsset */

BTA.media_library = {
  "letters-between-two-worlds": {
    slug: "letters-between-two-worlds",
    title: "Letters Between Two Worlds",
    topic: "Recognition and dignity",
    media: [
      { id: "g1-ai1", title: "AI draft 1", source: "ai1", kind: "audio", src: "media/letters/ai-draft-1.m4a", duration: "10:51",
        description: "The AI persona answering the same prompt and questions given to Rani, with no further details.", transcript: "" },
      { id: "g1-human", title: "Rani's podcast", source: "human", kind: "audio", src: "media/letters/rani-podcast.m4a", duration: "7:48",
        description: "The group's podcast with Rani, an international (diaspora) student at AUC.", transcript: "", consent: true },
      { id: "g1-ai2", title: "AI draft 2", source: "ai2", kind: "audio", src: "media/letters/ai-draft-2.m4a", duration: "7:54",
        description: "The AI persona after the group added facts from Rani's podcast and from student stories on the AUC website.", transcript: "" },
      { id: "g1-photo-1", title: "Rani's pic", source: "human", kind: "image", src: "media/letters/rani.jpg",
        description: "Photo supplied by the group.", consent: true }
    ]
  },

  "the-listening-room": {
    slug: "the-listening-room",
    title: "The Listening Room",
    topic: "Disability and access",
    media: [
      { id: "g2-human", title: "Interview with a visually impaired AUC student", source: "human", kind: "audio",
        src: "media/listening-room/human-interview.mp3", duration: "19:48", consent: true,
        description: "Full interview recording. The student is not named on this site." },
      { id: "g2-ai1", title: "AI 1 interview (profile only)", source: "ai1", kind: "audio",
        src: "media/listening-room/ai1-interview.m4a", duration: "6:52",
        description: "ChatGPT playing the student with only her profile, asked the same 13 questions." },
      { id: "g2-ai2", title: "AI 2 interview (with verified facts)", source: "ai2", kind: "audio",
        src: "media/listening-room/ai2-interview.m4a", duration: "6:51",
        description: "ChatGPT playing the student again, after receiving facts from the interview and the group's research." },
      { id: "g2-episode", title: "The Listening Room: podcast episode", source: "group", kind: "video",
        src: "media/listening-room/podcast-episode.mp4", duration: "2:46", captionsUrl: "",
        description: "The group's final podcast episode." }
    ]
  },

  "beyond-the-label": {
    slug: "beyond-the-label",
    title: "Beyond the Label",
    topic: "Gender and class stereotypes",
    media: [
      { id: "g3-human", title: "Interview video", source: "human", kind: "video", src: "media/beyond-the-label/human-interview.mp4", duration: "2:52",
        description: "The group's interview with a first-year scholarship student.", transcript: "", consent: true },
      { id: "g3-ai1-video", title: "AI 1 video", source: "ai1", kind: "video", src: "", description: "To be added." },
      { id: "g3-ai2-video", title: "AI 2 video", source: "ai2", kind: "video", src: "", description: "To be added." }
    ]
  }
};

/* Visitor questionnaire: leave endpoint empty to keep answers in the visitor's
   browser only. If the team later approves a survey endpoint, put its URL here
   (no secrets or API keys in this file — it is public). */
BTA.surveyConfig = {
  endpoint: "",
  method: "POST"
};
