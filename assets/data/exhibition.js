/* Exhibition-wide copy. Edit text here; the pages read it at load. */
window.BTA = window.BTA || {};

BTA.exhibition = {
  wordmark: "BEYOND THE ALGORITHM",
  title: "When Artificial Intelligence Meets Human Intelligence",
  subtitle: "The Humans Experiment",
  hook: "Three voices. One question: who gets the story right?",
  centralQuestion:
    "When AI is asked to represent a human experience, what does it understand, what does it assume, and what can only be learned by listening to people?",
  intro: [
    "Artificial intelligence can write convincingly about human lives. It can sound confident, thoughtful, and even emotional. But does sounding human mean understanding a human experience?",
    "In this experiment, three student teams explored real social issues by placing AI-generated responses beside lived experience. Each team asked AI to respond before research, listened to people and examined evidence, then challenged AI with verified context. The result is a comparison between what AI imagines, what people actually experience, and what we learn when we take the time to listen.",
    "Explore the three galleries. Compare the voices. Notice what changes, what gets lost, and what you believe deserves to be heard."
  ],
  vision:
    "Our vision is to encourage people to question fluent AI answers, value lived experience, and make more responsible judgments about the people and communities represented by technology.",
  scopeNote:
    "The class museum plans four galleries. This website presents the three galleries included in this build; the fourth, Two Starting Lines, is not part of it.",

  process: [
    {
      id: "ask",
      n: 1,
      title: "Ask AI",
      short: "Save its first answer before fieldwork.",
      long: "Before any research, each team gives an AI tool its assigned prompt and saves the first complete, unedited answer, with the exact prompt, the tool and the date. This is AI 1: what the machine imagines with nothing but a label."
    },
    {
      id: "discover",
      n: 2,
      title: "Discover reality",
      short: "Collect a human account, two sources and field evidence.",
      long: "The team listens to a real person (or uses an approved first-person account), reads two credible sources and gathers field evidence. Consent comes first: interview, recording and public sharing are each asked for separately."
    },
    {
      id: "challenge",
      n: 3,
      title: "Challenge AI",
      short: "Repeat the same task with safe, verified context.",
      long: "In a new chat with the same tool, the team repeats the original task and adds verified, non-identifying facts, telling the AI not to invent anything or present fiction as testimony. This is AI 2. Then all three texts are compared."
    },
    {
      id: "third",
      n: 4,
      title: "Become the Third Voice",
      short: "Write your own analysis, build the exhibit, recommend a change.",
      long: "The students write an original, evidence-based analysis comparing AI 1, the human account and AI 2, create their gallery's exhibit, and propose one realistic change shaped by the people affected."
    }
  ],

  voices: [
    {
      id: "ai1",
      label: "AI 1",
      name: "The guess",
      when: "Created first, before the team collected any human evidence.",
      what: "The AI's answer to the assigned prompt, with only a label to go on (a role, a place, an identity). It shows what the machine assumes.",
      mark: "square"
    },
    {
      id: "human",
      label: "Human",
      name: "The lived account",
      when: "Collected during fieldwork, with consent.",
      what: "A real person's lived experience, or an approved first-person account, checked against two credible sources and field evidence.",
      mark: "circle"
    },
    {
      id: "ai2",
      label: "AI 2",
      name: "The second try",
      when: "Created last, after the team supplied verified, non-identifying facts.",
      what: "The same task, repeated with real context. It shows what changes when AI is given evidence, and what still does not.",
      mark: "diamond"
    }
  ],
  voicesNote:
    "AI speaks twice, but there are still only three voices. AI 1 and AI 2 are two attempts by a machine, not two different people. The students' own evidence-based analysis is the Third Voice of the wider learning process: the one that listens, compares and decides.",

  questions: [
    { q: "Can AI represent a person's experience accurately without having lived it?", a: "Each gallery places an AI answer written before research beside a real account, so you can check its claims one by one." },
    { q: "What changes when AI receives real, verified context?", a: "AI 2 repeats the same task with facts the team verified. Compare it with AI 1 to see what improves." },
    { q: "Does AI preserve the person's actual opinions, priorities, and personality?", a: "Look for places where AI 2 had the right facts but changed what the person thought or felt about them." },
    { q: "Which details are lost, generalized, exaggerated, or invented?", a: "The five lenses (facts, context, voice, feelings, fairness) are a checklist for spotting each kind of change." },
    { q: "How do stereotypes influence the stories AI tells?", a: "When AI fills a gap, it tends to reach for a familiar story. The galleries show where that happened in these projects." },
    { q: "What should humans do before trusting or sharing AI-generated accounts?", a: "Each team ends with its own recommendation. You will be asked for yours, too." }
  ],
  questionsCaveat:
    "This is a small class experiment: a few prompts, a few interviews, a few outputs. What you see here are observations from these particular projects, not proof of how all AI systems behave.",

  lenses: [
    { id: "facts", name: "Facts", q: "Are the claims accurate?" },
    { id: "context", name: "Context", q: "What local or social details are present or missing?" },
    { id: "voice", name: "Voice", q: "Who has agency? Does the account sound like the person or a generic character?" },
    { id: "feelings", name: "Feelings", q: "Are emotions grounded in the actual account or merely assumed?" },
    { id: "fairness", name: "Fairness", q: "Are stereotypes reinforced? Are structural barriers and possible solutions represented?" }
  ],

  ethics: [
    "Instructor approval before fieldwork; participation is voluntary.",
    "Interview, recording and public-sharing permission are asked for separately.",
    "No personal information or private testimony is uploaded into AI.",
    "Only approved excerpts or properly cited public accounts are used; no invented quotes.",
    "Translations are labelled; participants may review how they are represented."
  ]
};
