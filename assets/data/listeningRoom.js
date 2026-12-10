/* The Listening Room comparison.
   - questions: three of the 13 interview questions (Interview_Questions_13.txt),
     chosen because the group's article compares all three voices on them.
     Change `number`/`text` to feature different questions.
   - Each source has ONE combined recording (see mediaAssets.js). For each
     question, `start`/`end` (seconds) jump to that answer. Leave them null
     when the timestamp has not been mapped yet.
   - transcript: exact lines for that question only. Empty array = "Transcript
     not yet provided". Never paste one source's transcript into another.
   - articleQuotes: short phrases quoted in the group's article, shown as
     article excerpts (not as a transcript). */
window.BTA = window.BTA || {};

BTA.listeningRoom = {
  intro: "You have heard what the article says. Now listen to the three versions.",
  how: "The same interview questions were put to a real student and, twice, to ChatGPT playing her. Pick a question, then switch between the three sources. Each player jumps to that answer where the timing is known.",
  humanLabel: "Human participant",
  transcriptNote:
    "Human transcript: automatic speech-to-text checked by the group; the student's name and some place names are removed. [unclear] marks words the software could not catch. Check the audio before quoting.",

  sources: [
    { id: "human", label: "Human", sub: "Human participant", mediaId: "g2-human" },
    { id: "ai1", label: "AI 1", sub: "ChatGPT, profile only", mediaId: "g2-ai1" },
    { id: "ai2", label: "AI 2", sub: "ChatGPT, after verified facts", mediaId: "g2-ai2" }
  ],

  questions: [
    {
      id: "q6",
      number: 6,
      text: "In some places on campus there are lines or markings on the ground. How do they help you?",
      answers: {
        human: {
          start: 382, end: 470,
          transcript: [
            ["06:22", "Interviewer", "Yes. That's very good. I'm very happy to hear this. I know it's off topic, but there's something in the plaza, something metal and pointed. I believe it is for visually impaired people, right?"],
            ["06:43", "Interviewee", "It's not. [unclear]"],
            ["06:47", "Interviewer", "Oh, really?"],
            ["06:48", "Interviewee", "I don't know how to explain it [unclear]."],
            ["06:53", "Interviewer", "Can you tell me how it helped you? When I think about it, I feel it is very important. I want to know, out of curiosity, how it is important. How did it help you?"],
            ["07:09", "Interviewee", "Okay. Actually, it's a problem for many of us: we get distracted while walking. Maybe we drift to the left side."],
            ["07:18", "Interviewer", "Yes."],
            ["07:19", "Interviewee", "So when there is something along the line, it is very helpful for us. We get used to it. We know that point number 6 is exactly in front of the main gate of the library. When we turn right, we go straight to the main gate of the library."]
          ]
        },
        ai1: { start: null, end: null, transcript: [],
          articleQuotes: ["“the lines on the ground don’t really help me because I can’t rely on visual cues”", "wished for “tactile paths I could feel under my feet”"] },
        ai2: { start: null, end: null, transcript: [],
          articleQuotes: ["“They actually confuse me… they’re just patterns on the ground”"] }
      }
    },
    {
      id: "q9",
      number: 9,
      text: "Have you ever missed an opportunity, an activity or part of a lecture because a place or facility wasn't accessible? (Follow-up: What do you think the solution to this would be?)",
      answers: {
        human: {
          start: 607, end: 768,
          transcript: [
            ["10:07", "Interviewer", "Have you ever missed an opportunity, an activity, or even part of a lecture because a particular place or facility wasn't accessible?"],
            ["10:17", "Interviewee", "Yes, unfortunately. Once I was texting the worker in the office for people with disabilities. I had a quiz, but it was in the professor's office. Usually I don't memorize the offices because I don't go there often, but I memorize my classes. The offices area is very busy, so I got distracted. When I called them, they didn't respond. I had to go alone and find someone to help me. I reached the office and had the quiz, but I was a bit late."],
            ["11:02", "Interviewer", "Thank God you took the quiz anyway. As you said, it was very hard [unclear]. They didn't respond very quickly. I want to ask: what do you think a solution for this would be?"],
            ["11:38", "Interviewee", "[unclear] I think they should consider helping students in the office [learn the way] to their professors' offices at the beginning of the semester. They only care about the classes, not the offices. Especially the professors' offices: they are in very random places."],
            ["12:10", "Interviewer", "It's very hard even for a [sighted] person. I couldn't reach my professor's office; it took me about 30 minutes to reach it. It's in a very random place. I guess they're supposed to teach you the professors' offices along with the classes as well."],
            ["12:43", "Interviewee", "Yeah, exactly."]
          ]
        },
        ai1: { start: null, end: null, transcript: [],
          groupNote: "The group's comparison chart notes that AI 1's main story here, missing “a club event” because it “couldn’t find the room in time”, is invented." },
        ai2: { start: null, end: null, transcript: [],
          groupNote: "The article notes that AI 2 “talked about graphs and emails and never told her real story about the quiz in a professor’s office.”" }
      }
    },
    {
      id: "q10",
      number: 10,
      text: "Do you think the university is doing enough to accommodate visually impaired students?",
      answers: {
        human: {
          start: 768, end: 816,
          transcript: [
            ["12:48", "Interviewer", "Do you think the university is doing enough to accommodate visually impaired students?"],
            ["12:56", "Interviewee", "Compared to what's happening in other universities, I can give them credit for that. They're accommodating us far better than other universities. I'm happy to be here, being respected, being valued. I feel like anyone else: I'm doing my assignments. Although I get additional time because of my disability, this doesn't mean [I'm less than others]. It's my right. My rights in life are supposed to be [the same] in any job after graduation."]
          ]
        },
        ai1: { start: null, end: null, transcript: [] },
        ai2: { start: null, end: null, transcript: [],
          articleQuotes: ["“Not enough”", "“Independence still feels limited day to day”"] }
      }
    }
  ],

  reflectionPrompts: [
    "Which version included the most specific details?",
    "Which version sounded most confident?",
    "Which version best matched the evidence you have seen?"
  ]
};
