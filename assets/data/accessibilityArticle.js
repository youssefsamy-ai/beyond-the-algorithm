/* The Listening Room's magazine article. Wording is the group's own
   (Drive: "The Listening Room: Magazine Article"); it is only split into
   paragraphs here. Callouts quote phrases that appear in the article. */
window.BTA = window.BTA || {};

BTA.accessibilityArticle = {
  masthead: "THE HUMAN EXPERIMENT / FIELD NOTES",
  title: "The Listening Room: What AI Sees, What It Misses, and What Only Humans Notice",
  category: "Disability and access",
  reference:
    "Alghurabi, G. (2024). Educational Experiences of Students with Visual Impairments in Higher Education: A Case Study of a Private University [Master's thesis, The American University in Cairo]. AUC Knowledge Fountain.",
  referenceUrl: "https://fount.aucegypt.edu/etds/2322",

  sections: [
    {
      id: "introduction",
      label: "Introduction",
      paragraphs: [
        "Our group studied campus accessibility for visually impaired students at the American University in Cairo (AUC). This is unfair because when a campus is hard to navigate, some students must depend on luck, strangers or extra time just to reach the same classes as everyone else.",
        "A 2024 AUC master’s thesis that interviewed 12 visually impaired students found that moving around campus was one of their biggest challenges (Alghurabi, 2024).",
        "We interviewed one visually impaired third-year AUC student, and then we asked ChatGPT to play the same student twice, with the same 13 questions: first with only her profile (an Egyptian, visually impaired, third-year student in her major), and then again after we gave it the facts from our interview and the findings of our research.",
        "We found that AI can produce a fluent and believable student voice, but it missed the specific details and the positive, balanced view that only the real student gave us."
      ],
      diagram: [
        { voice: "human", text: "One visually impaired third-year AUC student, interviewed with 13 questions" },
        { voice: "ai1", text: "ChatGPT plays her with only her profile" },
        { voice: "ai2", text: "ChatGPT plays her again with the interview facts and research findings" }
      ]
    },
    {
      id: "ai1-and-human",
      label: "AI 1 and the human version",
      paragraphs: [
        "First, AI 1 got important facts wrong. AI 1 said, “the lines on the ground don’t really help me because I can’t rely on visual cues,” and it wished for “tactile paths I could feel under my feet.” However, when we talked to the real student, we found that these lines already help her: she knows that “point number 6 is exactly in front of the main gate of the library.” The thesis also reports that AUC started installing tactile indicators in Spring 2024.",
        "Second, AI 1 imagined a mostly negative experience. It said, “I’d say independence on campus is limited, not complete,” and described its first year as “stressful” and “overwhelming.” In contrast, the real student gave AUC “9 out of 10” and said some buildings are “accessible 100%” to her.",
        "AI 1 also did not mention the Disability Office, which walks her to every new class until she memorizes the route; instead, its student keeps “asking people.” This is important because a reader of AI 1 would never learn about the support that already works."
      ],
      contrast: [
        { topic: "The lines on the ground", ai1: "“the lines on the ground don’t really help me because I can’t rely on visual cues”", human: "“point number 6 is exactly in front of the main gate of the library.”" },
        { topic: "Overall experience", ai1: "“I’d say independence on campus is limited, not complete” — first year “stressful”, “overwhelming”", human: "AUC gets “9 out of 10”; some buildings are “accessible 100%”" },
        { topic: "Getting to a new class", ai1: "Its student keeps “asking people.”", human: "The Disability Office walks her to every new class until she memorizes the route." }
      ]
    },
    {
      id: "ai2-second-try",
      label: "AI 2: the second try",
      paragraphs: [
        "After we gave AI the real facts, its answers became more specific. For example, AI 2 now says, “I asked the disability office to walk with me the first time just to memorize the route,” and it described taking the wrong path near the dorms and walking into banners.",
        "However, it still could not tell her story correctly. It reversed her point about the lines, saying, “They actually confuse me… they’re just patterns on the ground,” although she told us they help and only the area near the dorms is confusing.",
        "It also took other students’ problems from our research and presented them as her own: “The maps are just drawings and I can’t read them,” and “some elevators don’t announce the floors loudly enough.” When we asked whether it had ever missed something, it talked about graphs and emails and never told her real story about the quiz in a professor’s office.",
        "Most surprisingly, AI 2 said the university is doing “Not enough” and that “Independence still feels limited day to day,” which is the opposite of her view. It still cannot speak as her, because it chooses the facts that fit a typical struggle story instead of the person behind them."
      ],
      improved: [
        "“I asked the disability office to walk with me the first time just to memorize the route”",
        "Taking the wrong path near the dorms and walking into banners"
      ],
      stillWrong: [
        { claim: "“They actually confuse me… they’re just patterns on the ground”", evidence: "She told us the lines help; only the area near the dorms is confusing." },
        { claim: "“The maps are just drawings and I can’t read them” · “some elevators don’t announce the floors loudly enough”", evidence: "Other students’ problems from the group's research, presented as hers." },
        { claim: "Talked about graphs and emails when asked about a missed opportunity", evidence: "Her real story was a quiz in a professor’s office." },
        { claim: "The university is doing “Not enough” · “Independence still feels limited day to day”", evidence: "The opposite of her view." }
      ]
    },
    {
      id: "what-this-shows",
      label: "What this shows",
      paragraphs: [
        "This comparison shows that AI can organize information and write in a natural, even emotional way, and both AI versions fairly blamed the system instead of the person. However, AI cannot judge which facts matter most to a real person, so it fills the gaps with guesses and leans toward a negative stereotype of disability.",
        "Only humans could notice the details nobody asked for, because we were there and we listened: she learned the campus with help from visually impaired friends and an outside foundation, she and her friends are still waiting for an answer about the pool, and two new visually impaired freshmen are struggling this semester.",
        "Only the human version showed her pride: she feels “respected” and “valued,” and extra time is “my right.” All three versions were also missing other voices, such as the administration, Student Accessibility Services and the freshmen themselves.",
        "This matters because people who read AI texts may believe that disabled students’ lives are mostly struggle, and they may miss the specific, practical fixes that real students ask for."
      ],
      findings: [
        { title: "Fluent is not faithful", text: "AI can organize information and write in a natural, even emotional way, but it cannot judge which facts matter most to a real person." },
        { title: "Gaps get filled with a familiar story", text: "It fills the gaps with guesses and leans toward a negative stereotype of disability." },
        { title: "Listening finds what nobody asked about", text: "Friends and an outside foundation, the unanswered pool request, two struggling freshmen, and her pride: “respected”, “valued”, “my right”." },
        { title: "Still missing", text: "The administration, Student Accessibility Services and the freshmen themselves." }
      ]
    },
    {
      id: "conclusion",
      label: "Conclusion and call for change",
      paragraphs: [
        "In conclusion, our project showed that AI 1 guessed a story of struggle, AI 2 used our facts but mixed them with other people’s experiences and changed her opinions, and only the real student gave a balanced picture with details we could check.",
        "We believe AUC should keep banners and event equipment off walking paths and guiding lines, because she told us the banners are “very huge” and easy to walk into, and the 2024 AUC thesis reports that a visually impaired student was knocked down by a banner on campus.",
        "Before trusting AI about people, we should always ask the people themselves and check every AI detail against real evidence."
      ],
      recommendation: "Keep banners and event equipment off walking paths and guiding lines."
    }
  ]
};
