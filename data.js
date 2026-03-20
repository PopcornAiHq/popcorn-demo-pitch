// data.js — Channels, users, and seed messages

const USERS = {
  brina:   { name: 'Brina',   initials: 'B', color: '#9ca3af', avatar: 'brina_lee.jpeg' },
  ben:     { name: 'Ben',     initials: 'B', color: '#a1a1aa', avatar: 'ben_garret.jpeg' },
  martin:  { name: 'Martin',  initials: 'M', color: '#94a3b8' },
  alex:    { name: 'Alex',    initials: 'A', color: '#94a3b8' },
  sam:     { name: 'Sam',     initials: 'S', color: '#9ca3af' },
  jordan:  { name: 'Jordan',  initials: 'J', color: '#a1a1aa' },
  popcorn: { name: 'Popcorn', initials: '\uD83C\uDF7F', color: '#9ca3af', isBot: true },
  github:  { name: 'GitHub Actions', initials: '\u26A1', color: '#6e7681', isBot: true },
};

const CHANNELS = [
  {
    id: 'prototype-careers-page',
    name: 'prototype-careers-page',
    type: 'prototype',
    icon: '\uD83C\uDFA8',
    messages: [
      {
        id: 'm1',
        user: 'brina',
        text: 'Shared the first Careers page prototype in the canvas. This pass focuses on clearer role hierarchy, warmer CTA tone, and better scanability. Please share notes on first impression, copy clarity, and application flow.',
        time: '10:14 AM',
        sourceBadge: '\uD83C\uDF7F popcorn',
        reactions: [{ emoji: '\uD83D\uDC4D', users: ['ben', 'alex'] }, { emoji: '\uD83D\uDE80', users: ['sam'] }],
      },
      {
        id: 'm3',
        user: 'ben',
        text: '',
        time: '10:22 AM',
        hiddenUntilReveal: true,
        isCapturedFeedback: true,
        headerNameOverride: 'Ben',
        sourceBadge: '\uD83C\uDF7F popcorn',
        structuredFeedbackItems: [
          'The red CTA feels a bit aggressive for a careers page',
          'Job cards could use more visual hierarchy',
          'Subtitle copy is a bit generic',
        ],
        reactions: [{ emoji: '\uD83D\uDCA1', users: ['brina'] }],
        replies: [
          { id: 'r1', user: 'brina', text: 'Good points \u2014 I was thinking the same about the CTA color. Maybe we match it to the accent?', time: '10:25 AM' },
          { id: 'r2', user: 'alex', text: 'Agreed. Also the subtitle could feel warmer \u2014 something more inviting.', time: '10:28 AM' },
        ],
      },
    ],
  },
  {
    id: 'social',
    name: 'social',
    type: 'prototype',
    icon: '\uD83C\uDF89',
    messages: [
      { id: 's1', user: 'alex', text: 'anyone down for some flappy bird during lunch? \uD83D\uDE02', time: '2:30 PM', reactions: [] },
      { id: 's2', user: 'sam', text: 'already playing lol, can\u2019t get past 5 pipes', time: '2:32 PM', reactions: [] },
      { id: 's3', user: 'ben', text: 'can we play something more retro now?\nwhat about this? \uD83D\uDD79\uFE0F\uD83C\uDFAE', time: 'just now', reactions: [], actionButton: { label: 'Review Ben\u2019s suggestions', action: 'select-static-version', versionId: 'v1' } },
    ],
  },
  {
    id: 'release',
    name: 'release',
    type: 'prototype',
    icon: '\uD83D\uDE80',
    messages: [
      { id: 'rel1', user: 'brina', text: 'Settings redesign looks clean in prod. Nice work everyone.', time: '2 days ago', reactions: [] },
    ],
  },
  {
    id: 'music',
    name: 'music',
    type: 'prototype',
    icon: '\uD83C\uDFB5',
    messages: [
      { id: 'mu1', user: 'alex', text: 'Added some bangers for Friday vibes \uD83C\uDFB5', time: '1 hr ago', reactions: [] },
      { id: 'mu2', user: 'sam', text: 'Daft Punk should be #1 tbh', time: '45 min ago', reactions: [] },
    ],
  },
  {
    id: 'book-club',
    name: 'book-club',
    type: 'prototype',
    icon: '\uD83D\uDCDA',
    messages: [
      {
        id: 'bc1',
        user: 'alex',
        text: 'Chapter 8 of The Dispossessed hit different. The wall metaphor is so good.',
        time: 'Yesterday',
        reactions: [{ emoji: '\uD83D\uDCD6', users: ['brina', 'ben', 'sam'] }],
        replies: [
          { id: 'bc1-r1', user: 'brina', text: 'Yes! "You cannot buy the revolution. You cannot make the revolution. You can only be the revolution." Underlined it twice.', time: 'Yesterday' },
          { id: 'bc1-r2', user: 'ben', text: 'I keep thinking about the contrast between Anarres and Urras. Le Guin makes you question which one is the real utopia.', time: 'Yesterday' },
        ],
      },
      {
        id: 'bc2',
        user: 'sam',
        text: 'Almost done with Thinking in Systems. The iceberg model chapter is worth the whole book.',
        time: '2:30 PM',
        reactions: [{ emoji: '\u2705', users: ['brina'] }],
      },
      {
        id: 'bc3',
        user: 'brina',
        text: 'Updated the reading tracker \u2014 we are on track to finish both by end of month!',
        time: '3:15 PM',
        reactions: [{ emoji: '\uD83C\uDF89', users: ['alex', 'sam', 'ben'] }],
      },
    ],
  },
  {
    id: 'kudos',
    name: 'kudos',
    type: 'prototype',
    icon: '\u2B50',
    messages: [
      { id: 'k1', user: 'brina', text: 'Ben absolutely crushed that auth bug \uD83D\uDD25', time: '10 min ago', reactions: [] },
    ],
  },
  {
    id: 'deal-room',
    name: 'deal-room',
    type: 'prototype',
    icon: '\uD83D\uDCBC',
    messages: [
      { id: 'd1', user: 'brina', text: 'Uploaded the updated cap table and Q4 revenue report.', time: '1 hr ago', reactions: [] },
      { id: 'd2', user: 'ben', text: 'Maya asked about burn rate - I added the answer to the Q&A tracker.', time: '30 min ago', reactions: [] },
    ],
  },
  {
    id: 'ai-news',
    name: 'ai-news',
    type: 'prototype',
    icon: '\uD83E\uDD16',
    messages: [
      {
        id: 'ain1',
        user: 'alex',
        text: 'Claude 4.5 benchmarks are insane. The coding eval jumped 18 points over the previous version. We should look at how this affects our router logic.',
        time: '9:15 AM',
        reactions: [{ emoji: '\uD83D\uDD25', users: ['brina', 'ben', 'sam'] }],
        replies: [
          { id: 'ain1-r1', user: 'ben', text: 'Already running it against our test suite. Initial results show ~30% faster on our code-gen benchmarks.', time: '9:22 AM' },
          { id: 'ain1-r2', user: 'brina', text: 'This could change our fallback chain. If the generalist is this good, do we still need the specialist tier?', time: '9:30 AM' },
        ],
      },
      {
        id: 'ain2',
        user: 'brina',
        text: 'OpenAI just dropped GPT-5 pricing. 40% cheaper than GPT-4o on input tokens. Good for us \u2014 our batch pipeline costs should drop significantly.',
        time: '10:45 AM',
        reactions: [{ emoji: '\uD83D\uDCB0', users: ['alex', 'sam'] }],
        unfurledLink: {
          title: 'OpenAI announces GPT-5 with new pricing tiers',
          description: 'The latest model brings major cost reductions and a new reasoning mode for complex multi-step tasks.',
          source: 'The Verge',
          color: '#7c3aed',
        },
        replies: [
          { id: 'ain2-r1', user: 'sam', text: 'Running the numbers now. If input is 40% cheaper we save ~$12k/mo on the embedding pipeline alone.', time: '10:52 AM' },
        ],
      },
      {
        id: 'ain3',
        user: 'sam',
        text: 'Google DeepMind published a new paper on tool-use agents. The "ReAct + Memory" pattern they describe is basically what our orchestration layer already does.',
        time: '11:30 AM',
        reactions: [{ emoji: '\uD83E\uDDE0', users: ['brina', 'alex'] }],
      },
      {
        id: 'ain4',
        user: 'ben',
        text: 'Interesting thread from @karpathy on why fine-tuning is overrated for most production use cases. His argument is that better prompting + RAG beats fine-tuning 90% of the time. Thoughts?',
        time: '2:15 PM',
        reactions: [{ emoji: '\uD83D\uDCA1', users: ['brina', 'alex', 'sam'] }],
        replies: [
          { id: 'ain4-r1', user: 'alex', text: 'Mostly agree. We tried fine-tuning for our summarization model and RAG with good prompts got us 95% of the way there at 1/10th the cost.', time: '2:22 PM' },
          { id: 'ain4-r2', user: 'brina', text: 'The exception is domain-specific formatting. Our structured output fine-tune was worth it because prompting alone couldn\u2019t nail the schema consistently.', time: '2:28 PM' },
        ],
      },
    ],
  },
  {
    id: 'architecture-doc',
    name: 'architecture-doc',
    type: 'prototype',
    icon: '\uD83D\uDDA7',
    messages: [
      { id: 'arch1', user: 'brina', text: 'Drafted the model orchestration architecture doc. It covers how our router dispatches to specialized models and how the feedback loop works. Take a look in the canvas.', time: '9:30 AM', reactions: [{ emoji: '\uD83D\uDE80', users: ['ben', 'alex'] }] },
      { id: 'arch2', user: 'ben', text: 'This is really clear. One question \u2014 are we batching the embeddings call or doing it per-request? The diagram suggests per-request but that could get expensive at scale.', time: '9:45 AM', reactions: [{ emoji: '\uD83D\uDCA1', users: ['brina'] }],
        replies: [
          { id: 'arch2-r1', user: 'brina', text: 'Good catch. We should batch. I\u2019ll update the doc to show a queue between the router and the embeddings service.', time: '9:52 AM' },
          { id: 'arch2-r2', user: 'alex', text: 'We could use a sliding window approach \u2014 batch every 50ms or 10 items, whichever comes first.', time: '10:01 AM' },
        ],
      },
      { id: 'arch3', user: 'sam', text: 'The fallback chain is smart. If the specialist model is down, routing to the generalist with a quality flag makes the degradation graceful.', time: '10:15 AM', reactions: [{ emoji: '\u2705', users: ['brina', 'ben'] }] },
    ],
  },
  {
    id: 'world-clocks',
    name: 'world-clocks',
    type: 'prototype',
    icon: '\uD83C\uDF0D',
    messages: [
      { id: 'wc1', user: 'brina', text: 'Set up the world clocks channel so we can always see where everyone is at. Team members and key customers are pinned.', time: '8:00 AM', reactions: [{ emoji: '\uD83D\uDC4D', users: ['ben', 'alex', 'sam'] }] },
      { id: 'wc2', user: 'alex', text: 'This is super handy. No more guessing if Tokyo is asleep before pinging Tanaka-san.', time: '8:15 AM', reactions: [] },
      { id: 'wc3', user: 'jordan', text: 'Can we add the Sydney office? They just onboarded and I keep getting the offset wrong.', time: '8:30 AM', reactions: [],
        replies: [
          { id: 'wc3-r1', user: 'brina', text: 'Done \u2014 added Sydney with the APAC customer group.', time: '8:45 AM' },
        ],
      },
    ],
  },
  {
    id: 'brand-assets',
    name: 'brand-assets',
    type: 'prototype',
    icon: '\uD83C\uDFA8',
    messages: [
      { id: 'rb1', user: 'brina', text: 'Everything for the Q2 rebrand lives here now. No more hunting across Notion, Figma, Slides, and Slack. One channel, one source of truth.', time: '9:00 AM', reactions: [{ emoji: '\uD83D\uDE4F', users: ['ben', 'alex', 'sam', 'jordan'] }] },
      { id: 'rb2', user: 'alex', text: 'Finally. I was maintaining three different slide decks and two Figma files for the same rebrand. This is way better.', time: '9:15 AM', reactions: [{ emoji: '\uD83D\uDCAF', users: ['brina', 'sam'] }],
        replies: [
          { id: 'rb2-r1', user: 'sam', text: 'Same. Sales had their own version of the brand deck and it was two iterations behind. Clients were seeing inconsistent stuff.', time: '9:22 AM' },
          { id: 'rb2-r2', user: 'brina', text: 'That\u2019s exactly why we built this. Everyone pulls from the same channel. When something updates, everyone sees it.', time: '9:28 AM' },
        ],
      },
      { id: 'rb3', user: 'jordan', text: 'Updated the APAC sales deck with the new brand colors. v3 is live in the assets section.', time: '2:00 PM', reactions: [{ emoji: '\u2705', users: ['brina', 'alex'] }] },
      { id: 'rb4', user: 'ben', text: 'Left feedback on the brand guidelines Figma file using Talk Through. The icon grid needs more breathing room.', time: '3:30 PM', reactions: [{ emoji: '\uD83D\uDC40', users: ['alex'] }] },
    ],
  },
  {
    id: 'competitors',
    name: 'competitors',
    type: 'prototype',
    icon: '\uD83C\uDFAF',
    messages: [
      { id: 'comp1', user: 'brina', text: 'Set up the competitor tracker. Let\u2019s keep all intel here \u2014 funding, team, product moves, press.', time: '9:00 AM', reactions: [{ emoji: '\uD83D\uDC40', users: ['ben', 'alex'] }] },
      { id: 'comp2', user: 'alex', text: 'Noticed Loom just shipped async video comments. That\u2019s getting close to our feedback capture flow. Worth watching.', time: '10:15 AM', reactions: [{ emoji: '\uD83D\uDCA1', users: ['brina', 'sam'] }],
        replies: [
          { id: 'comp2-r1', user: 'ben', text: 'Their approach is video-first though. Ours is context-first with voice as an input. Different philosophy.', time: '10:22 AM' },
          { id: 'comp2-r2', user: 'brina', text: 'Agreed, but we should make sure our positioning is clear on that distinction.', time: '10:30 AM' },
        ],
      },
      { id: 'comp3', user: 'sam', text: 'Figma just announced their Series E pricing. They\u2019re going after the same enterprise segment we\u2019re targeting.', time: '2:00 PM', reactions: [{ emoji: '\uD83D\uDCB0', users: ['brina'] }] },
    ],
  },
  {
    id: 'gtm-checklist',
    name: 'gtm-checklist',
    type: 'prototype',
    icon: '\u2705',
    messages: [
      { id: 'gtm1', user: 'brina', text: 'Set up the GTM checklist for the v3 launch. Let\u2019s keep everything tracked here so nothing slips.', time: '9:00 AM', reactions: [{ emoji: '\uD83D\uDE80', users: ['ben', 'alex', 'sam'] }] },
      { id: 'gtm2', user: 'alex', text: 'API docs are done and deployed. Marking that off.', time: '10:30 AM', reactions: [{ emoji: '\u2705', users: ['brina'] }] },
      { id: 'gtm3', user: 'sam', text: 'Blog post draft is in review with marketing. Should be approved by EOD.', time: '11:15 AM', reactions: [] },
      { id: 'gtm4', user: 'ben', text: 'Load testing passed \u2014 we can handle 3x current peak. Checking off performance validation.', time: '2:00 PM', reactions: [{ emoji: '\uD83D\uDCAA', users: ['brina', 'alex'] }] },
    ],
  },
];

