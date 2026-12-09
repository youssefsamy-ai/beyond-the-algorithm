/* =====================================================================
   CENTRAL ASSET CONFIGURATION — edit this file to connect content.
   ---------------------------------------------------------------------
   • driveFolderUrl: each gallery's shared Google Drive folder.
   • media[]: one entry per file. Fill `driveId` (the long id in a Drive
     file link: drive.google.com/file/d/<driveId>/view) OR `src`
     (a file you copied into /media). Leave both empty for a placeholder.
   • Drive files play inside the page only for visitors who can open them
     in Drive. For a public exhibition, set each file to
     "Anyone with the link can view" (only if participants approved it),
     or copy the file into /media and set `src`.
   • transcript: paste text, or leave empty to show "Transcript not yet provided".
   • consent: set false to hide a recording behind a notice.
   ===================================================================== */
window.BTA = window.BTA || {};

/** @typedef {{id:string,title:string,source:"human"|"ai1"|"ai2"|"group",questionId?:string,
 *  kind:"audio"|"video"|"document"|"image"|"link",driveId?:string,src?:string,driveUrl?:string,
 *  transcript?:string,captionsUrl?:string,description?:string,duration?:string,consent?:boolean}} MediaAsset */

BTA.drive = {
  "letters-between-two-worlds": {
    slug: "letters-between-two-worlds",
    title: "Letters Between Two Worlds",
    topic: "Recognition and dignity",
    driveFolderUrl: "https://drive.google.com/drive/folders/14-R9kawHNcolnJ1aFHpB7lmNI4UGpbAl",
    media: [
      { id: "g1-ai1", title: "AI draft 1", source: "ai1", kind: "audio", driveId: "10MJu50cXh9phqBk5RCDC1WVOKEkwrCGt", duration: "10:51",
        description: "The AI persona answering the same prompt and questions given to Rani, with no further details.", transcript: "" },
      { id: "g1-human", title: "Rani's podcast", source: "human", kind: "audio", driveId: "1e3Z2c9HYiJZxv1r4ohuyJH-y0hFF8hQr", duration: "7:48",
        description: "The group's podcast with Rani, an international (diaspora) student at AUC.", transcript: "", consent: true },
      { id: "g1-ai2", title: "AI draft 2", source: "ai2", kind: "audio", driveId: "1DCsRcPlzbsUXNBZ2LI7GoHDLagBlg32e", duration: "7:54",
        description: "The AI persona after the group added facts from Rani's podcast and from student stories on the AUC website.", transcript: "" },
      { id: "g1-photo-1", title: "Rani's pic", source: "human", kind: "image", driveId: "102M0iPIqE30nYGQBQf8QOsRmXaLlL8zA",
        description: "Photo from the group's folder.", consent: true },
      { id: "g1-photo-2", title: "Rani's photo", source: "human", kind: "image", driveId: "1NFQjpcuYcWfC54ZSem3eZBEQymDrYltq",
        description: "Photo from the group's folder.", consent: true },
      { id: "g1-article", title: "Milestone project final", source: "group", kind: "document",
        driveUrl: "https://docs.google.com/document/d/19ys80KLTu7GLsSBr9uQmmwGwfVMkA8uAv5EK4JoHWbU/edit",
        description: "The group's written analysis (shown in full on the gallery page)." },
      { id: "g1-proposal", title: "Bilingual proposal (English / Arabic)", source: "group", kind: "document", driveUrl: "",
        description: "Not yet in the folder." }
    ]
  },

  "the-listening-room": {
    slug: "the-listening-room",
    title: "The Listening Room",
    topic: "Disability and access",
    driveFolderUrl: "https://drive.google.com/drive/folders/1-Dv79hGnr-maHiFRoGh0W80DkTdywY_1",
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
        description: "The group's final podcast episode." },
      { id: "g2-article", title: "The Listening Room: Magazine Article", source: "group", kind: "document",
        driveUrl: "https://docs.google.com/document/d/1DWJFlT58BGb7N5ms0xunJFiE9og3iv6dS9OggvXhKwo/edit" },
      { id: "g2-chart", title: "Discussion chart: comparing the three versions", source: "group", kind: "document",
        driveUrl: "https://docs.google.com/document/d/13h5QhpKtIKBadJv_9t0IW6y0QqznXXFhYypBCJNdf1g/edit" },
      { id: "g2-routemap", title: "Annotated route map", source: "group", kind: "image", src: "", driveId: "",
        description: "Not yet in the folder." }
    ]
  },

  "beyond-the-label": {
    slug: "beyond-the-label",
    title: "Beyond the Label",
    topic: "Gender and class stereotypes",
    driveFolderUrl: "https://drive.google.com/drive/folders/1Hfrmqfy3Y0Jt03XVpAJln_FaAPotuJy9",
    media: [
      { id: "g3-human", title: "Interview video (IMG_5012.MOV)", source: "human", kind: "video", driveId: "1wwxc4iD7hnDrlHow_xoRETOTS47X3zKU",
        description: "The group's interview with a first-year scholarship student.", transcript: "", consent: true },
      { id: "g3-ai1-video", title: "AI 1 video", source: "ai1", kind: "video", driveId: "", description: "Not yet in the folder." },
      { id: "g3-ai2-video", title: "AI 2 video", source: "ai2", kind: "video", driveId: "", description: "Not yet in the folder." },
      { id: "g3-ai1-doc", title: "AI 1.docx", source: "ai1", kind: "document", driveUrl: "https://drive.google.com/file/d/1GsoFR2eQK-NcGVEOtOCKi4t6gx0DhcEl/view" },
      { id: "g3-ai2-doc", title: "AI 2.docx", source: "ai2", kind: "document", driveUrl: "https://drive.google.com/file/d/1pe77d3Yvj3aXELnCFg2Kru7Gs3Lyslie/view" },
      { id: "g3-article", title: "magazine article.docx", source: "group", kind: "document", driveUrl: "https://drive.google.com/file/d/1fWpaEaKIaxtHePFpsfgVfh7W-2ne9u4K/view" },
      { id: "g3-chart", title: "Discussion chart (comparing the three versions)", source: "group", kind: "document", driveUrl: "https://drive.google.com/file/d/1DZMExjsVcRDOtUbkxSnIDj88BA6U5ome/view" }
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