// Simulated transcript fragments for the recording demo
const TRANSCRIPT_FRAGMENTS = [
  "Okay so looking at the careers page\u2026",
  "the CTA button here is red, which feels pretty aggressive",
  "for a page that\u2019s supposed to invite people to join.",
  "I think we should change it to match our accent color instead.",
  "Also the label \u2014 \u201CApply Now\u201D is fine but \u201CJoin the Team\u201D",
  "feels warmer and more aligned with our brand voice.",
  "Looking at the job cards\u2026",
  "they\u2019re a bit flat. Could use a subtle accent border",
  "or some kind of visual hierarchy to make them pop.",
  "And the subtitle under the heading is kind of generic.",
  "Something like \u201CNo cover letter needed\u201D would set us apart.",
  "That\u2019s the main feedback. Let me stop here.",
];

// Popcorn summary data
const POPCORN_SUMMARY = {
  title: 'Review captured',
  intent: 'Feedback focused on CTA clarity and job card hierarchy on the Careers page.',
  updates: [
    'Change primary CTA from red to accent color and update label to \u201CJoin the Team.\u201D',
    'Add subtle accent border + spacing improvements to job cards.',
    'Refine subtitle copy for warmth and clarity.',
    'Add supportive note under CTA: \u201CNo cover letter needed.\u201D',
  ],
  questions: [
    'Should the CTA appear above the job list on mobile?',
    'Should \u201CApply Now\u201D remain available as a secondary action?',
  ],
};

// Agent message content
const AGENT_MESSAGE = {
  header: {
    source: 'Narrated walkthrough recording',
    scope: '/careers',
    generated: 'Generated by Popcorn',
  },
  summary: 'The reviewer walked through the Careers page prototype and identified issues with CTA styling, job card visual hierarchy, and subtitle copy. The primary ask is to soften the CTA color to match the brand accent, improve card presentation, and make the page feel more inviting.',
  changes: [
    {
      id: 1,
      issue: 'CTA button uses aggressive red (#dc2626) which conflicts with the inviting tone of a careers page.',
      change: 'Replace red CTA with accent color gradient. Update label from "Apply Now" to "Join the Team."',
      where: '/careers \u2014 .cta-btn',
    },
    {
      id: 2,
      issue: 'Job cards lack visual hierarchy and feel flat.',
      change: 'Add subtle accent-tinted border, top gradient bar, and hover elevation to job cards.',
      where: '/careers \u2014 .job-card',
    },
    {
      id: 3,
      issue: 'Subtitle copy is generic and doesn\u2019t differentiate.',
      change: 'Update subtitle to emphasize ease of application: "No cover letter required" messaging.',
      where: '/careers \u2014 .header p',
    },
    {
      id: 4,
      issue: 'No supporting text near CTA.',
      change: 'Add small muted note below CTA: "No cover letter needed \u2014 just tell us what excites you."',
      where: '/careers \u2014 .cta-section',
    },
  ],
  questions: [
    'Should the CTA appear above the job list on mobile viewports?',
    'Should "Apply Now" remain as a secondary/text link action?',
  ],
  constraints: [
    'Maintain existing visual style and design tokens.',
    'Avoid introducing new dependencies or frameworks.',
    'Preserve current routing and page structure.',
  ],
};
