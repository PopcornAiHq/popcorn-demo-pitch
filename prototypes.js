// prototypes.js — prototype HTML strings

const PROTOTYPE_SHARED_STYLES = `
  :root {
    --bg: #f1f1f1;
    --panel: #f7f7f7;
    --card: #ffffff;
    --line: #dddddd;
    --line-strong: #d2d2d2;
    --ink: #0f172a;
    --muted: #6b7280;
    --accent: #fff18d;
    --accent-soft: #fff18d;
    --shadow: 0 12px 28px rgba(15, 23, 42, 0.06);
    --radius-xl: 28px;
    --radius-lg: 22px;
    --radius-md: 16px;
    --radius-sm: 12px;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }
  ::-webkit-scrollbar { width: 0; display: none; }
  * { scrollbar-width: none; }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif;
    min-height: 100vh;
    background:
      radial-gradient(circle at top right, rgba(255, 241, 141, 0.18), transparent 16%),
      linear-gradient(180deg, #f6f6f6 0%, var(--bg) 100%);
    color: var(--ink);
    padding: 120px 28px 40px;
  }

  .frame {
    width: 100%;
    max-width: 1040px;
    margin: 0 auto;
  }

  .surface {
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow);
  }

  .surface-soft {
    background: var(--panel);
    border: 1px solid #e9e9e9;
    border-radius: var(--radius-lg);
  }

  .eyebrow {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .page-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 20px;
    margin-bottom: 28px;
  }

  .page-copy h1 {
    font-size: 34px;
    line-height: 0.95;
    letter-spacing: -0.05em;
    margin: 10px 0 10px;
  }

  .page-copy p {
    max-width: 620px;
    color: var(--muted);
    font-size: 16px;
    line-height: 1.6;
  }

  .control-cluster {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }

  .segmented {
    display: inline-flex;
    gap: 6px;
    padding: 6px;
    border-radius: var(--radius-sm);
    background: var(--accent);
  }

  .segment {
    min-width: 96px;
    height: 40px;
    padding: 0 16px;
    border-radius: 10px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: 700;
    color: var(--ink);
    background: transparent;
  }

  .segment.active {
    background: white;
    border: 1px solid rgba(15, 23, 42, 0.08);
  }

  .action-chip {
    min-height: 40px;
    padding: 0 18px;
    border-radius: 10px;
    border: 1px solid var(--line);
    background: white;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: 700;
    color: var(--ink);
  }

  .action-chip.accent {
    background: var(--accent);
    border-color: rgba(15, 23, 42, 0.06);
  }

  .section-title {
    margin: 26px 0 14px;
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .grid-2 {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }

  .grid-3 {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }

  .stat-card {
    padding: 20px 22px;
  }

  .stat-card .label {
    color: var(--muted);
    font-size: 13px;
    font-weight: 700;
  }

  .stat-card .value {
    margin-top: 8px;
    font-size: 38px;
    line-height: 1;
    font-weight: 800;
    letter-spacing: -0.05em;
  }

  .stat-card .sub {
    margin-top: 6px;
    color: var(--muted);
    font-size: 13px;
  }

  @media (max-width: 900px) {
    body { padding: 88px 18px 28px; }
    .page-head { flex-direction: column; }
    .page-copy h1 { font-size: 27px; }
    .grid-2,
    .grid-3 { grid-template-columns: 1fr; }
  }
`;

const PROTOTYPE_CAREERS_STYLES = `
  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
  ::-webkit-scrollbar { width: 0; display: none; }
  * { scrollbar-width: none; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;
    background: #ffffff;
    color: #37352f;
    -webkit-font-smoothing: antialiased;
    line-height: 1.5;
  }

  .notion-page {
    max-width: 1060px;
    margin: 0 auto;
    padding: 40px 48px 80px;
    position: relative;
  }
  .notion-page::after {
    content: "";
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 300px;
    height: 300px;
    background: url('popcorn.png') center/contain no-repeat;
    opacity: 0.06;
    pointer-events: none;
    z-index: 0;
  }

  /* Icon + cover */
  .notion-icon {
    font-size: 78px;
    margin-bottom: 12px;
    line-height: 1;
  }

  .notion-title {
    font-size: 40px;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.2;
    margin-bottom: 4px;
    color: #37352f;
  }

  .notion-subtitle {
    font-size: 16px;
    color: #787774;
    margin-bottom: 28px;
    line-height: 1.6;
  }

  /* Properties row */
  .notion-props {
    display: flex;
    flex-direction: column;
    gap: 0;
    margin-bottom: 32px;
  }
  .notion-props.horizontal {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 8px 24px;
  }
  .notion-prop {
    display: flex;
    gap: 6px;
    font-size: 14px;
    align-items: center;
    padding: 6px 0;
  }
  .notion-props.horizontal .notion-prop {
    padding: 0;
  }
  .notion-prop-label {
    color: #787774;
    font-size: 14px;
  }
  .notion-prop-value {
    color: #37352f;
  }
  .notion-tag {
    display: inline-flex;
    padding: 2px 8px;
    border-radius: 3px;
    font-size: 12px;
    font-weight: 500;
    margin-right: 4px;
  }
  .tag-green { background: #dbeddb; color: #1a7f37; }
  .tag-blue { background: #d3e5ef; color: #24548f; }
  .tag-purple { background: #e8deee; color: #6940a5; }
  .tag-yellow { background: #fdecc8; color: #9a6700; }
  .tag-red { background: #ffe2dd; color: #93370d; }
  .tag-gray { background: #e3e2e0; color: #55534e; }

  /* Headings */
  .notion-h2 {
    font-size: 24px;
    font-weight: 600;
    color: #37352f;
    margin: 36px 0 12px;
    padding-bottom: 4px;
  }
  .notion-h3 {
    font-size: 20px;
    font-weight: 600;
    color: #37352f;
    margin: 24px 0 8px;
  }

  .notion-text {
    font-size: 16px;
    color: #37352f;
    line-height: 1.7;
    margin-bottom: 8px;
  }

  .notion-divider {
    border: none;
    border-top: 1px solid #e9e9e7;
    margin: 28px 0;
  }

  /* Table / database view */
  .notion-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
    margin: 12px 0 24px;
  }
  .notion-table th {
    text-align: left;
    padding: 8px 12px;
    border-bottom: 1px solid #e9e9e7;
    color: #787774;
    font-weight: 500;
    font-size: 13px;
  }
  .notion-table td {
    padding: 10px 12px;
    border-bottom: 1px solid #f1f1ef;
    color: #37352f;
    vertical-align: top;
    white-space: nowrap;
  }
  .notion-table td:first-child {
    white-space: normal;
  }
  .notion-table tr:hover td {
    background: #f7f6f3;
  }
  .notion-table .role-title {
    font-weight: 600;
    font-size: 15px;
  }
  .notion-table .role-desc {
    color: #787774;
    font-size: 13px;
    margin-top: 2px;
    line-height: 1.5;
  }

  /* Callout */
  .notion-callout {
    display: flex;
    gap: 12px;
    padding: 16px;
    border-radius: 4px;
    background: #f1f1ef;
    margin: 16px 0;
    font-size: 15px;
    line-height: 1.6;
    color: #37352f;
  }
  .notion-callout.blue {
    background: #e7f3f8;
  }
  .notion-callout.yellow {
    background: #fbf3db;
  }
  .notion-callout-icon {
    font-size: 20px;
    flex-shrink: 0;
    line-height: 1.4;
  }

  /* Toggle */
  .notion-toggle {
    margin: 8px 0;
  }
  .notion-toggle summary {
    cursor: pointer;
    font-size: 16px;
    font-weight: 500;
    color: #37352f;
    padding: 4px 0;
    list-style: none;
  }
  .notion-toggle summary::before {
    content: "\\25B6";
    font-size: 10px;
    margin-right: 8px;
    color: #787774;
    display: inline-block;
    transition: transform 0.15s;
  }
  .notion-toggle[open] summary::before {
    transform: rotate(90deg);
  }
  .notion-toggle .toggle-content {
    padding: 4px 0 4px 24px;
    font-size: 15px;
    color: #37352f;
    line-height: 1.7;
  }

  .notion-bullet {
    padding-left: 24px;
    margin: 4px 0;
  }
  .notion-bullet li {
    font-size: 15px;
    line-height: 1.7;
    color: #37352f;
    margin-bottom: 4px;
  }

  @media (max-width: 700px) {
    .notion-page { padding: 24px 20px 60px; }
    .notion-title { font-size: 30px; }
    .notion-prop { grid-template-columns: 1fr; }
  }
`;

const PROTOTYPE_V0_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>${PROTOTYPE_CAREERS_STYLES}</style>
</head>
<body>
<div class="notion-page">
  <div class="notion-icon">\uD83D\uDC4B</div>
  <div class="notion-title">Careers at Popcorn</div>
  <div class="notion-subtitle">We're building the future of team collaboration. Come join us and help shape how teams work together.</div>

  <div class="notion-props">
    <div class="notion-prop"><div class="notion-prop-label">Status</div><div class="notion-prop-value"><span class="notion-tag tag-green">Actively hiring</span></div></div>
    <div class="notion-prop"><div class="notion-prop-label">Team size</div><div class="notion-prop-value">34 people</div></div>
    <div class="notion-prop"><div class="notion-prop-label">Locations</div><div class="notion-prop-value">Remote, San Francisco, New York</div></div>
    <div class="notion-prop"><div class="notion-prop-label">Last updated</div><div class="notion-prop-value">March 14, 2026</div></div>
  </div>

  <div class="notion-h2">Open Roles</div>
  <div class="notion-text">We\u2019re looking for people who care deeply about craft. Every role below is a real opening \u2014 click through for the full description.</div>

  <table class="notion-table">
    <thead>
      <tr><th>Role</th><th>Department</th><th>Location</th><th>Type</th></tr>
    </thead>
    <tbody>
      <tr><td><div class="role-title">Senior Frontend Engineer</div><div class="role-desc">Build interactive experiences teams use every day.</div></td><td><span class="notion-tag tag-blue">Engineering</span></td><td>Remote</td><td>Full-time</td></tr>
      <tr><td><div class="role-title">Product Designer</div><div class="role-desc">Shape the product from early concepts to polished interfaces.</div></td><td><span class="notion-tag tag-purple">Design</span></td><td>San Francisco</td><td>Full-time</td></tr>
      <tr><td><div class="role-title">Backend Engineer</div><div class="role-desc">Scale our infrastructure and keep the experience fast.</div></td><td><span class="notion-tag tag-blue">Engineering</span></td><td>Remote</td><td>Full-time</td></tr>
      <tr><td><div class="role-title">Product Manager</div><div class="role-desc">Own the roadmap for core collaboration features.</div></td><td><span class="notion-tag tag-yellow">Product</span></td><td>New York</td><td>Full-time</td></tr>
      <tr><td><div class="role-title">DevOps Engineer</div><div class="role-desc">Build and maintain deployment pipelines and monitoring.</div></td><td><span class="notion-tag tag-blue">Engineering</span></td><td>Remote</td><td>Full-time</td></tr>
      <tr><td><div class="role-title">Content Strategist</div><div class="role-desc">Write docs, guides, and product copy that actually helps.</div></td><td><span class="notion-tag tag-purple">Design</span></td><td>Remote</td><td>Full-time</td></tr>
    </tbody>
  </table>

  <hr class="notion-divider">

  <div class="notion-h2">How We Hire</div>
  <details class="notion-toggle">
    <summary>Application review (1\u20132 days)</summary>
    <div class="toggle-content">We read every application. No cover letter needed \u2014 just show us what you\u2019ve built or what problems excite you.</div>
  </details>
  <details class="notion-toggle">
    <summary>Intro call (30 min)</summary>
    <div class="toggle-content">A casual conversation about your background, what you\u2019re looking for, and how Popcorn works.</div>
  </details>
  <details class="notion-toggle">
    <summary>Take-home or pairing session</summary>
    <div class="toggle-content">A short, real-world exercise. We respect your time \u2014 nothing takes more than 3 hours.</div>
  </details>
  <details class="notion-toggle">
    <summary>Team conversations</summary>
    <div class="toggle-content">Meet 2\u20133 people you\u2019d work with. No trick questions \u2014 just seeing if we\u2019re a good fit for each other.</div>
  </details>

  <hr class="notion-divider">

  <div class="notion-callout">
    <div class="notion-callout-icon">\uD83D\uDCE9</div>
    <div>Don\u2019t see your role? Reach out anyway at <strong>careers@popcorn.ai</strong>. We\u2019re always open to meeting great people.</div>
  </div>
</div>
</body>
</html>`;

const PROTOTYPE_BEN_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>${PROTOTYPE_CAREERS_STYLES}</style>
</head>
<body>
<div class="notion-page">
  <div class="notion-icon">\uD83D\uDC4B</div>
  <div class="notion-title">Careers at Popcorn</div>
  <div class="notion-subtitle">Ben's take: sharper role hierarchy, calmer actions, and more specific copy inside each card.</div>

  <div class="notion-props">
    <div class="notion-prop"><div class="notion-prop-label">Status</div><div class="notion-prop-value"><span class="notion-tag tag-green">Actively hiring</span></div></div>
    <div class="notion-prop"><div class="notion-prop-label">Team size</div><div class="notion-prop-value">34 people</div></div>
    <div class="notion-prop"><div class="notion-prop-label">Locations</div><div class="notion-prop-value">Remote, San Francisco</div></div>
    <div class="notion-prop"><div class="notion-prop-label">Last updated</div><div class="notion-prop-value">March 14, 2026</div></div>
  </div>

  <div class="notion-h2">Open Roles</div>

  <table class="notion-table">
    <thead><tr><th>Role</th><th>Department</th><th>Location</th><th>Type</th></tr></thead>
    <tbody>
      <tr><td><div class="role-title">Senior Frontend Engineer</div><div class="role-desc">Build polished interfaces with React and TypeScript.</div></td><td><span class="notion-tag tag-blue">Engineering</span></td><td>Remote</td><td>Full-time</td></tr>
      <tr><td><div class="role-title">Product Designer</div><div class="role-desc">Own the design process end to end.</div></td><td><span class="notion-tag tag-purple">Design</span></td><td>San Francisco</td><td>Full-time</td></tr>
      <tr><td><div class="role-title">Backend Engineer</div><div class="role-desc">Keep the platform fast and scalable.</div></td><td><span class="notion-tag tag-blue">Engineering</span></td><td>Remote</td><td>Full-time</td></tr>
    </tbody>
  </table>

  <div class="notion-callout">
    <div class="notion-callout-icon">\uD83D\uDCE9</div>
    <div>Don\u2019t see your role? Reach out at <strong>careers@popcorn.ai</strong>.</div>
  </div>
</div>
</body>
</html>`;

const PROTOTYPE_BRINA_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>${PROTOTYPE_CAREERS_STYLES}</style>
</head>
<body>
<div class="notion-page">
  <div class="notion-icon">\uD83D\uDC4B</div>
  <div class="notion-title">Careers at Popcorn</div>
  <div class="notion-subtitle">We\u2019re building the future of team collaboration. Come join us and help shape how teams work together.</div>

  <div class="notion-props">
    <div class="notion-prop"><div class="notion-prop-label">Status</div><div class="notion-prop-value"><span class="notion-tag tag-green">Actively hiring</span></div></div>
    <div class="notion-prop"><div class="notion-prop-label">Team size</div><div class="notion-prop-value">34 people</div></div>
    <div class="notion-prop"><div class="notion-prop-label">Locations</div><div class="notion-prop-value">Remote, San Francisco, New York</div></div>
    <div class="notion-prop"><div class="notion-prop-label">Last updated</div><div class="notion-prop-value">March 15, 2026</div></div>
  </div>

  <div class="notion-h2">Open Roles</div>
  <div class="notion-text">We\u2019re looking for people who care deeply about craft. Every role below is a real opening \u2014 click through for the full description.</div>

  <table class="notion-table">
    <thead><tr><th>Role</th><th>Department</th><th>Location</th><th>Type</th></tr></thead>
    <tbody>
      <tr><td><div class="role-title">Senior Frontend Engineer</div><div class="role-desc">Build interactive experiences teams use every day.</div></td><td><span class="notion-tag tag-blue">Engineering</span></td><td>Remote</td><td>Full-time</td></tr>
      <tr><td><div class="role-title">Product Designer</div><div class="role-desc">Shape the product from early concepts to polished interfaces.</div></td><td><span class="notion-tag tag-purple">Design</span></td><td>San Francisco</td><td>Full-time</td></tr>
      <tr><td><div class="role-title">Backend Engineer</div><div class="role-desc">Scale our infrastructure and keep the experience fast.</div></td><td><span class="notion-tag tag-blue">Engineering</span></td><td>Remote</td><td>Full-time</td></tr>
      <tr><td><div class="role-title">Product Manager</div><div class="role-desc">Own the roadmap for core collaboration features.</div></td><td><span class="notion-tag tag-yellow">Product</span></td><td>New York</td><td>Full-time</td></tr>
      <tr><td><div class="role-title">DevOps Engineer</div><div class="role-desc">Build and maintain deployment pipelines and monitoring.</div></td><td><span class="notion-tag tag-blue">Engineering</span></td><td>Remote</td><td>Full-time</td></tr>
      <tr><td><div class="role-title">Content Strategist</div><div class="role-desc">Write docs, guides, and product copy that actually helps.</div></td><td><span class="notion-tag tag-purple">Design</span></td><td>Remote</td><td>Full-time</td></tr>
    </tbody>
  </table>

  <hr class="notion-divider">

  <div class="notion-h2">How We Hire</div>
  <details class="notion-toggle">
    <summary>Application review (1\u20132 days)</summary>
    <div class="toggle-content">We read every application. No cover letter needed \u2014 just show us what you\u2019ve built or what problems excite you.</div>
  </details>
  <details class="notion-toggle">
    <summary>Intro call (30 min)</summary>
    <div class="toggle-content">A casual conversation about your background, what you\u2019re looking for, and how Popcorn works.</div>
  </details>
  <details class="notion-toggle">
    <summary>Take-home or pairing session</summary>
    <div class="toggle-content">A short, real-world exercise. We respect your time \u2014 nothing takes more than 3 hours.</div>
  </details>
  <details class="notion-toggle">
    <summary>Team conversations</summary>
    <div class="toggle-content">Meet 2\u20133 people you\u2019d work with. No trick questions \u2014 just seeing if we\u2019re a good fit for each other.</div>
  </details>

  <hr class="notion-divider">

  <div class="notion-callout">
    <div class="notion-callout-icon">\uD83D\uDCE9</div>
    <div>Don\u2019t see your role? Reach out anyway at <strong>careers@popcorn.ai</strong>. We\u2019re always open to meeting great people.</div>
  </div>
</div>
</body>
</html>`;

const PROTOTYPE_BRINA_V2_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  ${PROTOTYPE_CAREERS_STYLES}
  .notion-hero {
    margin: -40px -48px 32px;
    padding: 64px 48px 48px;
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 40%, #334155 100%);
    color: white;
    position: relative;
    overflow: hidden;
  }
  .notion-hero::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 20% 30%, rgba(99,102,241,0.18) 0%, transparent 60%),
                radial-gradient(ellipse at 80% 70%, rgba(236,72,153,0.1) 0%, transparent 60%);
  }
  .notion-hero * { position: relative; }
  .notion-hero .hero-eyebrow {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.5);
    margin-bottom: 16px;
  }
  .notion-hero h1 {
    font-size: 42px;
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1.15;
    margin-bottom: 16px;
  }
  .notion-hero .hero-quote {
    font-size: 18px;
    color: rgba(255,255,255,0.7);
    line-height: 1.6;
    max-width: 600px;
    font-style: italic;
  }
</style>
</head>
<body>
<div class="notion-page">
  <div class="notion-hero">
    <div class="hero-eyebrow">Popcorn Careers</div>
    <h1>We don\u2019t just build products.<br>We build the team that builds them.</h1>
    <div class="hero-quote">"The best tools are made by people who use them. That\u2019s why everyone here codes \u2014 from designers to PMs."</div>
  </div>

  <div class="notion-props horizontal">
    <div class="notion-prop"><div class="notion-prop-label">Status</div><div class="notion-prop-value"><span class="notion-tag tag-green">Actively hiring</span></div></div>
    <div class="notion-prop"><div class="notion-prop-label">Team size</div><div class="notion-prop-value">34 people</div></div>
    <div class="notion-prop"><div class="notion-prop-label">Philosophy</div><div class="notion-prop-value"><span class="notion-tag tag-blue">Everyone codes</span></div></div>
    <div class="notion-prop"><div class="notion-prop-label">Last updated</div><div class="notion-prop-value">March 17, 2026</div></div>
  </div>



  <div class="notion-h2">Open Roles</div>
  <div class="notion-text">Every role at Popcorn involves writing code. We\u2019re a team of builder-practitioners \u2014 designers who code, PMs who ship, and engineers who talk to customers.</div>

  <table class="notion-table">
    <thead><tr><th>Role</th><th>Focus</th><th>Location</th><th>Type</th></tr></thead>
    <tbody>
      <tr><td><div class="role-title">Senior Frontend Engineer</div><div class="role-desc">Build interactive experiences teams use every day. Own features end-to-end in React and TypeScript.</div></td><td><span class="notion-tag tag-blue">Engineering</span></td><td>Remote</td><td>Full-time</td></tr>
      <tr><td><div class="role-title">Design Engineer</div><div class="role-desc">Design AND build UI. You sketch in Figma and ship in code. No handoff \u2014 you own the pixels and the implementation.</div></td><td><span class="notion-tag tag-purple">Design + Code</span></td><td>San Francisco</td><td>Full-time</td></tr>
      <tr><td><div class="role-title">Backend Engineer</div><div class="role-desc">Scale our infrastructure and keep the experience fast under real load. Golang, Postgres, and real-time systems.</div></td><td><span class="notion-tag tag-blue">Engineering</span></td><td>Remote</td><td>Full-time</td></tr>
      <tr><td><div class="role-title">Product Engineer (PM)</div><div class="role-desc">Own the roadmap AND ship features. You write specs in the morning and code in the afternoon. Product sense + engineering chops.</div></td><td><span class="notion-tag tag-yellow">Product + Code</span></td><td>New York</td><td>Full-time</td></tr>
    </tbody>
  </table>

  <hr class="notion-divider">

  <div class="notion-h2">Why Everyone Codes</div>
  <ul class="notion-bullet">
    <li><strong>Faster iteration</strong> \u2014 No handoff bottlenecks. The person closest to the problem ships the fix.</li>
    <li><strong>Better decisions</strong> \u2014 When PMs and designers understand the code, trade-offs are clearer.</li>
    <li><strong>Shared language</strong> \u2014 Pull requests are our design reviews. The codebase is the source of truth.</li>
    <li><strong>Higher quality</strong> \u2014 People who build it also use it. Dogfooding is automatic.</li>
  </ul>

  <hr class="notion-divider">

  <div class="notion-h2">How We Hire</div>
  <details class="notion-toggle">
    <summary>Application review (1\u20132 days)</summary>
    <div class="toggle-content">We read every application. Show us what you\u2019ve built \u2014 code, designs, side projects, open source contributions.</div>
  </details>
  <details class="notion-toggle">
    <summary>Technical pairing session (90 min)</summary>
    <div class="toggle-content">Pair with one of our engineers on a real problem. We want to see how you think, not memorized algorithms.</div>
  </details>
  <details class="notion-toggle">
    <summary>Team conversations</summary>
    <div class="toggle-content">Meet 2\u20133 people you\u2019d work with. We\u2019re checking for mutual fit, not grilling you.</div>
  </details>

  <hr class="notion-divider">

  <div class="notion-callout">
    <div class="notion-callout-icon">\uD83D\uDCE9</div>
    <div>Don\u2019t see your exact role? If you can code and want to build great products, reach out at <strong>careers@popcorn.ai</strong>.</div>
  </div>
</div>
</body>
</html>`;

const PROTOTYPE_MARTIN_V2A_HTML = PROTOTYPE_BRINA_V2_HTML;

const PROTOTYPE_V1_HTML = PROTOTYPE_BRINA_HTML;

const PROTOTYPE_MUSIC_V0_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  ${PROTOTYPE_SHARED_STYLES}
  .player-shell {
    padding: 22px;
  }
  .song-title {
    font-size: 34px;
    letter-spacing: -0.05em;
    margin-top: 10px;
    line-height: 0.96;
  }
  .song-meta {
    color: var(--muted);
    font-size: 15px;
    margin-top: 8px;
    font-weight: 700;
  }
  .player-row {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-top: 26px;
  }
  .transport,
  .play-btn {
    flex: 0 0 auto;
    border: 1px solid #e8e8e8;
    display: grid;
    place-items: center;
    color: var(--ink);
    background: white;
  }
  .transport {
    width: 46px;
    height: 46px;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 800;
  }
  .play-btn {
    width: 56px;
    height: 56px;
    border-radius: 14px;
    background: var(--accent);
    border-color: rgba(15, 23, 42, 0.06);
    font-size: 22px;
    box-shadow: none;
  }
  .progress-wrap {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .progress {
    flex: 1;
    height: 8px;
    border-radius: 999px;
    background: #e6e8eb;
    overflow: hidden;
  }
  .progress::after {
    content: "";
    display: block;
    width: 34%;
    height: 100%;
    border-radius: inherit;
    background: var(--accent);
  }
  .time {
    font-size: 13px;
    font-weight: 700;
    color: var(--muted);
    white-space: nowrap;
  }
  .track-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 0;
  }
  .track {
    display: grid;
    grid-template-columns: 48px 1fr auto auto;
    gap: 14px;
    align-items: center;
    padding: 12px;
    border-radius: 14px;
    background: white;
    border: 1px solid #ebebeb;
  }
  .track.active {
    background: #fcfcfc;
    border-color: #fff18d;
  }
  .cover {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    background: #d9dde1;
    display: grid;
    place-items: center;
    font-weight: 800;
  }
  .track-title {
    font-size: 17px;
    font-weight: 800;
  }
  .track-meta {
    font-size: 14px;
    color: var(--muted);
    margin-top: 2px;
  }
  .votes {
    min-width: 46px;
    height: 30px;
    padding: 0 10px;
    border-radius: 999px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: white;
    border: 1px solid #e5e5e5;
    font-size: 13px;
    font-weight: 800;
    color: var(--ink);
  }
  .duration {
    font-size: 13px;
    color: var(--muted);
    font-weight: 700;
  }
  .list-card {
    margin-top: 18px;
    padding: 10px;
  }
  @media (max-width: 900px) {
    .player-row {
      flex-wrap: wrap;
    }
    .progress-wrap {
      min-width: 100%;
    }
    .track {
      grid-template-columns: 48px 1fr;
    }
    .votes,
    .duration {
      justify-self: start;
    }
  }
</style>
</head>
<body>
  <div class="frame">
    <div class="page-head">
      <div class="page-copy">
        <div class="eyebrow">Music channel</div>
        <h1>Collaborative Playlist</h1>
        <p>A proper channel player with now-playing controls and an up-next queue, styled to match the rest of the channel prototypes.</p>
      </div>
      <div class="control-cluster">
        <div class="action-chip">Friday vibes</div>
        <div class="action-chip accent">+ Add track</div>
      </div>
    </div>

    <div class="player-shell surface-soft">
      <div class="eyebrow">Now playing</div>
      <div class="song-title">Midnight City</div>
      <div class="song-meta">M83</div>
      <div class="player-row">
        <div class="transport">|&lt;</div>
        <div class="play-btn">▶</div>
        <div class="transport">&gt;|</div>
        <div class="progress-wrap">
          <div class="progress"></div>
          <div class="time">1:24 / 4:03</div>
        </div>
      </div>
    </div>

    <div class="section-title">Up next - collaborative playlist</div>
    <div class="list-card surface-soft">
        <div class="track-list">
          <div class="track active"><div class="cover" style="background:linear-gradient(135deg,#6366f1,#312e81);color:#fff;">&#x266B;</div><div><div class="track-title">Midnight City</div><div class="track-meta">M83 &middot; added by Alex</div></div><div class="votes">&#x25B2; 3</div><div class="duration">4:03</div></div>
          <div class="track"><div class="cover" style="background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;">&#x266B;</div><div><div class="track-title">Digital Love</div><div class="track-meta">Daft Punk &middot; added by Sam</div></div><div class="votes">&#x25B2; 7</div><div class="duration">4:58</div></div>
          <div class="track"><div class="cover" style="background:linear-gradient(135deg,#ef4444,#991b1b);color:#fff;">&#x266B;</div><div><div class="track-title">Redbone</div><div class="track-meta">Childish Gambino &middot; added by Brina</div></div><div class="votes">&#x25B2; 2</div><div class="duration">5:27</div></div>
          <div class="track"><div class="cover" style="background:linear-gradient(135deg,#1e293b,#0f172a);color:#fff;">&#x266B;</div><div><div class="track-title">Intro</div><div class="track-meta">The xx &middot; added by Ben</div></div><div class="votes">&#x25B2; 5</div><div class="duration">2:07</div></div>
          <div class="track"><div class="cover" style="background:linear-gradient(135deg,#10b981,#047857);color:#fff;">&#x266B;</div><div><div class="track-title">On Melancholy Hill</div><div class="track-meta">Gorillaz &middot; added by Alex</div></div><div class="votes">&#x25B2; 1</div><div class="duration">3:54</div></div>
          <div class="track"><div class="cover" style="background:linear-gradient(135deg,#a855f7,#7e22ce);color:#fff;">&#x266B;</div><div><div class="track-title">Electric Feel</div><div class="track-meta">MGMT &middot; added by Sam</div></div><div class="votes">&#x25B2; 4</div><div class="duration">3:49</div></div>
        </div>
    </div>
  </div>
</body>
</html>`;

const PROTOTYPE_FEEDBACK_V0_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  ${PROTOTYPE_SHARED_STYLES}
  .stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }
  .leaderboard {
    padding: 18px;
  }
  .row {
    display: grid;
    grid-template-columns: 60px 1fr auto;
    gap: 16px;
    align-items: center;
    padding: 12px 0;
    border-bottom: 1px solid #e8e8e8;
  }
  .row:last-child {
    border-bottom: none;
  }
  .rank {
    color: var(--muted);
    font-weight: 800;
    font-size: 28px;
  }
  .person {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .badge {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: #d9dde1;
    display: grid;
    place-items: center;
    font-weight: 800;
  }
  .person-copy .name {
    font-size: 17px;
    font-weight: 800;
  }
  .person-copy .meta {
    color: var(--muted);
    font-size: 13px;
    margin-top: 2px;
  }
  .score-wrap {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 14px;
    font-weight: 800;
  }
  .bar {
    width: 160px;
    height: 10px;
    border-radius: 999px;
    background: #e9ecef;
    overflow: hidden;
  }
  .bar::after {
    content: "";
    display: block;
    width: 68%;
    height: 100%;
    background: var(--accent);
  }
  @media (max-width: 900px) {
    .stats { grid-template-columns: 1fr; }
    .row { grid-template-columns: 1fr; }
  }
</style>
</head>
<body>
  <div class="frame">
    <div class="page-head">
      <div class="page-copy">
        <div class="eyebrow">Feedback ops</div>
        <h1>Bug Triage</h1>
        <p>The feedback dashboard now follows the same pricing-like control structure with highlighted selections and flatter content cards.</p>
      </div>
      <div class="control-cluster">
        <div class="action-chip accent">This week</div>
      </div>
    </div>

    <div class="stats">
      <div class="stat-card surface"><div class="label">Bugs filed</div><div class="value">73</div><div class="sub">this week</div></div>
      <div class="stat-card surface"><div class="label">Bugs fixed</div><div class="value">61</div><div class="sub">this week</div></div>
      <div class="stat-card surface"><div class="label">Fix rate</div><div class="value">84%</div><div class="sub">this week</div></div>
    </div>

    <div class="section-title">Top bug filers</div>
    <div class="leaderboard surface-soft">
      <div class="row"><div class="rank">1</div><div class="person"><div class="badge" style="background: var(--accent);">B</div><div class="person-copy"><div class="name">Brina</div><div class="meta">23 filed · 19 fixed</div></div></div><div class="score-wrap"><div class="bar"></div><span>84%</span></div></div>
      <div class="row"><div class="rank">2</div><div class="person"><div class="badge">B</div><div class="person-copy"><div class="name">Ben</div><div class="meta">18 filed · 15 fixed</div></div></div><div class="score-wrap"><div class="bar"></div><span>79%</span></div></div>
      <div class="row"><div class="rank">3</div><div class="person"><div class="badge">A</div><div class="person-copy"><div class="name">Alex</div><div class="meta">14 filed · 12 fixed</div></div></div><div class="score-wrap"><div class="bar"></div><span>74%</span></div></div>
      <div class="row"><div class="rank">4</div><div class="person"><div class="badge">S</div><div class="person-copy"><div class="name">Sam</div><div class="meta">11 filed · 8 fixed</div></div></div><div class="score-wrap"><div class="bar"></div><span>67%</span></div></div>
      <div class="row"><div class="rank">5</div><div class="person"><div class="badge">J</div><div class="person-copy"><div class="name">Jordan</div><div class="meta">7 filed · 7 fixed</div></div></div><div class="score-wrap"><div class="bar"></div><span>56%</span></div></div>
    </div>
  </div>
</body>
</html>`;

const PROTOTYPE_KUDOS_V0_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  ${PROTOTYPE_SHARED_STYLES}
  .leaders {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
  }
  .leader {
    padding: 20px 18px;
    text-align: center;
  }
  .medal {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: #d9dde1;
    margin: 0 auto 14px;
    display: grid;
    place-items: center;
    font-size: 24px;
    font-weight: 800;
  }
  .leader.active .medal {
    background: var(--accent);
  }
  .leader .name {
    font-size: 18px;
    font-weight: 800;
  }
  .leader .score {
    margin-top: 6px;
    font-size: 34px;
    font-weight: 800;
  }
  .leader .meta {
    margin-top: 4px;
    color: var(--muted);
    font-size: 13px;
  }
  .feed {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .card {
    padding: 18px 20px;
  }
  .topline {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    align-items: center;
  }
  .who {
    font-size: 18px;
    font-weight: 800;
  }
  .ago {
    font-size: 13px;
    color: var(--muted);
    font-weight: 700;
  }
  .body {
    margin-top: 12px;
    font-size: 16px;
    line-height: 1.55;
    color: #475569;
  }
  .meta-row {
    margin-top: 12px;
    font-size: 13px;
    color: var(--muted);
    font-weight: 700;
  }
  @media (max-width: 900px) {
    .leaders { grid-template-columns: 1fr 1fr; }
  }
</style>
</head>
<body>
  <div class="frame">
    <div class="page-head">
      <div class="page-copy">
        <div class="eyebrow">Kudos</div>
        <h1>Recognition Board</h1>
        <p>The kudos wall now feels like part of the same design family, with card sections and yellow emphasis for the active winner.</p>
      </div>
      <div class="control-cluster">
        <div class="action-chip accent">Weekly view</div>
      </div>
    </div>

    <div class="leaders">
      <div class="leader surface active"><div class="medal">B</div><div class="name">Ben</div><div class="score">14</div><div class="meta">kudos received</div></div>
      <div class="leader surface"><div class="medal">S</div><div class="name">Sam</div><div class="score">11</div><div class="meta">kudos received</div></div>
      <div class="leader surface"><div class="medal">B</div><div class="name">Brina</div><div class="score">10</div><div class="meta">kudos received</div></div>
      <div class="leader surface"><div class="medal">A</div><div class="name">Alex</div><div class="score">9</div><div class="meta">kudos received</div></div>
    </div>

    <div class="section-title">Recent shoutouts</div>
    <div class="feed">
      <div class="card surface"><div class="topline"><div class="who">Brina gave kudos to Ben</div><div class="ago">10 min ago</div></div><div class="body">Crushed the auth bug that has been haunting us for weeks. Absolute legend.</div><div class="meta-row">8 applauds</div></div>
      <div class="card surface"><div class="topline"><div class="who">Alex gave kudos to Sam</div><div class="ago">1 hr ago</div></div><div class="body">Stayed late to help onboard the new intern. True team player.</div><div class="meta-row">5 applauds</div></div>
      <div class="card surface"><div class="topline"><div class="who">Sam gave kudos to Brina</div><div class="ago">2 hr ago</div></div><div class="body">The careers page redesign is gorgeous. Cannot stop looking at it.</div><div class="meta-row">12 applauds</div></div>
    </div>
  </div>
</body>
</html>`;

const PROTOTYPE_SOCIAL_V0_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  ${PROTOTYPE_SHARED_STYLES}
  .layout {
    display: grid;
    grid-template-columns: 1fr 280px;
    gap: 18px;
  }
  .game-shell {
    padding: 18px;
  }
  .game-stage {
    position: relative;
    height: 640px;
    border-radius: 18px;
    overflow: hidden;
    border: 1px solid #dfe4e8;
    display: flex;
    align-items: stretch;
    justify-content: center;
  }
  .game-stage canvas {
    width: 100%;
    height: 100%;
    border-radius: 18px;
    display: block;
  }
  .game-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 2;
    cursor: pointer;
  }
  .game-overlay .start-msg {
    font-size: 16px;
    font-weight: 600;
    color: var(--ink);
    opacity: 0.7;
    margin-top: 80px;
  }
  .side-card {
    padding: 18px;
  }
  .side-card h3 {
    font-size: 26px;
    letter-spacing: -0.04em;
    margin-bottom: 8px;
  }
  .side-card p {
    color: var(--muted);
    font-size: 14px;
    line-height: 1.5;
  }
  .entry {
    display: grid;
    grid-template-columns: 24px 34px 1fr auto;
    gap: 10px;
    align-items: center;
    padding: 12px 0;
    border-bottom: 1px solid #ececec;
  }
  .entry:last-child {
    border-bottom: none;
  }
  .avatar {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: #d9dde1;
    display: grid;
    place-items: center;
    font-size: 14px;
    font-weight: 800;
  }
  .entry.active .avatar {
    background: var(--accent);
  }
  .name {
    font-weight: 800;
  }
  .score-num {
    font-weight: 800;
  }
  @media (max-width: 900px) {
    .layout { grid-template-columns: 1fr; }
  }
</style>
</head>
<body>
  <div class="frame">
    <div class="page-head">
      <div class="page-copy">
        <div class="eyebrow">Social arcade</div>
        <h1>Flappy Bunnies</h1>
        <p>The game stays playful, but now sits inside the same neutral card system and yellow highlight language as the other prototypes.</p>
      </div>
      <div class="control-cluster">
        <div class="action-chip accent">Retro mode</div>
      </div>
    </div>

    <div class="layout">
      <div class="game-shell surface-soft">
        <div class="game-stage">
          <canvas id="flappyCanvas"></canvas>
          <div class="game-overlay" id="gameOverlay">
            <div class="start-msg" id="startMsg">Press Space or Click to start</div>
          </div>
        </div>
      </div>

      <div class="side-card surface">
        <h3>Leaderboard</h3>
        <p>High scores</p>
        <div class="entry active"><div>1</div><div class="avatar">B</div><div class="name">Ben</div><div class="score-num">47</div></div>
        <div class="entry"><div>2</div><div class="avatar">A</div><div class="name">Alex</div><div class="score-num">38</div></div>
        <div class="entry"><div>3</div><div class="avatar">S</div><div class="name">Sam</div><div class="score-num">31</div></div>
        <div class="entry"><div>4</div><div class="avatar">B</div><div class="name">Brina</div><div class="score-num" id="brinaScore">24</div></div>
      </div>
    </div>
  </div>
<script>
(function() {
  var canvas = document.getElementById('flappyCanvas');
  var ctx = canvas.getContext('2d');
  var overlay = document.getElementById('gameOverlay');
  var startMsg = document.getElementById('startMsg');
  var brinaScoreEl = document.getElementById('brinaScore');

  var W, H;
  function resize() {
    var rect = canvas.parentElement.getBoundingClientRect();
    W = Math.floor(rect.width);
    H = Math.floor(rect.height);
    canvas.width = W;
    canvas.height = H;
  }
  resize();
  window.addEventListener('resize', resize);

  var gravity = 0.35;
  var jumpForce = -6.5;
  var pipeGap = 155;
  var pipeWidth = 56;
  var pipeSpeed = 2.5;
  var groundH = 44;

  var bird = { x: 80, y: 0, vy: 0, r: 17 };
  var pipes = [];
  var score = 0;
  var bestScore = 24;
  var started = false;
  var gameOver = false;
  var frame = 0;

  function reset() {
    bird.y = H * 0.4;
    bird.vy = 0;
    pipes = [];
    score = 0;
    started = false;
    gameOver = false;
    frame = 0;
    startMsg.textContent = 'Press Space or Click to start';
    overlay.style.display = 'flex';
  }

  function spawnPipe() {
    var minTop = 70;
    var maxTop = H - groundH - pipeGap - 70;
    var topH = Math.random() * (maxTop - minTop) + minTop;
    pipes.push({ x: W, topH: topH, scored: false });
  }

  function jump() {
    if (gameOver) { reset(); return; }
    if (!started) { started = true; overlay.style.display = 'none'; }
    bird.vy = jumpForce;
  }

  document.addEventListener('keydown', function(e) {
    if (e.code === 'Space') { e.preventDefault(); jump(); }
  });
  canvas.addEventListener('click', function(e) { e.stopPropagation(); jump(); });
  overlay.addEventListener('click', function(e) { e.stopPropagation(); jump(); });

  function drawBird() {
    var x = bird.x, y = bird.y, r = bird.r;
    var earFlap = Math.sin(frame * 0.15) * 3;
    // body
    ctx.fillStyle = '#f5f5f4';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d6d3d1';
    ctx.lineWidth = 2;
    ctx.stroke();
    // left ear
    ctx.fillStyle = '#f5f5f4';
    ctx.beginPath();
    ctx.ellipse(x - 6, y - r - 10 + earFlap, 5, 14, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d6d3d1';
    ctx.stroke();
    // left ear inner
    ctx.fillStyle = '#fda4af';
    ctx.beginPath();
    ctx.ellipse(x - 6, y - r - 8 + earFlap, 2.5, 9, -0.15, 0, Math.PI * 2);
    ctx.fill();
    // right ear
    ctx.fillStyle = '#f5f5f4';
    ctx.beginPath();
    ctx.ellipse(x + 6, y - r - 12 + earFlap, 5, 14, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d6d3d1';
    ctx.stroke();
    // right ear inner
    ctx.fillStyle = '#fda4af';
    ctx.beginPath();
    ctx.ellipse(x + 6, y - r - 10 + earFlap, 2.5, 9, 0.15, 0, Math.PI * 2);
    ctx.fill();
    // belly
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.ellipse(x, y + 3, 10, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    // left eye
    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.arc(x - 5, y - 4, 2.5, 0, Math.PI * 2);
    ctx.fill();
    // right eye
    ctx.beginPath();
    ctx.arc(x + 5, y - 4, 2.5, 0, Math.PI * 2);
    ctx.fill();
    // nose
    ctx.fillStyle = '#fda4af';
    ctx.beginPath();
    ctx.ellipse(x, y + 1, 3, 2, 0, 0, Math.PI * 2);
    ctx.fill();
    // whiskers
    ctx.strokeStyle = '#d6d3d1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x - 4, y + 1); ctx.lineTo(x - 14, y - 2);
    ctx.moveTo(x - 4, y + 2); ctx.lineTo(x - 14, y + 4);
    ctx.moveTo(x + 4, y + 1); ctx.lineTo(x + 14, y - 2);
    ctx.moveTo(x + 4, y + 2); ctx.lineTo(x + 14, y + 4);
    ctx.stroke();
    // tail
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(x - r - 2, y + 4, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d6d3d1';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  function drawPipe(p) {
    var grad = ctx.createLinearGradient(p.x, 0, p.x + pipeWidth, 0);
    grad.addColorStop(0, '#c8d5dd');
    grad.addColorStop(0.5, '#dbe4ea');
    grad.addColorStop(1, '#b8c7d1');
    ctx.fillStyle = grad;
    ctx.fillRect(p.x, 0, pipeWidth, p.topH);
    ctx.fillStyle = '#a8b9c5';
    ctx.fillRect(p.x - 4, p.topH - 24, pipeWidth + 8, 24);
    var bottomY = p.topH + pipeGap;
    ctx.fillStyle = grad;
    ctx.fillRect(p.x, bottomY, pipeWidth, H - bottomY - groundH);
    ctx.fillStyle = '#a8b9c5';
    ctx.fillRect(p.x - 4, bottomY, pipeWidth + 8, 24);
  }

  function drawCloud(cx, cy, s) {
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.beginPath();
    ctx.arc(cx, cy, 14 * s, 0, Math.PI * 2);
    ctx.arc(cx + 16 * s, cy - 4 * s, 18 * s, 0, Math.PI * 2);
    ctx.arc(cx + 32 * s, cy, 12 * s, 0, Math.PI * 2);
    ctx.fill();
  }

  function update() {
    if (!started) return;
    bird.vy += gravity;
    bird.y += bird.vy;
    frame++;
    if (frame % 90 === 0) spawnPipe();
    for (var i = pipes.length - 1; i >= 0; i--) {
      pipes[i].x -= pipeSpeed;
      if (pipes[i].x + pipeWidth < 0) { pipes.splice(i, 1); continue; }
      if (!pipes[i].scored && pipes[i].x + pipeWidth < bird.x) {
        pipes[i].scored = true;
        score++;
      }
      if (bird.x + bird.r > pipes[i].x && bird.x - bird.r < pipes[i].x + pipeWidth) {
        if (bird.y - bird.r < pipes[i].topH || bird.y + bird.r > pipes[i].topH + pipeGap) {
          die();
        }
      }
    }
    if (bird.y + bird.r > H - groundH) die();
    if (bird.y - bird.r < 0) { bird.y = bird.r; bird.vy = 0; }
  }

  function die() {
    gameOver = true;
    started = false;
    if (score > bestScore) {
      bestScore = score;
      if (brinaScoreEl) brinaScoreEl.textContent = bestScore;
    }
    startMsg.textContent = 'Score: ' + score + ' \\u2014 Press Space to retry';
    overlay.style.display = 'flex';
  }

  function render() {
    var skyGrad = ctx.createLinearGradient(0, 0, 0, H);
    skyGrad.addColorStop(0, '#dfe8ef');
    skyGrad.addColorStop(1, '#eef2f5');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H);
    var cx1 = ((200 - frame * 0.3) % (W + 100) + W + 100) % (W + 100) - 50;
    var cx2 = ((500 - frame * 0.3) % (W + 100) + W + 100) % (W + 100) - 50;
    drawCloud(cx1, 70, 1);
    drawCloud(cx2, 130, 1.15);
    for (var i = 0; i < pipes.length; i++) drawPipe(pipes[i]);
    ctx.fillStyle = '#cbd5dc';
    ctx.fillRect(0, H - groundH, W, groundH);
    ctx.fillStyle = '#b8c7d1';
    ctx.fillRect(0, H - groundH, W, 4);
    drawBird();
    ctx.fillStyle = 'rgba(10,10,10,0.8)';
    ctx.font = '800 54px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(score, W / 2, 72);
  }

  function loop() {
    update();
    render();
    requestAnimationFrame(loop);
  }

  reset();
  loop();
})();
<\/script>
</body>
</html>`;

const PROTOTYPE_SOCIAL_V1_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  ${PROTOTYPE_SHARED_STYLES}
  .layout {
    display: grid;
    grid-template-columns: 1fr 280px;
    gap: 18px;
  }
  .game-shell {
    padding: 18px;
  }
  .game-stage {
    position: relative;
    min-height: 640px;
    border-radius: 18px;
    background: linear-gradient(180deg, #eef2f5 0%, #e5ebef 100%);
    overflow: hidden;
    border: 1px solid #dfe4e8;
    padding: 22px;
  }
  .hud {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    margin-bottom: 18px;
  }
  .hud-chip {
    min-height: 34px;
    padding: 0 12px;
    border-radius: 10px;
    background: white;
    border: 1px solid #e6eaee;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    font-weight: 700;
    color: var(--muted);
  }
  .hud-chip strong {
    color: var(--ink);
    font-size: 15px;
  }
  .playfield-wrap {
    display: grid;
    grid-template-columns: 340px 1fr;
    gap: 16px;
    align-items: start;
  }
  .playfield {
    position: relative;
    width: 340px;
    height: 680px;
    border-radius: 18px;
    background: #f8fafb;
    border: 1px solid #d7dde2;
    box-shadow: inset 0 0 0 8px rgba(255,255,255,0.65);
    overflow: hidden;
  }
  .playfield canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
  .side-panel {
    display: grid;
    gap: 14px;
  }
  .side-card {
    padding: 18px;
  }
  .side-card h3 {
    font-size: 22px;
    letter-spacing: -0.04em;
    margin-bottom: 6px;
  }
  .side-card p {
    color: var(--muted);
    font-size: 14px;
    line-height: 1.5;
  }
  .next-canvas-wrap {
    margin-top: 14px;
    height: 96px;
    border-radius: 14px;
    border: 1px solid #ececec;
    background: white;
    display: grid;
    place-items: center;
  }
  .next-canvas-wrap canvas {
    display: block;
  }
  .score-list {
    margin-top: 10px;
  }
  .entry {
    display: grid;
    grid-template-columns: 24px 34px 1fr auto;
    gap: 10px;
    align-items: center;
    padding: 12px 0;
    border-bottom: 1px solid #ececec;
  }
  .entry:last-child {
    border-bottom: none;
  }
  .avatar {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: #d9dde1;
    display: grid;
    place-items: center;
    font-size: 14px;
    font-weight: 800;
  }
  .entry.active .avatar {
    background: var(--accent);
  }
  .name {
    font-weight: 800;
  }
  .score-num {
    font-weight: 800;
  }
  .tetris-start-msg {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 15px;
    font-weight: 600;
    color: var(--ink);
    opacity: 0.6;
    pointer-events: none;
    z-index: 2;
  }
  @media (max-width: 900px) {
    .layout,
    .playfield-wrap {
      grid-template-columns: 1fr;
    }
    .playfield {
      width: 100%;
      max-width: 340px;
    }
  }
</style>
</head>
<body>
  <div class="frame">
    <div class="page-head">
      <div class="page-copy">
        <div class="eyebrow">Social arcade</div>
        <h1>Bunny Blocks</h1>
        <p>Tetris with bunnies! Stack the bunny blocks and clear lines. Same cozy prototype system, now with more ears.</p>
      </div>
      <div class="control-cluster">
        <div class="action-chip accent">Ben's v1</div>
      </div>
    </div>

    <div class="layout">
      <div class="game-shell surface-soft">
        <div class="game-stage">
          <div class="hud">
            <div class="hud-chip">Score <strong id="tetScore">0</strong></div>
            <div class="hud-chip">Level <strong id="tetLevel">01</strong></div>
            <div class="hud-chip">Lines <strong id="tetLines">0</strong></div>
          </div>
          <div class="playfield-wrap">
            <div class="playfield">
              <canvas id="tetCanvas"></canvas>
              <div class="tetris-start-msg" id="tetStartMsg">Press any arrow key to start</div>
            </div>

            <div class="side-panel">
              <div class="side-card surface">
                <h3>Next up</h3>
                <p>Queued tetromino</p>
                <div class="next-canvas-wrap">
                  <canvas id="tetNextCanvas" width="80" height="64"></canvas>
                </div>
              </div>

              <div class="side-card surface">
                <h3>Leaderboard</h3>
                <p>Retro mode highscores</p>
                <div class="score-list">
                  <div class="entry active"><div>1</div><div class="avatar">B</div><div class="name">Ben</div><div class="score-num">12.4k</div></div>
                  <div class="entry"><div>2</div><div class="avatar">A</div><div class="name">Alex</div><div class="score-num">10.8k</div></div>
                  <div class="entry"><div>3</div><div class="avatar">S</div><div class="name">Sam</div><div class="score-num">9.9k</div></div>
                  <div class="entry"><div>4</div><div class="avatar">B</div><div class="name">Brina</div><div class="score-num" id="tetBrinaScore">8.1k</div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
<script>
(function(){
  var COLS=10, ROWS=20, CELL=34;
  var canvas=document.getElementById('tetCanvas');
  canvas.width=COLS*CELL; canvas.height=ROWS*CELL;
  var ctx=canvas.getContext('2d');
  var nCanvas=document.getElementById('tetNextCanvas');
  var nCtx=nCanvas.getContext('2d');
  var scoreEl=document.getElementById('tetScore');
  var levelEl=document.getElementById('tetLevel');
  var linesEl=document.getElementById('tetLines');
  var startMsg=document.getElementById('tetStartMsg');
  var brinaEl=document.getElementById('tetBrinaScore');

  var COLORS={I:'#fbb6ce',O:'#fde68a',T:'#c4b5fd',S:'#a7f3d0',Z:'#fda4af',J:'#bae6fd',L:'#fed7aa'};
  var SHAPES={
    I:[[0,0],[1,0],[2,0],[3,0]],
    O:[[0,0],[1,0],[0,1],[1,1]],
    T:[[0,0],[1,0],[2,0],[1,1]],
    S:[[1,0],[2,0],[0,1],[1,1]],
    Z:[[0,0],[1,0],[1,1],[2,1]],
    J:[[0,0],[0,1],[1,1],[2,1]],
    L:[[2,0],[0,1],[1,1],[2,1]]
  };
  var TYPES=Object.keys(SHAPES);

  var board=[], score=0, lines=0, level=1, started=false, gameOver=false;
  var current, next, dropTimer=0, dropInterval=800;

  function initBoard(){
    board=[];
    for(var r=0;r<ROWS;r++){board[r]=[];for(var c=0;c<COLS;c++)board[r][c]=null;}
  }

  function randomType(){ return TYPES[Math.floor(Math.random()*TYPES.length)]; }

  function newPiece(type){
    var cells=SHAPES[type].map(function(c){return [c[0],c[1]];});
    return {type:type,cells:cells,col:Math.floor(COLS/2)-1,row:0};
  }

  function spawn(){
    current=next?newPiece(next):newPiece(randomType());
    next=randomType();
    if(!valid(current,0,0)){ gameOver=true; started=false;
      startMsg.textContent='Game Over! Score: '+score.toLocaleString()+' \\u2014 Press R to restart';
      startMsg.style.display='flex';
      if(score>8100){brinaEl.textContent=(score/1000).toFixed(1)+'k';}
    }
    drawNext();
  }

  function valid(piece,dr,dc){
    for(var i=0;i<piece.cells.length;i++){
      var nr=piece.row+piece.cells[i][1]+dr;
      var nc=piece.col+piece.cells[i][0]+dc;
      if(nc<0||nc>=COLS||nr>=ROWS)return false;
      if(nr>=0&&board[nr][nc])return false;
    }
    return true;
  }

  function lock(){
    for(var i=0;i<current.cells.length;i++){
      var r=current.row+current.cells[i][1];
      var c=current.col+current.cells[i][0];
      if(r>=0)board[r][c]=current.type;
    }
    clearLines();
    spawn();
  }

  function clearLines(){
    var cleared=0;
    for(var r=ROWS-1;r>=0;r--){
      var full=true;
      for(var c=0;c<COLS;c++){if(!board[r][c]){full=false;break;}}
      if(full){
        board.splice(r,1);
        var row=[];for(var c2=0;c2<COLS;c2++)row.push(null);
        board.unshift(row);
        cleared++; r++;
      }
    }
    if(cleared>0){
      var pts=[0,100,300,500,800];
      score+=pts[cleared]*level;
      lines+=cleared;
      level=Math.floor(lines/10)+1;
      dropInterval=Math.max(100,800-((level-1)*70));
      scoreEl.textContent=score.toLocaleString();
      levelEl.textContent=String(level).padStart(2,'0');
      linesEl.textContent=lines;
    }
  }

  function rotate(){
    var rotated=current.cells.map(function(c){return [-c[1],c[0]];});
    var minC=99,minR=99;
    for(var i=0;i<rotated.length;i++){if(rotated[i][0]<minC)minC=rotated[i][0];if(rotated[i][1]<minR)minR=rotated[i][1];}
    rotated=rotated.map(function(c){return [c[0]-minC,c[1]-minR];});
    var test={type:current.type,cells:rotated,col:current.col,row:current.row};
    if(valid(test,0,0)){current.cells=rotated;}
    else if(valid(test,0,-1)){current.cells=rotated;current.col--;}
    else if(valid(test,0,1)){current.cells=rotated;current.col++;}
  }

  function drawCell(c,r,color,context){
    var x=c*CELL,y=r*CELL;
    var cx=x+CELL/2, cy=y+CELL/2;
    var s=CELL;
    // body circle
    context.fillStyle=color;
    context.beginPath();
    context.arc(cx,cy,s*0.4,0,Math.PI*2);
    context.fill();
    context.strokeStyle='rgba(15,23,42,0.1)';
    context.lineWidth=1;
    context.stroke();
    // left ear
    context.fillStyle=color;
    context.beginPath();
    context.ellipse(cx-s*0.14,cy-s*0.38,s*0.08,s*0.2,-0.15,0,Math.PI*2);
    context.fill();
    context.stroke();
    // right ear
    context.beginPath();
    context.ellipse(cx+s*0.14,cy-s*0.38,s*0.08,s*0.2,0.15,0,Math.PI*2);
    context.fill();
    context.stroke();
    // inner ears
    context.fillStyle='#fda4af';
    context.beginPath();
    context.ellipse(cx-s*0.14,cy-s*0.35,s*0.04,s*0.12,-0.15,0,Math.PI*2);
    context.fill();
    context.beginPath();
    context.ellipse(cx+s*0.14,cy-s*0.35,s*0.04,s*0.12,0.15,0,Math.PI*2);
    context.fill();
    // eyes
    context.fillStyle='#111';
    context.beginPath();
    context.arc(cx-s*0.1,cy-s*0.05,s*0.04,0,Math.PI*2);
    context.fill();
    context.beginPath();
    context.arc(cx+s*0.1,cy-s*0.05,s*0.04,0,Math.PI*2);
    context.fill();
    // nose
    context.fillStyle='#fda4af';
    context.beginPath();
    context.ellipse(cx,cy+s*0.06,s*0.05,s*0.03,0,0,Math.PI*2);
    context.fill();
  }

  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    // grid
    ctx.strokeStyle='#d6dde3';ctx.lineWidth=1;
    for(var r=0;r<=ROWS;r++){ctx.beginPath();ctx.moveTo(0,r*CELL);ctx.lineTo(COLS*CELL,r*CELL);ctx.stroke();}
    for(var c=0;c<=COLS;c++){ctx.beginPath();ctx.moveTo(c*CELL,0);ctx.lineTo(c*CELL,ROWS*CELL);ctx.stroke();}
    // board
    for(var r2=0;r2<ROWS;r2++)for(var c2=0;c2<COLS;c2++){
      if(board[r2][c2])drawCell(c2,r2,COLORS[board[r2][c2]],ctx);
    }
    // ghost
    if(current&&!gameOver){
      var ghostRow=0;
      while(valid(current,ghostRow+1,0))ghostRow++;
      ctx.globalAlpha=0.2;
      for(var i=0;i<current.cells.length;i++){
        drawCell(current.col+current.cells[i][0],current.row+current.cells[i][1]+ghostRow,COLORS[current.type],ctx);
      }
      ctx.globalAlpha=1;
      // current piece
      for(var j=0;j<current.cells.length;j++){
        drawCell(current.col+current.cells[j][0],current.row+current.cells[j][1],COLORS[current.type],ctx);
      }
    }
  }

  function drawNext(){
    nCtx.clearRect(0,0,nCanvas.width,nCanvas.height);
    if(!next)return;
    var cells=SHAPES[next];
    var maxC=0,maxR=0;
    for(var i=0;i<cells.length;i++){if(cells[i][0]>maxC)maxC=cells[i][0];if(cells[i][1]>maxR)maxR=cells[i][1];}
    var s=16,ox=(nCanvas.width-(maxC+1)*s)/2,oy=(nCanvas.height-(maxR+1)*s)/2;
    nCtx.fillStyle=COLORS[next];
    for(var j=0;j<cells.length;j++){
      nCtx.beginPath();
      nCtx.roundRect(ox+cells[j][0]*s+1,oy+cells[j][1]*s+1,s-2,s-2,3);
      nCtx.fill();
    }
  }

  var lastTime=0;
  function loop(time){
    if(!lastTime)lastTime=time;
    var dt=time-lastTime; lastTime=time;
    if(started&&!gameOver){
      dropTimer+=dt;
      if(dropTimer>=dropInterval){
        dropTimer=0;
        if(valid(current,1,0))current.row++;
        else lock();
      }
    }
    draw();
    requestAnimationFrame(loop);
  }

  function reset(){
    initBoard(); score=0; lines=0; level=1; gameOver=false; started=false;
    dropInterval=800; dropTimer=0;
    scoreEl.textContent='0'; levelEl.textContent='01'; linesEl.textContent='0';
    next=randomType(); spawn();
    startMsg.textContent='Press any arrow key to start';
    startMsg.style.display='flex';
  }

  document.addEventListener('keydown',function(e){
    if(e.key==='r'||e.key==='R'){reset();return;}
    if(gameOver)return;
    if(['ArrowLeft','ArrowRight','ArrowDown','ArrowUp',' '].indexOf(e.key)===-1)return;
    e.preventDefault();
    if(!started){started=true;startMsg.style.display='none';}
    if(e.key==='ArrowLeft'&&valid(current,0,-1))current.col--;
    if(e.key==='ArrowRight'&&valid(current,0,1))current.col++;
    if(e.key==='ArrowDown'){if(valid(current,1,0)){current.row++;score+=1;scoreEl.textContent=score.toLocaleString();}else lock();}
    if(e.key==='ArrowUp')rotate();
    if(e.key===' '){while(valid(current,1,0)){current.row++;score+=2;}scoreEl.textContent=score.toLocaleString();lock();}
  });

  reset();
  requestAnimationFrame(loop);
})();
<\/script>
</body>
</html>`;

const PROTOTYPE_RELEASE_V1_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  ${PROTOTYPE_SHARED_STYLES}
  .hero {
    display: flex;
    flex-direction: column;
    gap: 18px;
    align-items: stretch;
  }
  .version-card {
    padding: 22px;
    max-width: 260px;
  }
  .version-card .big {
    font-size: 54px;
    line-height: 1;
    letter-spacing: -0.06em;
    font-weight: 800;
  }
  .version-card .sub {
    margin-top: 8px;
    color: var(--muted);
    font-size: 14px;
    font-weight: 700;
  }
  .release-panel {
    padding: 22px;
  }
  .panel-top {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    align-items: center;
  }
  .pipeline {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 10px;
    margin-top: 18px;
  }
  .step {
    border-radius: 10px;
    background: white;
    border: 1px solid #eaeaea;
    padding: 12px 10px;
    text-align: center;
  }
  .bar {
    height: 8px;
    border-radius: 999px;
    background: #e8ebee;
    overflow: hidden;
    margin-bottom: 10px;
  }
  .bar::after {
    content: "";
    display: block;
    width: 100%;
    height: 100%;
    background: var(--accent);
  }
  .step .name {
    font-size: 13px;
    font-weight: 800;
  }
  .step .time {
    margin-top: 6px;
    font-size: 12px;
    color: var(--muted);
  }
  .commit-list {
    margin-top: 18px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .commit {
    display: grid;
    grid-template-columns: 90px 1fr auto;
    gap: 12px;
    align-items: center;
    padding: 12px;
    border-radius: 10px;
    background: white;
    border: 1px solid #ececec;
  }
  .hash {
    font-size: 14px;
    font-weight: 800;
  }
  .author {
    color: var(--muted);
    font-size: 13px;
    font-weight: 700;
  }
  .release-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .release-item {
    display: grid;
    grid-template-columns: 12px auto 1fr auto;
    gap: 12px;
    align-items: center;
    padding: 14px 16px;
  }
  .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--accent);
  }
  .release-name {
    font-size: 17px;
    font-weight: 800;
  }
  .release-meta {
    color: var(--muted);
    font-size: 14px;
    font-weight: 700;
  }
  .platform-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
    margin: 16px 0 20px;
  }
  .platform-card {
    background: white;
    border: 1px solid #eaeaea;
    border-radius: 10px;
    padding: 14px 12px;
    text-align: center;
  }
  .platform-icon { font-size: 22px; margin-bottom: 6px; }
  .platform-name { font-size: 12px; color: var(--muted); font-weight: 700; }
  .platform-ver { font-size: 13px; font-weight: 800; color: var(--ink); margin-top: 2px; }

  .changelog-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 10px;
    margin-bottom: 20px;
  }
  .changelog-item {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    font-size: 14px;
    color: var(--ink);
    line-height: 1.45;
  }
  .changelog-tag {
    font-size: 11px;
    font-weight: 800;
    padding: 2px 8px;
    border-radius: 4px;
    flex-shrink: 0;
    margin-top: 2px;
  }
  .tag-new { background: #dbeafe; color: #1e40af; }
  .tag-fix { background: #fce7f3; color: #9d174d; }
  .tag-improve { background: #f0fdf4; color: #166534; }

  @media (max-width: 900px) {
    .platform-grid { grid-template-columns: 1fr 1fr; }
  }
</style>
</head>
<body>
  <div class="frame">
    <div class="page-head">
      <div class="page-copy">
        <div class="eyebrow">Release center</div>
        <h1>Pricing-style Releases</h1>
        <p>The release view now shares the same left summary column, segmented controls, and neutral panels as the rest of the prototype family.</p>
      </div>
      <div class="control-cluster">
        <div class="action-chip accent">Live</div>
        <div class="action-chip">View diff</div>
      </div>
    </div>

    <div class="hero" id="releaseHero">
      <div class="version-card">
        <div class="big" id="versionNum">v2.5.0</div>
        <div class="sub" id="versionSub">Build #264 · main · just now</div>
      </div>

      <div class="release-panel surface-soft" id="releasePanel">
        <div class="panel-top">
          <div class="eyebrow">Release summary</div>
          <div class="action-chip accent" id="pipelineStatus">Production</div>
        </div>

        <div class="section-title">What's new</div>
        <div class="changelog-list">
          <div class="changelog-item"><span class="changelog-tag tag-new">New</span><span>Dark mode support across all settings pages</span></div>
          <div class="changelog-item"><span class="changelog-tag tag-new">New</span><span>Rate limiting on public API endpoints with configurable thresholds</span></div>
          <div class="changelog-item"><span class="changelog-tag tag-fix">Fix</span><span>Auth redirect loop on mobile Safari with embedded browser flow</span></div>
          <div class="changelog-item"><span class="changelog-tag tag-fix">Fix</span><span>CSV export timeout for enterprise workspaces with 120k+ rows</span></div>
          <div class="changelog-item"><span class="changelog-tag tag-improve">Improved</span><span>Hero section copy updated for clearer value proposition</span></div>
          <div class="changelog-item"><span class="changelog-tag tag-improve">Improved</span><span>Dashboard cache TTL tuned to prevent thundering herd on reports API</span></div>
        </div>

        <div class="section-title">Included commits</div>
        <div class="commit-list" id="commitList">
          <div class="commit"><div class="hash">a3f8c2d</div><div>Update hero section copy</div><div class="author">Brina</div></div>
          <div class="commit"><div class="hash">e7b1d4a</div><div>Fix auth redirect loop</div><div class="author">Ben</div></div>
          <div class="commit"><div class="hash">9c2d1f8</div><div>Add rate limiting to API</div><div class="author">Alex</div></div>
        </div>
      </div>
    </div>

    <div class="section-title">Previous releases</div>
    <div class="release-list" id="releaseList">
      <div class="release-item surface"><div class="dot"></div><div class="release-name">v2.4.0</div><div class="release-meta">#251 · 4 commits</div><div class="release-meta">2 days ago</div></div>
      <div class="release-item surface"><div class="dot"></div><div class="release-name">v2.3.1</div><div class="release-meta">#243 · 2 commits</div><div class="release-meta">5 days ago</div></div>
      <div class="release-item surface"><div class="dot"></div><div class="release-name">v2.3.0</div><div class="release-meta">#238 · 6 commits</div><div class="release-meta">1 week ago</div></div>
    </div>
  </div>

<script>
(function(){
  var versionNum = document.getElementById('versionNum');
  var versionSub = document.getElementById('versionSub');
  var pipelineStatus = document.getElementById('pipelineStatus');
  var commitList = document.getElementById('commitList');
  var releaseList = document.getElementById('releaseList');
  var releaseHero = document.getElementById('releaseHero');

  function send(msg) {
    window.parent.postMessage({
      type: 'popcorn-inject-message',
      channelId: 'release',
      message: msg
    }, '*');
  }

  // 1.5s — Webhook arrives in thread
  setTimeout(function(){
    send({
      id: 'wh1',
      user: 'github',
      text: '\\u26A1 Incoming deploy: Build #265 triggered on main (4 commits)',
      time: 'just now',
      reactions: []
    });

    pipelineStatus.textContent = 'Deploying...';
    pipelineStatus.style.background = '#fef3c7';
    pipelineStatus.style.color = '#92400e';
  }, 1500);

  // 4.5s — Deploy completes, update everything
  setTimeout(function(){
    send({
      id: 'wh2',
      user: 'github',
      text: '\\u2705 Deploy #265 succeeded \\u2014 v2.6.0 is now live in production',
      time: 'just now',
      reactions: []
    });

    releaseHero.style.transition = 'opacity 0.25s ease';
    releaseHero.style.opacity = '0';

    setTimeout(function(){
      versionNum.textContent = 'v2.6.0';
      versionSub.textContent = 'Build #265 \\u00B7 main \\u00B7 just now';

      pipelineStatus.textContent = 'Production';
      pipelineStatus.style.background = '';
      pipelineStatus.style.color = '';

      // Update platform versions
      var vers = document.querySelectorAll('.platform-ver');
      vers.forEach(function(el){ el.textContent = el.textContent.replace('2.5.0', '2.6.0'); });

      // Update changelog
      var cl = document.querySelector('.changelog-list');
      if (cl) {
        cl.innerHTML =
          '<div class="changelog-item" style="animation:fadeSlideIn 0.3s ease"><span class="changelog-tag tag-new">New</span><span>Migrate to new payment provider with PCI-DSS compliance</span></div>' +
          '<div class="changelog-item" style="animation:fadeSlideIn 0.3s ease 0.05s;animation-fill-mode:both"><span class="changelog-tag tag-new">New</span><span>Image lazy loading with intersection observer for 40% faster page loads</span></div>' +
          '<div class="changelog-item" style="animation:fadeSlideIn 0.3s ease 0.1s;animation-fill-mode:both"><span class="changelog-tag tag-fix">Fix</span><span>Mobile nav z-index stacking issue on Safari and Chrome</span></div>' +
          '<div class="changelog-item" style="animation:fadeSlideIn 0.3s ease 0.15s;animation-fill-mode:both"><span class="changelog-tag tag-improve">Improved</span><span>Dark mode settings page with system preference detection</span></div>';
      }

      commitList.innerHTML =
        '<div class="commit" style="animation:fadeSlideIn 0.3s ease"><div class="hash">f4a2e91</div><div>Migrate to new payment provider</div><div class="author">Sam</div></div>' +
        '<div class="commit" style="animation:fadeSlideIn 0.3s ease 0.1s;animation-fill-mode:both"><div class="hash">b8c3d72</div><div>Add dark mode to settings page</div><div class="author">Brina</div></div>' +
        '<div class="commit" style="animation:fadeSlideIn 0.3s ease 0.15s;animation-fill-mode:both"><div class="hash">2e9f4a1</div><div>Optimize image lazy loading</div><div class="author">Alex</div></div>' +
        '<div class="commit" style="animation:fadeSlideIn 0.3s ease 0.2s;animation-fill-mode:both"><div class="hash">c1d8e3f</div><div>Fix mobile nav z-index issue</div><div class="author">Ben</div></div>';

      var newItem = document.createElement('div');
      newItem.className = 'release-item surface';
      newItem.style.animation = 'fadeSlideIn 0.3s ease';
      newItem.innerHTML = '<div class="dot"></div><div class="release-name">v2.5.0</div><div class="release-meta">#264 \\u00B7 3 commits</div><div class="release-meta">just now</div>';
      releaseList.insertBefore(newItem, releaseList.firstChild);

      releaseHero.style.opacity = '1';
    }, 300);
  }, 4500);
})();
<\/script>

<style>
  @keyframes fadeSlideIn {
    0% { opacity:0; transform:translateY(8px); }
    100% { opacity:1; transform:translateY(0); }
  }
</style>
</body>
</html>`;

// ============================================================
// ARCHITECTURE DOC
// ============================================================
const PROTOTYPE_ARCHITECTURE_DOC_V0_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  ${PROTOTYPE_SHARED_STYLES}

  .doc-body {
    font-family: 'IBM Plex Mono', 'SF Mono', 'Fira Code', monospace;
    padding: 0;
  }
  .doc-meta {
    display: flex;
    gap: 12px;
    align-items: center;
    margin-top: 8px;
  }
  .doc-meta .chip {
    font-size: 11px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 6px;
    background: var(--accent);
    color: var(--ink);
  }
  .doc-meta .chip.draft {
    background: #fee2e2;
    color: #991b1b;
  }
  .doc-section {
    margin-top: 36px;
  }
  .doc-section h2 {
    font-size: 18px;
    font-weight: 800;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .doc-section h2 .num {
    font-size: 12px;
    font-weight: 800;
    background: var(--ink);
    color: white;
    width: 24px;
    height: 24px;
    border-radius: 6px;
    display: grid;
    place-items: center;
    flex-shrink: 0;
  }
  .doc-section p, .doc-section li {
    font-size: 13.5px;
    line-height: 1.75;
    color: #374151;
  }
  .doc-section ul {
    margin: 8px 0 0 18px;
    list-style: disc;
  }
  .doc-section li {
    margin-bottom: 4px;
  }
  .diagram-container {
    margin: 28px 0;
    padding: 32px 24px;
    border-radius: var(--radius-lg);
    background: #fafafa;
    border: 1px solid var(--line);
    overflow-x: auto;
  }
  .diagram-title {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 20px;
  }
  .flow-diagram {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0;
    flex-wrap: nowrap;
    min-width: 680px;
  }
  .flow-node {
    padding: 14px 18px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 700;
    text-align: center;
    line-height: 1.3;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .flow-node.user { background: #dbeafe; color: #1e40af; border: 1px solid #93c5fd; }
  .flow-node.router { background: var(--accent); color: var(--ink); border: 1px solid #e5d84e; min-width: 100px; }
  .flow-node.model { background: #f0fdf4; color: #166534; border: 1px solid #86efac; }
  .flow-node.embed { background: #fdf4ff; color: #7e22ce; border: 1px solid #d8b4fe; }
  .flow-node.store { background: #fefce8; color: #854d0e; border: 1px solid #fde68a; }
  .flow-arrow {
    font-size: 18px;
    color: #9ca3af;
    padding: 0 6px;
    flex-shrink: 0;
  }
  .decision-box {
    margin: 24px 0;
    padding: 20px 24px;
    border-radius: 14px;
    border: 2px dashed #d1d5db;
    background: white;
  }
  .decision-box h3 {
    font-size: 14px;
    font-weight: 800;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .decision-box .option {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    margin-bottom: 8px;
    font-size: 13px;
    line-height: 1.5;
    color: #374151;
  }
  .decision-box .option .tag {
    font-size: 10px;
    font-weight: 800;
    padding: 2px 8px;
    border-radius: 4px;
    flex-shrink: 0;
    margin-top: 2px;
  }
  .decision-box .option .tag.a { background: #dbeafe; color: #1e40af; }
  .decision-box .option .tag.b { background: #f0fdf4; color: #166534; }
  .feedback-loop {
    margin: 24px 0;
    display: flex;
    align-items: stretch;
    gap: 12px;
  }
  .feedback-loop .step {
    flex: 1;
    padding: 16px;
    border-radius: 12px;
    background: white;
    border: 1px solid #e5e5e5;
    text-align: center;
  }
  .feedback-loop .step .icon { font-size: 22px; margin-bottom: 6px; }
  .feedback-loop .step .label { font-size: 12px; font-weight: 700; color: var(--ink); }
  .feedback-loop .step .desc { font-size: 11px; color: var(--muted); margin-top: 4px; }
  .loop-arrow { display: flex; align-items: center; font-size: 18px; color: #9ca3af; }
</style>
</head>
<body>
  <div class="frame">
    <div class="page-head">
      <div class="page-copy">
        <div class="eyebrow">Technical Architecture</div>
        <h1>Model Orchestration</h1>
        <p>How our inference router dispatches requests across specialized models with graceful fallback and a continuous quality loop.</p>
      </div>
      <div class="control-cluster">
        <div class="doc-meta">
          <span class="chip draft">Draft</span>
          <span class="chip">v0.3</span>
        </div>
      </div>
    </div>

    <div class="doc-body">

      <div class="doc-section">
        <h2><span class="num">1</span> Overview</h2>
        <p>The orchestration layer sits between the application and the model pool. It classifies incoming requests by intent, routes them to the best-fit model, and feeds quality signals back to improve future routing decisions.</p>
        <ul>
          <li>Sub-50ms routing latency for 95th percentile requests</li>
          <li>Graceful degradation when a specialist is unavailable</li>
          <li>Continuous re-ranking based on downstream quality metrics</li>
        </ul>
      </div>

      <div class="diagram-container">
        <div class="diagram-title">Request flow</div>
        <div class="flow-diagram">
          <div class="flow-node user">User<br>Request</div>
          <div class="flow-arrow">\u2192</div>
          <div class="flow-node router">\uD83C\uDF7F Router</div>
          <div class="flow-arrow">\u2192</div>
          <div class="flow-node embed">Embeddings<br>Classifier</div>
          <div class="flow-arrow">\u2192</div>
          <div class="flow-node model">Specialist<br>Model</div>
          <div class="flow-arrow">\u2192</div>
          <div class="flow-node store">Response<br>Cache</div>
          <div class="flow-arrow">\u2192</div>
          <div class="flow-node user">User<br>Response</div>
        </div>
      </div>

      <div class="doc-section">
        <h2><span class="num">2</span> Router Logic</h2>
        <p>The router uses a lightweight classifier to determine request intent. It embeds the user prompt, compares against a cached intent centroid map, and selects the model with the highest affinity score.</p>
      </div>

      <div class="decision-box">
        <h3>\uD83D\uDD00 Routing decision: batching strategy</h3>
        <div class="option"><span class="tag a">A</span><span>Per-request embedding \u2014 lowest latency, highest cost at scale. Good for real-time chat.</span></div>
        <div class="option"><span class="tag b">B</span><span>Sliding-window batch (50ms / 10 items) \u2014 amortizes cost, adds ~50ms p99 latency. Better for async workflows.</span></div>
      </div>

      <div class="doc-section">
        <h2><span class="num">3</span> Fallback Chain</h2>
        <p>If the specialist model is unavailable or responds above the latency SLA, the router falls back through a defined chain:</p>
        <ul>
          <li><strong>Tier 1:</strong> Primary specialist (e.g., code-gen model for coding tasks)</li>
          <li><strong>Tier 2:</strong> Secondary specialist with overlapping capability</li>
          <li><strong>Tier 3:</strong> Generalist model with a <code>quality_degraded</code> flag passed to the UI</li>
        </ul>
      </div>

      <div class="diagram-container">
        <div class="diagram-title">Quality feedback loop</div>
        <div class="feedback-loop">
          <div class="step"><div class="icon">\uD83D\uDCE5</div><div class="label">Ingest</div><div class="desc">User request + context</div></div>
          <div class="loop-arrow">\u2192</div>
          <div class="step"><div class="icon">\uD83E\uDDE0</div><div class="label">Route</div><div class="desc">Classify \u2192 select model</div></div>
          <div class="loop-arrow">\u2192</div>
          <div class="step"><div class="icon">\u26A1</div><div class="label">Infer</div><div class="desc">Model generates response</div></div>
          <div class="loop-arrow">\u2192</div>
          <div class="step"><div class="icon">\uD83D\uDCCA</div><div class="label">Evaluate</div><div class="desc">Latency, quality, cost</div></div>
          <div class="loop-arrow">\u21A9\uFE0F</div>
          <div class="step"><div class="icon">\uD83D\uDD04</div><div class="label">Re-rank</div><div class="desc">Update centroid weights</div></div>
        </div>
      </div>

      <div class="doc-section">
        <h2><span class="num">4</span> Open Questions</h2>
        <ul>
          <li>Should we expose the routing decision to the end-user for transparency?</li>
          <li>How do we handle model version upgrades without disrupting the centroid map?</li>
          <li>What\u2019s the right cache TTL for the response store \u2014 is staleness ever acceptable?</li>
        </ul>
      </div>

    </div>
  </div>
</body>
</html>`;

const PROTOTYPE_ARCHITECTURE_DOC_V1_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  ${PROTOTYPE_SHARED_STYLES}

  .doc-body {
    font-family: 'IBM Plex Mono', 'SF Mono', 'Fira Code', monospace;
    padding: 0;
  }
  .doc-meta {
    display: flex;
    gap: 12px;
    align-items: center;
    margin-top: 8px;
  }
  .doc-meta .chip {
    font-size: 11px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 6px;
    background: var(--accent);
    color: var(--ink);
  }
  .doc-meta .chip.review {
    background: #dbeafe;
    color: #1e40af;
  }
  .doc-meta .chip.updated {
    background: #ecfdf5;
    color: #059669;
  }
  .doc-section {
    margin-top: 36px;
  }
  .doc-section h2 {
    font-size: 18px;
    font-weight: 800;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .doc-section h2 .num {
    font-size: 12px;
    font-weight: 800;
    background: var(--ink);
    color: white;
    width: 24px;
    height: 24px;
    border-radius: 6px;
    display: grid;
    place-items: center;
    flex-shrink: 0;
  }
  .doc-section p, .doc-section li {
    font-size: 13.5px;
    line-height: 1.75;
    color: #374151;
  }
  .doc-section ul {
    margin: 8px 0 0 18px;
    list-style: disc;
  }
  .doc-section li {
    margin-bottom: 4px;
  }
  .diagram-container {
    margin: 28px 0;
    padding: 32px 24px;
    border-radius: var(--radius-lg);
    background: #fafafa;
    border: 1px solid var(--line);
    overflow-x: auto;
  }
  .diagram-title {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 20px;
  }
  .flow-diagram {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0;
    flex-wrap: nowrap;
    min-width: 680px;
  }
  .flow-node {
    padding: 14px 18px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 700;
    text-align: center;
    line-height: 1.3;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .flow-node.user { background: #dbeafe; color: #1e40af; border: 1px solid #93c5fd; }
  .flow-node.router { background: var(--accent); color: var(--ink); border: 1px solid #e5d84e; min-width: 100px; }
  .flow-node.model { background: #f0fdf4; color: #166534; border: 1px solid #86efac; }
  .flow-node.embed { background: #fdf4ff; color: #7e22ce; border: 1px solid #d8b4fe; }
  .flow-node.store { background: #fefce8; color: #854d0e; border: 1px solid #fde68a; }
  .flow-node.cache { background: #fff7ed; color: #9a3412; border: 1px solid #fdba74; }
  .flow-arrow {
    font-size: 18px;
    color: #9ca3af;
    padding: 0 6px;
    flex-shrink: 0;
  }
  .resolved-box {
    margin: 24px 0;
    padding: 20px 24px;
    border-radius: 14px;
    border: 2px solid #86efac;
    background: #f0fdf4;
  }
  .resolved-box h3 {
    font-size: 14px;
    font-weight: 800;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    gap: 6px;
    color: #166534;
  }
  .resolved-box p {
    font-size: 13px;
    line-height: 1.6;
    color: #374151;
  }
  .feedback-loop {
    margin: 24px 0;
    display: flex;
    align-items: stretch;
    gap: 12px;
  }
  .feedback-loop .step {
    flex: 1;
    padding: 16px;
    border-radius: 12px;
    background: white;
    border: 1px solid #e5e5e5;
    text-align: center;
  }
  .feedback-loop .step .icon { font-size: 22px; margin-bottom: 6px; }
  .feedback-loop .step .label { font-size: 12px; font-weight: 700; color: var(--ink); }
  .feedback-loop .step .desc { font-size: 11px; color: var(--muted); margin-top: 4px; }
  .loop-arrow { display: flex; align-items: center; font-size: 18px; color: #9ca3af; }
  .change-note {
    margin: 12px 0;
    padding: 12px 16px;
    border-radius: 10px;
    background: #eff6ff;
    border-left: 3px solid #3b82f6;
    font-size: 12px;
    color: #1e40af;
    font-weight: 600;
  }
</style>
</head>
<body>
  <div class="frame">
    <div class="page-head">
      <div class="page-copy">
        <div class="eyebrow">Technical Architecture</div>
        <h1>Model Orchestration</h1>
        <p>How our inference router dispatches requests across specialized models with graceful fallback, caching, and a continuous quality loop.</p>
      </div>
      <div class="control-cluster">
        <div class="doc-meta">
          <span class="chip review">In Review</span>
          <span class="chip updated">v1.0</span>
        </div>
      </div>
    </div>

    <div class="doc-body">

      <div class="doc-section">
        <h2><span class="num">1</span> Overview</h2>
        <p>The orchestration layer sits between the application and the model pool. It classifies incoming requests by intent, routes them to the best-fit model, caches responses where safe, and feeds quality signals back to improve future routing decisions.</p>
        <ul>
          <li>Sub-50ms routing latency for 95th percentile requests</li>
          <li>Graceful degradation when a specialist is unavailable</li>
          <li>Continuous re-ranking based on downstream quality metrics</li>
          <li><strong>Response caching with intent-aware TTL</strong></li>
        </ul>
      </div>

      <div class="diagram-container">
        <div class="diagram-title">Request flow (updated)</div>
        <div class="flow-diagram">
          <div class="flow-node user">User<br>Request</div>
          <div class="flow-arrow">\u2192</div>
          <div class="flow-node cache">Cache<br>Check</div>
          <div class="flow-arrow">\u2192</div>
          <div class="flow-node router">\uD83C\uDF7F Router</div>
          <div class="flow-arrow">\u2192</div>
          <div class="flow-node embed">Embeddings<br>Classifier</div>
          <div class="flow-arrow">\u2192</div>
          <div class="flow-node model">Specialist<br>Model</div>
          <div class="flow-arrow">\u2192</div>
          <div class="flow-node store">Response<br>Cache</div>
          <div class="flow-arrow">\u2192</div>
          <div class="flow-node user">User<br>Response</div>
        </div>
      </div>

      <div class="doc-section">
        <h2><span class="num">2</span> Router Logic</h2>
        <p>The router uses a lightweight classifier to determine request intent. It embeds the user prompt, compares against a cached intent centroid map, and selects the model with the highest affinity score.</p>
      </div>

      <div class="resolved-box">
        <h3>\u2705 Resolved: Batching strategy</h3>
        <p><strong>Decision: Sliding-window batch (50ms / 10 items).</strong> The team agreed that async workflows dominate our traffic (78% of requests). The ~50ms p99 latency increase is acceptable for a 3.2x cost reduction. Real-time chat paths get a fast-path bypass that skips batching.</p>
      </div>

      <div class="doc-section">
        <h2><span class="num">3</span> Fallback Chain</h2>
        <p>If the specialist model is unavailable or responds above the latency SLA, the router falls back through a defined chain:</p>
        <ul>
          <li><strong>Tier 1:</strong> Primary specialist (e.g., code-gen model for coding tasks)</li>
          <li><strong>Tier 2:</strong> Secondary specialist with overlapping capability</li>
          <li><strong>Tier 3:</strong> Generalist model with a <code>quality_degraded</code> flag passed to the UI</li>
        </ul>
      </div>

      <div class="doc-section">
        <h2><span class="num">4</span> Caching Strategy</h2>
        <p>Responses are cached in a tiered system based on request intent classification:</p>
        <ul>
          <li><strong>Factual queries:</strong> 24h TTL \u2014 high cache hit rate, safe to serve stale</li>
          <li><strong>Creative/generative:</strong> No cache \u2014 users expect unique responses</li>
          <li><strong>Code generation:</strong> 1h TTL \u2014 balance between freshness and cost</li>
          <li><strong>Summarization:</strong> TTL tied to source document hash \u2014 invalidate on change</li>
        </ul>
        <p>Cache keys are composed of <code>intent + prompt_hash + model_version</code>, ensuring version upgrades automatically invalidate stale entries.</p>
      </div>

      <div class="doc-section">
        <h2><span class="num">5</span> Technical Definitions</h2>
        <ul>
          <li><strong>Intent Centroid:</strong> A vector embedding representing the average position of all prompts classified under a given intent category. Used by the router to calculate affinity scores.</li>
          <li><strong>Affinity Score:</strong> Cosine similarity between the incoming prompt embedding and each intent centroid. The model mapped to the highest-scoring centroid is selected.</li>
          <li><strong>Shadow Scoring:</strong> A period during model version upgrades where the new model receives a fraction of live traffic while quality metrics are compared against the baseline.</li>
          <li><strong>Quality Degraded Flag:</strong> A boolean signal passed to the UI when a Tier 3 (generalist) fallback is used, allowing the frontend to display a soft disclaimer to the user.</li>
          <li><strong>Sliding-Window Batch:</strong> A batching strategy that groups embedding requests into micro-batches of up to 10 items or 50ms, whichever threshold is reached first.</li>
          <li><strong>Cache TTL:</strong> Time-to-live for cached responses. Varies by intent classification \u2014 factual (24h), code-gen (1h), creative (none), summarization (hash-based).</li>
          <li><strong>Fast-Path Bypass:</strong> A routing optimization for real-time chat that skips the batching queue entirely, trading cost efficiency for minimal latency.</li>
        </ul>
      </div>

      <div class="doc-section">
        <h2><span class="num">6</span> Model Version Migration</h2>
        <p>When a model version is upgraded, the centroid map is handled through a shadow-scoring period:</p>
        <ul>
          <li><strong>Phase 1 (48h):</strong> New model receives 10% of traffic, old centroid weights preserved</li>
          <li><strong>Phase 2 (48h):</strong> If quality metrics match or exceed baseline, traffic ramps to 50%</li>
          <li><strong>Phase 3:</strong> Full cutover, old centroids archived, new weights become primary</li>
        </ul>
      </div>

      <div class="diagram-container">
        <div class="diagram-title">Quality feedback loop</div>
        <div class="feedback-loop">
          <div class="step"><div class="icon">\uD83D\uDCE5</div><div class="label">Ingest</div><div class="desc">User request + context</div></div>
          <div class="loop-arrow">\u2192</div>
          <div class="step"><div class="icon">\uD83E\uDDE0</div><div class="label">Route</div><div class="desc">Classify \u2192 select model</div></div>
          <div class="loop-arrow">\u2192</div>
          <div class="step"><div class="icon">\u26A1</div><div class="label">Infer</div><div class="desc">Model generates response</div></div>
          <div class="loop-arrow">\u2192</div>
          <div class="step"><div class="icon">\uD83D\uDCCA</div><div class="label">Evaluate</div><div class="desc">Latency, quality, cost</div></div>
          <div class="loop-arrow">\u2192</div>
          <div class="step"><div class="icon">\uD83D\uDD04</div><div class="label">Re-rank</div><div class="desc">Update centroid weights</div></div>
          <div class="loop-arrow">\u2192</div>
          <div class="step"><div class="icon">\uD83D\uDCDD</div><div class="label">Log</div><div class="desc">Persist metrics + decisions</div></div>
          <div class="loop-arrow">\u21A9\uFE0F</div>
          <div class="step"><div class="icon">\uD83D\uDD01</div><div class="label">Repeat</div><div class="desc">Next request uses updated weights</div></div>
        </div>
      </div>

      <div class="doc-section">
        <h2><span class="num">7</span> Remaining Open Questions</h2>
        <ul>
          <li>Should we expose the routing decision to the end-user for transparency?</li>
          <li>Do we need a manual override mechanism for the shadow-scoring period?</li>
        </ul>
      </div>

    </div>
  </div>
</body>
</html>`;

// ============================================================
// WORLD CLOCKS
// ============================================================
const PROTOTYPE_WORLD_CLOCKS_V0_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  ${PROTOTYPE_SHARED_STYLES}

  .clocks-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 16px;
    margin-top: 24px;
  }
  .clock-card {
    padding: 22px;
    border-radius: var(--radius-lg);
    background: var(--card);
    border: 1px solid var(--line);
    text-align: center;
    transition: box-shadow 0.2s;
  }
  .clock-card:hover {
    box-shadow: var(--shadow);
  }
  .clock-card .city {
    font-size: 14px;
    font-weight: 800;
    margin-bottom: 2px;
  }
  .clock-card .tz-label {
    font-size: 11px;
    color: var(--muted);
    font-weight: 600;
    margin-bottom: 14px;
  }
  .clock-face {
    width: 110px;
    height: 110px;
    margin: 0 auto 14px;
    border-radius: 50%;
    border: 2px solid var(--line-strong);
    position: relative;
    background: white;
  }
  .clock-face .marker {
    position: absolute;
    width: 2px;
    height: 6px;
    background: #d1d5db;
    top: 4px;
    left: 50%;
    transform-origin: 50% 51px;
  }
  .clock-face .marker.q { height: 10px; background: #6b7280; top: 2px; }
  .clock-face .hand {
    position: absolute;
    bottom: 50%;
    left: 50%;
    transform-origin: bottom center;
    border-radius: 2px;
  }
  .clock-face .hand.hour {
    width: 3px;
    height: 28px;
    background: var(--ink);
    margin-left: -1.5px;
  }
  .clock-face .hand.minute {
    width: 2px;
    height: 38px;
    background: #6b7280;
    margin-left: -1px;
  }
  .clock-face .hand.second {
    width: 1px;
    height: 42px;
    background: #ef4444;
    margin-left: -0.5px;
  }
  .clock-face .center-dot {
    position: absolute;
    width: 6px;
    height: 6px;
    background: var(--ink);
    border-radius: 50%;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 5;
  }
  .clock-time {
    font-size: 28px;
    font-weight: 800;
    letter-spacing: -0.04em;
    font-variant-numeric: tabular-nums;
  }
  .clock-date {
    font-size: 12px;
    color: var(--muted);
    margin-top: 2px;
  }
  .clock-people {
    margin-top: 12px;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    justify-content: center;
  }
  .person-chip {
    font-size: 11px;
    font-weight: 600;
    padding: 3px 10px;
    border-radius: 20px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .person-chip.team {
    background: #dbeafe;
    color: #1e40af;
  }
  .person-chip.customer {
    background: #fef3c7;
    color: #92400e;
  }
  .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    display: inline-block;
  }
  .status-dot.online { background: #22c55e; }
  .status-dot.offline { background: #d1d5db; }
  .status-dot.sleeping { background: #a78bfa; }
  .section-label {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--muted);
    margin: 32px 0 12px;
  }
  .legend {
    display: flex;
    gap: 16px;
    margin-top: 24px;
    justify-content: center;
    flex-wrap: wrap;
  }
  .legend-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: var(--muted);
    font-weight: 600;
  }
</style>
</head>
<body>
  <div class="frame">
    <div class="page-head">
      <div class="page-copy">
        <div class="eyebrow">World Clocks</div>
        <h1>Team &amp; Customers</h1>
        <p>Live clocks for every timezone where our team and key customers operate. Check before you ping.</p>
      </div>
      <div class="control-cluster">
        <div class="action-chip accent">\u23F0 Live</div>
      </div>
    </div>

    <div class="legend">
      <div class="legend-item"><span class="status-dot online"></span> Online</div>
      <div class="legend-item"><span class="status-dot offline"></span> Offline</div>
      <div class="legend-item"><span class="status-dot sleeping"></span> Likely asleep</div>
      <div class="legend-item"><span class="person-chip team" style="padding:2px 6px;font-size:10px">Team</span></div>
      <div class="legend-item"><span class="person-chip customer" style="padding:2px 6px;font-size:10px">Customer</span></div>
    </div>

    <div class="section-label">\uD83C\uDF0E Americas</div>
    <div class="clocks-grid" id="americas"></div>

    <div class="section-label">\uD83C\uDF0D Europe &amp; Africa</div>
    <div class="clocks-grid" id="europe"></div>

    <div class="section-label">\uD83C\uDF0F Asia &amp; Pacific</div>
    <div class="clocks-grid" id="asiapac"></div>
  </div>

  <script>
    const zones = [
      { city: 'San Francisco', tz: 'America/Los_Angeles', label: 'PST / UTC-8', region: 'americas', people: [
        { name: 'Brina', type: 'team' }, { name: 'Ben', type: 'team' }, { name: 'Stripe', type: 'customer' }
      ]},
      { city: 'New York', tz: 'America/New_York', label: 'EST / UTC-5', region: 'americas', people: [
        { name: 'Jordan', type: 'team' }, { name: 'Acme Corp', type: 'customer' }
      ]},
      { city: 'S\u00E3o Paulo', tz: 'America/Sao_Paulo', label: 'BRT / UTC-3', region: 'americas', people: [
        { name: 'Nubank', type: 'customer' }
      ]},
      { city: 'London', tz: 'Europe/London', label: 'GMT / UTC+0', region: 'europe', people: [
        { name: 'Alex', type: 'team' }, { name: 'Revolut', type: 'customer' }
      ]},
      { city: 'Berlin', tz: 'Europe/Berlin', label: 'CET / UTC+1', region: 'europe', people: [
        { name: 'Sam', type: 'team' }
      ]},
      { city: 'Dubai', tz: 'Asia/Dubai', label: 'GST / UTC+4', region: 'europe', people: [
        { name: 'Careem', type: 'customer' }
      ]},
      { city: 'Tokyo', tz: 'Asia/Tokyo', label: 'JST / UTC+9', region: 'asiapac', people: [
        { name: 'Tanaka', type: 'customer' }, { name: 'Sony', type: 'customer' }
      ]},
      { city: 'Sydney', tz: 'Australia/Sydney', label: 'AEDT / UTC+11', region: 'asiapac', people: [
        { name: 'Canva', type: 'customer' }, { name: 'Martin', type: 'team' }
      ]},
      { city: 'Singapore', tz: 'Asia/Singapore', label: 'SGT / UTC+8', region: 'asiapac', people: [
        { name: 'Grab', type: 'customer' }
      ]},
    ];

    function getStatus(hour) {
      if (hour >= 9 && hour < 18) return 'online';
      if (hour >= 23 || hour < 6) return 'sleeping';
      return 'offline';
    }

    function buildClockCard(zone) {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat('en-US', { timeZone: zone.tz, hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true });
      const dateFormatter = new Intl.DateTimeFormat('en-US', { timeZone: zone.tz, weekday: 'short', month: 'short', day: 'numeric' });
      const hourFormatter = new Intl.DateTimeFormat('en-US', { timeZone: zone.tz, hour: 'numeric', hour12: false });
      const minFormatter = new Intl.DateTimeFormat('en-US', { timeZone: zone.tz, minute: 'numeric' });
      const secFormatter = new Intl.DateTimeFormat('en-US', { timeZone: zone.tz, second: 'numeric' });

      const h = parseInt(hourFormatter.format(now));
      const m = parseInt(minFormatter.format(now));
      const s = parseInt(secFormatter.format(now));

      const hourDeg = ((h % 12) + m / 60) * 30;
      const minDeg = (m + s / 60) * 6;
      const secDeg = s * 6;

      const status = getStatus(h);

      let markers = '';
      for (let i = 0; i < 12; i++) {
        const isQ = i % 3 === 0;
        markers += '<div class="marker' + (isQ ? ' q' : '') + '" style="transform:translateX(-50%) rotate(' + (i * 30) + 'deg)"></div>';
      }

      const people = zone.people.map(p =>
        '<span class="person-chip ' + p.type + '"><span class="status-dot ' + status + '"></span>' + p.name + '</span>'
      ).join('');

      return '<div class="clock-card">' +
        '<div class="city">' + zone.city + '</div>' +
        '<div class="tz-label">' + zone.label + '</div>' +
        '<div class="clock-face">' +
          markers +
          '<div class="hand hour" style="transform:rotate(' + hourDeg + 'deg)"></div>' +
          '<div class="hand minute" style="transform:rotate(' + minDeg + 'deg)"></div>' +
          '<div class="hand second" style="transform:rotate(' + secDeg + 'deg)"></div>' +
          '<div class="center-dot"></div>' +
        '</div>' +
        '<div class="clock-time">' + formatter.format(now) + '</div>' +
        '<div class="clock-date">' + dateFormatter.format(now) + '</div>' +
        '<div class="clock-people">' + people + '</div>' +
      '</div>';
    }

    function render() {
      const regions = { americas: '', europe: '', asiapac: '' };
      zones.forEach(z => { regions[z.region] += buildClockCard(z); });
      document.getElementById('americas').innerHTML = regions.americas;
      document.getElementById('europe').innerHTML = regions.europe;
      document.getElementById('asiapac').innerHTML = regions.asiapac;
    }

    render();
    setInterval(render, 1000);
  </script>
</body>
</html>`;

const PROTOTYPE_DEAL_ROOM_V0_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  ${PROTOTYPE_SHARED_STYLES}
  .hero {
    display: flex;
    flex-direction: column;
    gap: 18px;
    align-items: start;
  }
  .summary-card {
    padding: 24px;
    max-width: 260px;
  }
  .summary-card .big {
    font-size: 52px;
    line-height: 1;
    letter-spacing: -0.06em;
    font-weight: 800;
  }
  .summary-card .sub {
    margin-top: 8px;
    color: var(--muted);
    font-size: 14px;
    font-weight: 700;
  }
  .detail-panel {
    padding: 22px;
    width: 100%;
  }
  .tabs {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin-top: 18px;
  }
  .tab {
    height: 40px;
    border-radius: 10px;
    background: white;
    border: 1px solid #ececec;
    display: grid;
    place-items: center;
    font-size: 14px;
    font-weight: 700;
  }
  .tab.active {
    background: var(--accent);
    border-color: transparent;
  }
  .metrics {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    margin-top: 18px;
  }
  .metric {
    padding: 18px 20px;
    border-radius: 12px;
    background: white;
    border: 1px solid #ececec;
  }
  .metric .label {
    color: var(--muted);
    font-size: 13px;
    font-weight: 700;
  }
  .metric .value {
    margin-top: 8px;
    font-size: 34px;
    line-height: 1;
    font-weight: 800;
  }
  @media (max-width: 900px) {
    .summary-card { max-width: none; width: 100%; }
    .metrics { grid-template-columns: 1fr; }
  }
</style>
</head>
<body>
  <div class="frame">
    <div class="page-head">
      <div class="page-copy">
        <div class="eyebrow">Deal room</div>
        <h1>Acme Corp</h1>
        <p>The investor channel now matches the same panel system: left summary, segmented nav, and yellow-highlighted primary state.</p>
      </div>
      <div class="control-cluster">
        <div class="action-chip accent">Due diligence</div>
      </div>
    </div>

    <div class="hero">
      <div class="summary-card">
        <div class="big">$48M</div>
        <div class="sub">pre-money valuation</div>
      </div>

      <div class="detail-panel surface-soft">
        <div class="eyebrow">Deal room</div>
        <div class="tabs">
          <div class="tab active">Overview</div>
          <div class="tab">Documents</div>
          <div class="tab">Questions</div>
        </div>

        <div class="metrics">
          <div class="metric"><div class="label">Revenue (ARR)</div><div class="value">$3.2M</div></div>
          <div class="metric"><div class="label">Runway</div><div class="value">18 mo</div></div>
          <div class="metric"><div class="label">Employees</div><div class="value">34</div></div>
          <div class="metric"><div class="label">Growth (MoM)</div><div class="value">+22%</div></div>
          <div class="metric"><div class="label">Lead investor</div><div class="value">Sequoia</div></div>
          <div class="metric"><div class="label">NPS score</div><div class="value">72</div></div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;

// ============================================================
// BOOK CLUB
// ============================================================
const PROTOTYPE_BOOK_CLUB_V0_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  ${PROTOTYPE_SHARED_STYLES}

  .reading-now {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
  }
  .book-card {
    padding: 22px;
    display: flex;
    gap: 18px;
    align-items: flex-start;
  }
  .book-cover {
    width: 90px;
    height: 132px;
    border-radius: 8px;
    flex-shrink: 0;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding: 10px 8px;
    font-size: 11px;
    font-weight: 800;
    color: white;
    text-shadow: 0 1px 3px rgba(0,0,0,0.4);
    line-height: 1.2;
    text-align: center;
    position: relative;
    overflow: hidden;
  }
  .book-cover::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.45) 100%);
  }
  .book-cover span {
    position: relative;
    z-index: 1;
  }
  .cover-purple { background: linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%); }
  .cover-teal { background: linear-gradient(135deg, #0d9488 0%, #0e7490 100%); }
  .cover-amber { background: linear-gradient(135deg, #d97706 0%, #b45309 100%); }
  .cover-rose { background: linear-gradient(135deg, #e11d48 0%, #be123c 100%); }
  .cover-slate { background: linear-gradient(135deg, #475569 0%, #334155 100%); }
  .book-info {
    flex: 1;
    min-width: 0;
  }
  .book-title {
    font-size: 17px;
    font-weight: 800;
    letter-spacing: -0.02em;
    margin-bottom: 2px;
  }
  .book-author {
    font-size: 13px;
    color: var(--muted);
    font-weight: 600;
    margin-bottom: 12px;
  }
  .progress-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 6px;
  }
  .progress-bar {
    flex: 1;
    height: 8px;
    border-radius: 999px;
    background: #e8ebee;
    overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    border-radius: 999px;
    background: var(--accent);
    transition: width 0.6s ease;
  }
  .progress-pct {
    font-size: 12px;
    font-weight: 800;
    color: var(--muted);
    min-width: 32px;
    text-align: right;
  }
  .chapter-label {
    font-size: 12px;
    color: var(--muted);
    font-weight: 600;
  }
  .readers-row {
    display: flex;
    gap: 4px;
    margin-top: 10px;
  }
  .reader-dot {
    height: 26px;
    border-radius: 999px;
    display: inline-flex;
    align-items: center;
    padding: 0 10px;
    font-size: 11px;
    font-weight: 700;
    color: white;
    white-space: nowrap;
  }

  /* Comments / Highlights section */
  .highlights-section {
    margin-top: 8px;
  }
  .highlight-card {
    padding: 16px 18px;
    margin-bottom: 10px;
    border-left: 3px solid var(--accent);
  }
  .highlight-quote {
    font-size: 14px;
    font-style: italic;
    color: var(--ink);
    line-height: 1.6;
    margin-bottom: 8px;
  }
  .highlight-meta {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: var(--muted);
    font-weight: 600;
  }
  .highlight-avatar {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-size: 9px;
    font-weight: 800;
    color: white;
  }
  .highlight-reactions {
    display: flex;
    gap: 6px;
    margin-top: 8px;
  }
  .highlight-reaction {
    font-size: 12px;
    background: #f3f4f6;
    border: 1px solid #e5e7eb;
    border-radius: 999px;
    padding: 2px 8px;
    cursor: default;
  }

  /* Past reads */
  .past-reads {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 12px;
  }
  .past-book {
    padding: 16px;
    display: flex;
    gap: 12px;
    align-items: center;
  }
  .past-cover {
    width: 48px;
    height: 70px;
    border-radius: 6px;
    flex-shrink: 0;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding: 4px;
    font-size: 8px;
    font-weight: 800;
    color: white;
    text-shadow: 0 1px 2px rgba(0,0,0,0.3);
    text-align: center;
    line-height: 1.1;
    position: relative;
    overflow: hidden;
  }
  .past-cover::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.4) 100%);
  }
  .past-cover span {
    position: relative;
    z-index: 1;
  }
  .past-info .book-title {
    font-size: 14px;
  }
  .past-info .book-author {
    font-size: 12px;
    margin-bottom: 4px;
  }
  .past-rating {
    font-size: 12px;
    color: var(--muted);
    font-weight: 700;
  }
  .completed-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 11px;
    font-weight: 700;
    color: #059669;
    background: #ecfdf5;
    padding: 2px 8px;
    border-radius: 6px;
  }

  @media (max-width: 900px) {
    .reading-now { grid-template-columns: 1fr; }
    .past-reads { grid-template-columns: 1fr; }
  }
</style>
</head>
<body>
  <div class="frame">
    <div class="page-head">
      <div class="page-copy">
        <div class="eyebrow">Book club</div>
        <h1>Team Reading Room</h1>
        <p>Track what we're reading, share highlights, and keep the discussion going between syncs.</p>
      </div>
      <div class="control-cluster">
        <div class="action-chip accent">7 readers</div>
        <div class="action-chip">Suggest a book</div>
      </div>
    </div>

    <div class="section-title">Currently reading</div>
    <div class="reading-now">
      <div class="book-card surface">
        <div class="book-cover cover-purple"><span>The Dispossessed</span></div>
        <div class="book-info">
          <div class="book-title">The Dispossessed</div>
          <div class="book-author">Ursula K. Le Guin</div>
          <div class="chapter-label">Chapter 8 of 13</div>
          <div class="progress-row">
            <div class="progress-bar"><div class="progress-fill" style="width:62%"></div></div>
            <div class="progress-pct">62%</div>
          </div>
          <div class="readers-row">
            <div class="reader-dot" style="background:#9ca3af">Brina</div>
            <div class="reader-dot" style="background:#94a3b8">Alex</div>
            <div class="reader-dot" style="background:#a1a1aa">Ben</div>
            <div class="reader-dot" style="background:#9ca3af">Sam</div>
            <div class="reader-dot" style="background:#a1a1aa">Jordan</div>
          </div>
        </div>
      </div>

      <div class="book-card surface">
        <div class="book-cover cover-teal"><span>Thinking in Systems</span></div>
        <div class="book-info">
          <div class="book-title">Thinking in Systems</div>
          <div class="book-author">Donella H. Meadows</div>
          <div class="chapter-label">Chapter 6 of 8</div>
          <div class="progress-row">
            <div class="progress-bar"><div class="progress-fill" style="width:75%"></div></div>
            <div class="progress-pct">75%</div>
          </div>
          <div class="readers-row">
            <div class="reader-dot" style="background:#9ca3af">Sam</div>
            <div class="reader-dot" style="background:#9ca3af">Brina</div>
            <div class="reader-dot" style="background:#94a3b8">Alex</div>
          </div>
        </div>
      </div>
    </div>

    <div class="section-title">Highlights &amp; discussion</div>
    <div class="highlights-section">
      <div class="highlight-card surface">
        <div class="highlight-quote">"You cannot buy the revolution. You cannot make the revolution. You can only be the revolution. It is in your spirit, or it is nowhere."</div>
        <div class="highlight-meta">
          <div class="highlight-avatar" style="background:#9ca3af">B</div>
          <span>Brina</span>
          <span>&middot;</span>
          <span>Ch. 8, The Dispossessed</span>
          <span>&middot;</span>
          <span>Yesterday</span>
        </div>
        <div class="highlight-reactions">
          <span class="highlight-reaction">&hearts;&#xFE0F; 4</span>
          <span class="highlight-reaction">&#x1F4D6; 2</span>
        </div>
      </div>

      <div class="highlight-card surface">
        <div class="highlight-quote">"The iceberg model: what you see above the surface is events, below is patterns, then structures, then mental models."</div>
        <div class="highlight-meta">
          <div class="highlight-avatar" style="background:#94a3b8">A</div>
          <span>Alex</span>
          <span>&middot;</span>
          <span>Ch. 5, Thinking in Systems</span>
          <span>&middot;</span>
          <span>3 days ago</span>
        </div>
        <div class="highlight-reactions">
          <span class="highlight-reaction">&#x1F4A1; 3</span>
        </div>
      </div>

      <div class="highlight-card surface">
        <div class="highlight-quote">"The wall. Shevek stared at it. It was real, it enclosed him. The idea of prison was something he could not really believe in."</div>
        <div class="highlight-meta">
          <div class="highlight-avatar" style="background:#a1a1aa">B</div>
          <span>Ben</span>
          <span>&middot;</span>
          <span>Ch. 7, The Dispossessed</span>
          <span>&middot;</span>
          <span>4 days ago</span>
        </div>
        <div class="highlight-reactions">
          <span class="highlight-reaction">&#x2728; 3</span>
          <span class="highlight-reaction">&#x1F914; 1</span>
        </div>
      </div>

      <div class="highlight-card surface">
        <div class="highlight-quote">"Leverage points are places within a complex system where a small shift in one thing can produce big changes in everything else."</div>
        <div class="highlight-meta">
          <div class="highlight-avatar" style="background:#9ca3af">S</div>
          <span>Sam</span>
          <span>&middot;</span>
          <span>Ch. 6, Thinking in Systems</span>
          <span>&middot;</span>
          <span>2 days ago</span>
        </div>
        <div class="highlight-reactions">
          <span class="highlight-reaction">&#x1F4AF; 5</span>
        </div>
      </div>
    </div>

    <div class="section-title">Previously read</div>
    <div class="past-reads">
      <div class="past-book surface">
        <div class="past-cover cover-amber"><span>Inspired</span></div>
        <div class="past-info">
          <div class="book-title">Inspired</div>
          <div class="book-author">Marty Cagan</div>
          <div class="completed-badge">&#x2713; Completed</div>
          <div class="past-rating">&#x2B50; 4.2 avg</div>
        </div>
      </div>

      <div class="past-book surface">
        <div class="past-cover cover-rose"><span>Staff Engineer</span></div>
        <div class="past-info">
          <div class="book-title">Staff Engineer</div>
          <div class="book-author">Will Larson</div>
          <div class="completed-badge">&#x2713; Completed</div>
          <div class="past-rating">&#x2B50; 4.5 avg</div>
        </div>
      </div>

      <div class="past-book surface">
        <div class="past-cover cover-slate"><span>The Phoenix Project</span></div>
        <div class="past-info">
          <div class="book-title">The Phoenix Project</div>
          <div class="book-author">Gene Kim</div>
          <div class="completed-badge">&#x2713; Completed</div>
          <div class="past-rating">&#x2B50; 3.8 avg</div>
        </div>
      </div>

      <div class="past-book surface">
        <div class="past-cover cover-purple"><span>Designing Data Apps</span></div>
        <div class="past-info">
          <div class="book-title">Designing Data-Intensive Apps</div>
          <div class="book-author">Martin Kleppmann</div>
          <div class="completed-badge">&#x2713; Completed</div>
          <div class="past-rating">&#x2B50; 4.7 avg</div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;

// ============================================================
// AI NEWS
// ============================================================
const PROTOTYPE_AI_NEWS_V0_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  ${PROTOTYPE_SHARED_STYLES}

  .news-feed {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .news-card {
    display: grid;
    grid-template-columns: 1fr 180px;
    gap: 20px;
    padding: 22px;
    align-items: start;
    transition: all 0.15s;
    cursor: pointer;
  }
  .news-card:hover {
    box-shadow: 0 4px 20px rgba(15,23,42,0.08);
    transform: translateY(-1px);
  }
  .news-source {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 6px;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .news-source .source-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
  }
  .news-title {
    font-size: 19px;
    font-weight: 800;
    letter-spacing: -0.02em;
    line-height: 1.3;
    margin-bottom: 8px;
    color: var(--ink);
  }
  .news-excerpt {
    font-size: 14px;
    color: var(--muted);
    line-height: 1.55;
    margin-bottom: 10px;
  }
  .news-meta {
    display: flex;
    gap: 12px;
    align-items: center;
    font-size: 12px;
    color: var(--muted);
    font-weight: 600;
  }
  .news-tag {
    display: inline-flex;
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 11px;
    font-weight: 700;
  }
  .tag-models { background: #dbeafe; color: #1e40af; }
  .tag-research { background: #f0fdf4; color: #166534; }
  .tag-tools { background: #fdf4ff; color: #7e22ce; }
  .tag-infra { background: #fefce8; color: #854d0e; }
  .tag-funding { background: #ffe2dd; color: #93370d; }
  .news-thumb {
    width: 180px;
    height: 120px;
    border-radius: 12px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 40px;
  }
  .news-featured {
    grid-template-columns: 1fr;
    position: relative;
    overflow: hidden;
  }
  .news-featured .news-hero-bg {
    height: 180px;
    margin: -22px -22px 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 60px;
  }
  .news-reactions {
    display: flex;
    gap: 6px;
    margin-top: 6px;
  }
  .news-reaction {
    font-size: 12px;
    background: white;
    border: 1px solid #e5e5e5;
    border-radius: 999px;
    padding: 2px 8px;
  }
  .trending-bar {
    display: flex;
    gap: 8px;
    margin-bottom: 20px;
    flex-wrap: wrap;
  }
  .trending-pill {
    padding: 6px 14px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 700;
    background: white;
    border: 1px solid #ebebeb;
    color: var(--muted);
  }
  .trending-pill.hot {
    background: #fef2f2;
    border-color: #fecaca;
    color: #dc2626;
  }
  @media (max-width: 700px) {
    .news-card { grid-template-columns: 1fr; }
    .news-thumb { width: 100%; height: 140px; }
  }
</style>
</head>
<body>
  <div class="frame">
    <div class="page-head">
      <div class="page-copy">
        <div class="eyebrow">AI News Feed</div>
        <h1>What's Happening in AI</h1>
        <p>Curated news and research the team is following. React and discuss in the thread.</p>
      </div>
      <div class="control-cluster">
        <div class="action-chip accent">Today</div>
        <div class="action-chip">This week</div>
      </div>
    </div>

    <div class="trending-bar">
      <div class="trending-pill hot">\uD83D\uDD25 GPT-5 pricing</div>
      <div class="trending-pill">Claude 4.5</div>
      <div class="trending-pill">Open-source agents</div>
      <div class="trending-pill">Reasoning models</div>
      <div class="trending-pill">AI regulation</div>
    </div>

    <div class="news-feed">

      <div class="news-card surface">
        <div>
          <div class="news-source"><span class="source-dot" style="background:#7c3aed"></span> The Verge &middot; 2 hours ago</div>
          <div class="news-title">OpenAI announces GPT-5 with new pricing tiers and reasoning mode</div>
          <div class="news-excerpt">The latest model brings major cost reductions \u2014 40% cheaper on input tokens \u2014 and a new multi-step reasoning mode that outperforms o1 on complex tasks. Enterprise API customers get early access starting today.</div>
          <div class="news-meta">
            <span class="news-tag tag-models">Models</span>
            <span class="news-tag tag-funding">Pricing</span>
            <span>8 min read</span>
          </div>
          <div class="news-reactions">
            <span class="news-reaction">\uD83D\uDD25 12</span>
            <span class="news-reaction">\uD83D\uDCB0 8</span>
            <span class="news-reaction">\uD83D\uDCAC 5</span>
          </div>
        </div>
        <div class="news-thumb" style="background:linear-gradient(135deg,#4f46e5,#7c3aed);">\uD83E\uDD16</div>
      </div>

      <div class="news-card surface">
        <div>
          <div class="news-source"><span class="source-dot" style="background:#059669"></span> Anthropic Blog &middot; 5 hours ago</div>
          <div class="news-title">Claude 4.5 sets new benchmarks for code generation and analysis</div>
          <div class="news-excerpt">An 18-point jump on HumanEval and significantly improved performance on real-world software engineering tasks. Extended context now handles 1M+ token inputs reliably.</div>
          <div class="news-meta">
            <span class="news-tag tag-models">Models</span>
            <span class="news-tag tag-research">Research</span>
            <span>5 min read</span>
          </div>
          <div class="news-reactions">
            <span class="news-reaction">\uD83E\uDDE0 9</span>
            <span class="news-reaction">\uD83D\uDE80 6</span>
          </div>
        </div>
        <div class="news-thumb" style="background:linear-gradient(135deg,#d4a373,#e9c46a);">\u2728</div>
      </div>

      <div class="news-card surface">
        <div>
          <div class="news-source"><span class="source-dot" style="background:#2563eb"></span> Google DeepMind &middot; 8 hours ago</div>
          <div class="news-title">ReAct + Memory: a new pattern for persistent tool-use agents</div>
          <div class="news-excerpt">New research shows that combining ReAct prompting with long-term memory retrieval enables agents to maintain context across multi-session workflows.</div>
          <div class="news-meta">
            <span class="news-tag tag-research">Research</span>
            <span class="news-tag tag-tools">Agents</span>
            <span>12 min read</span>
          </div>
          <div class="news-reactions">
            <span class="news-reaction">\uD83E\uDDE0 7</span>
            <span class="news-reaction">\uD83D\uDCDA 4</span>
          </div>
        </div>
        <div class="news-thumb" style="background:linear-gradient(135deg,#0ea5e9,#2563eb);">\uD83E\uDDE0</div>
      </div>

      <div class="news-card surface">
        <div>
          <div class="news-source"><span class="source-dot" style="background:#dc2626"></span> TechCrunch &middot; 12 hours ago</div>
          <div class="news-title">Karpathy: "Fine-tuning is overrated for 90% of production use cases"</div>
          <div class="news-excerpt">In a viral thread, Andrej Karpathy argues that better prompting combined with RAG beats fine-tuning in most real-world scenarios. The AI community is divided.</div>
          <div class="news-meta">
            <span class="news-tag tag-tools">Tools</span>
            <span class="news-tag tag-infra">Infra</span>
            <span>4 min read</span>
          </div>
          <div class="news-reactions">
            <span class="news-reaction">\uD83D\uDCA1 11</span>
            <span class="news-reaction">\uD83E\uDD14 6</span>
          </div>
        </div>
        <div class="news-thumb" style="background:linear-gradient(135deg,#f59e0b,#dc2626);">\uD83D\uDCA1</div>
      </div>

      <div class="news-card surface">
        <div>
          <div class="news-source"><span class="source-dot" style="background:#059669"></span> ArXiv &middot; Yesterday</div>
          <div class="news-title">Scaling laws for inference-time compute: when to think longer</div>
          <div class="news-excerpt">Researchers show that allocating more compute at inference time follows predictable scaling laws. Smaller models with more thinking time can match larger models.</div>
          <div class="news-meta">
            <span class="news-tag tag-research">Research</span>
            <span>15 min read</span>
          </div>
          <div class="news-reactions">
            <span class="news-reaction">\uD83D\uDCCA 5</span>
          </div>
        </div>
        <div class="news-thumb" style="background:linear-gradient(135deg,#10b981,#047857);">\uD83D\uDCCA</div>
      </div>

      <div class="news-card surface">
        <div>
          <div class="news-source"><span class="source-dot" style="background:#7c3aed"></span> Hacker News &middot; Yesterday</div>
          <div class="news-title">EU AI Act enforcement begins: what startups need to know now</div>
          <div class="news-excerpt">The first enforcement deadline is here. High-risk AI systems must now comply with transparency and documentation requirements.</div>
          <div class="news-meta">
            <span class="news-tag tag-infra">Regulation</span>
            <span>7 min read</span>
          </div>
          <div class="news-reactions">
            <span class="news-reaction">\u26A0\uFE0F 8</span>
            <span class="news-reaction">\uD83D\uDCDD 3</span>
          </div>
        </div>
        <div class="news-thumb" style="background:linear-gradient(135deg,#64748b,#334155);">\u2696\uFE0F</div>
      </div>

    </div>
  </div>
</body>
</html>`;

// ============================================================
// GTM CHECKLIST
// ============================================================
const PROTOTYPE_GTM_CHECKLIST_V0_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  ${PROTOTYPE_CAREERS_STYLES}
  .checklist-progress {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 28px;
  }
  .progress-bar-wrap {
    flex: 1;
    height: 8px;
    border-radius: 999px;
    background: #e9e9e7;
    overflow: hidden;
  }
  .progress-bar-fill {
    height: 100%;
    border-radius: 999px;
    background: #2ecc71;
  }
  .progress-label {
    font-size: 13px;
    font-weight: 700;
    color: #787774;
    white-space: nowrap;
  }
  .checklist-section {
    margin-bottom: 28px;
  }
  .checklist-section-header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 10px;
  }
  .checklist-section-header h3 {
    font-size: 18px;
    font-weight: 700;
    color: #37352f;
  }
  .section-count {
    font-size: 12px;
    font-weight: 600;
    color: #787774;
    background: #f1f1ef;
    padding: 2px 8px;
    border-radius: 4px;
  }
  .checklist-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 0;
    border-bottom: 1px solid #f1f1ef;
    font-size: 15px;
    color: #37352f;
    line-height: 1.5;
  }
  .checklist-item:last-child { border-bottom: none; }
  .check-box {
    width: 18px;
    height: 18px;
    border-radius: 3px;
    border: 2px solid #d3d1cb;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .check-box.checked {
    background: #2ecc71;
    border-color: #2ecc71;
    color: white;
    font-size: 11px;
  }
  .checklist-item.done .item-text {
    text-decoration: line-through;
    color: #b4b4b0;
  }
  .item-text { flex: 1; min-width: 0; }
  .item-owner {
    font-size: 12px;
    font-weight: 600;
    color: #787774;
    flex-shrink: 0;
  }
  .item-priority {
    font-size: 11px;
    font-weight: 700;
    padding: 1px 6px;
    border-radius: 3px;
    flex-shrink: 0;
  }
  .priority-high { background: #ffe2dd; color: #93370d; }
  .priority-med { background: #fdecc8; color: #9a6700; }
  .priority-low { background: #d3e5ef; color: #24548f; }
</style>
</head>
<body>
<div class="notion-page">
  <div class="notion-icon">\uD83D\uDE80</div>
  <div class="notion-title">v3 Launch \u2014 GTM Checklist</div>
  <div class="notion-subtitle">Everything that needs to happen before, during, and after the v3 launch.</div>

  <div class="checklist-section">
    <div class="checklist-section-header"><h3>Pre-launch</h3><span class="section-count">7 / 9</span></div>
    <div class="checklist-item done"><div class="check-box checked">\u2713</div><div class="item-text">Feature freeze \u2014 all v3 PRs merged</div><span class="item-owner">Ben</span><span class="item-priority priority-high">High</span></div>
    <div class="checklist-item done"><div class="check-box checked">\u2713</div><div class="item-text">QA pass on staging environment</div><span class="item-owner">Alex</span><span class="item-priority priority-high">High</span></div>
    <div class="checklist-item done"><div class="check-box checked">\u2713</div><div class="item-text">Load testing \u2014 confirm 3x peak capacity</div><span class="item-owner">Ben</span><span class="item-priority priority-high">High</span></div>
    <div class="checklist-item done"><div class="check-box checked">\u2713</div><div class="item-text">API docs updated and published</div><span class="item-owner">Alex</span><span class="item-priority priority-med">Med</span></div>
    <div class="checklist-item done"><div class="check-box checked">\u2713</div><div class="item-text">Changelog draft reviewed by team</div><span class="item-owner">Brina</span><span class="item-priority priority-med">Med</span></div>
    <div class="checklist-item done"><div class="check-box checked">\u2713</div><div class="item-text">Migration scripts tested on staging</div><span class="item-owner">Sam</span><span class="item-priority priority-high">High</span></div>
    <div class="checklist-item done"><div class="check-box checked">\u2713</div><div class="item-text">Rollback plan documented</div><span class="item-owner">Ben</span><span class="item-priority priority-med">Med</span></div>
    <div class="checklist-item"><div class="check-box"></div><div class="item-text">Blog post approved by marketing</div><span class="item-owner">Sam</span><span class="item-priority priority-med">Med</span></div>
    <div class="checklist-item"><div class="check-box"></div><div class="item-text">Email drip sequence finalized</div><span class="item-owner">Jordan</span><span class="item-priority priority-low">Low</span></div>
  </div>

  <hr class="notion-divider">

  <div class="checklist-section">
    <div class="checklist-section-header"><h3>Launch day</h3><span class="section-count">2 / 5</span></div>
    <div class="checklist-item done"><div class="check-box checked">\u2713</div><div class="item-text">Deploy to production (blue-green)</div><span class="item-owner">Ben</span><span class="item-priority priority-high">High</span></div>
    <div class="checklist-item done"><div class="check-box checked">\u2713</div><div class="item-text">Smoke test critical paths post-deploy</div><span class="item-owner">Alex</span><span class="item-priority priority-high">High</span></div>
    <div class="checklist-item"><div class="check-box"></div><div class="item-text">Publish blog post and changelog</div><span class="item-owner">Sam</span><span class="item-priority priority-high">High</span></div>
    <div class="checklist-item"><div class="check-box"></div><div class="item-text">Send launch email to customers</div><span class="item-owner">Jordan</span><span class="item-priority priority-med">Med</span></div>
    <div class="checklist-item"><div class="check-box"></div><div class="item-text">Post on Twitter/LinkedIn/HN</div><span class="item-owner">Brina</span><span class="item-priority priority-med">Med</span></div>
  </div>

  <hr class="notion-divider">

  <div class="checklist-section">
    <div class="checklist-section-header"><h3>Post-launch</h3><span class="section-count">2 / 5</span></div>
    <div class="checklist-item done"><div class="check-box checked">\u2713</div><div class="item-text">Monitor error rates for 24h</div><span class="item-owner">Ben</span><span class="item-priority priority-high">High</span></div>
    <div class="checklist-item done"><div class="check-box checked">\u2713</div><div class="item-text">Set up customer feedback channel</div><span class="item-owner">Brina</span><span class="item-priority priority-med">Med</span></div>
    <div class="checklist-item"><div class="check-box"></div><div class="item-text">Collect and triage first 48h of feedback</div><span class="item-owner">Alex</span><span class="item-priority priority-med">Med</span></div>
    <div class="checklist-item"><div class="check-box"></div><div class="item-text">Ship hotfix if any P0 issues found</div><span class="item-owner">Ben</span><span class="item-priority priority-high">High</span></div>
    <div class="checklist-item"><div class="check-box"></div><div class="item-text">Launch retro with full team</div><span class="item-owner">Brina</span><span class="item-priority priority-low">Low</span></div>
  </div>

</div>
</body>
</html>`;

// ============================================================
// REBRAND Q2 — PROJECT HUB
// ============================================================
const PROTOTYPE_REBRAND_V0_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  ${PROTOTYPE_CAREERS_STYLES}

  .hub-status-row {
    display: flex;
    gap: 10px;
    margin-bottom: 24px;
    flex-wrap: wrap;
  }
  .hub-stat {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
    background: white;
    border: 1px solid #e9e9e7;
    border-radius: 8px;
    font-size: 13px;
    color: #37352f;
  }
  .hub-stat .stat-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }
  .hub-stat strong {
    font-weight: 700;
  }

  .hub-section {
    margin-bottom: 32px;
  }
  .hub-section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }
  .hub-section-header h3 {
    font-size: 18px;
    font-weight: 700;
    color: #37352f;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .hub-section-header .count-badge {
    font-size: 12px;
    font-weight: 600;
    color: #787774;
    background: #f1f1ef;
    padding: 2px 8px;
    border-radius: 4px;
  }

  /* Asset cards */
  .asset-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 12px;
  }
  .asset-card {
    background: white;
    border: 1px solid #e9e9e7;
    border-radius: 8px;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.15s;
  }
  .asset-card:hover {
    box-shadow: 0 4px 16px rgba(0,0,0,0.06);
    transform: translateY(-1px);
  }
  .asset-thumb {
    height: 100px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32px;
  }
  .asset-info {
    padding: 12px;
    border-top: 1px solid #f1f1ef;
  }
  .asset-name {
    font-size: 14px;
    font-weight: 700;
    color: #37352f;
    margin-bottom: 4px;
  }
  .asset-meta {
    font-size: 12px;
    color: #787774;
    display: flex;
    gap: 6px;
    align-items: center;
  }
  .asset-version {
    font-size: 11px;
    font-weight: 700;
    padding: 1px 6px;
    border-radius: 3px;
    background: #dbeddb;
    color: #1a7f37;
  }

  /* Region table */
  .region-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
  }
  .region-table th {
    text-align: left;
    padding: 8px 12px;
    border-bottom: 1px solid #e9e9e7;
    color: #787774;
    font-weight: 500;
    font-size: 13px;
  }
  .region-table td {
    padding: 10px 12px;
    border-bottom: 1px solid #f1f1ef;
    color: #37352f;
    vertical-align: middle;
  }
  .region-table tr:hover td {
    background: #f7f6f3;
  }
  .region-status {
    font-size: 11px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 3px;
  }
  .region-current { background: #dbeddb; color: #1a7f37; }
  .region-outdated { background: #ffe2dd; color: #93370d; }
  .region-review { background: #fdecc8; color: #9a6700; }

  /* Timeline */
  .timeline {
    display: flex;
    flex-direction: column;
    gap: 0;
    position: relative;
    padding-left: 20px;
  }
  .timeline::before {
    content: "";
    position: absolute;
    left: 5px;
    top: 8px;
    bottom: 8px;
    width: 2px;
    background: #e9e9e7;
    border-radius: 1px;
  }
  .timeline-item {
    position: relative;
    padding: 8px 0;
    font-size: 14px;
    color: #37352f;
    line-height: 1.5;
  }
  .timeline-item::before {
    content: "";
    position: absolute;
    left: -20px;
    top: 14px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: white;
    border: 2px solid #d3d1cb;
  }
  .timeline-item.done::before {
    background: #2ecc71;
    border-color: #2ecc71;
  }
  .timeline-date {
    font-size: 12px;
    color: #787774;
    font-weight: 600;
  }
  .timeline-text {
    margin-top: 2px;
  }
  .timeline-text strong {
    font-weight: 700;
  }

  /* Feedback strip */
  .feedback-strip {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .fb-item {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    padding: 10px 14px;
    background: white;
    border: 1px solid #e9e9e7;
    border-radius: 8px;
    font-size: 14px;
    line-height: 1.5;
  }
  .fb-avatar {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: #e9e9e7;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 800;
    color: white;
    flex-shrink: 0;
  }
  .fb-content { flex: 1; }
  .fb-author {
    font-weight: 700;
    font-size: 13px;
    color: #37352f;
  }
  .fb-text {
    color: #37352f;
    margin-top: 2px;
  }
  .fb-where {
    font-size: 12px;
    color: #787774;
    margin-top: 4px;
  }
</style>
</head>
<body>
<div class="notion-page">
  <div class="notion-title">Branding</div>
  <div class="notion-subtitle">One channel for the entire rebrand. Assets, feedback, regional versions, and timeline \u2014 no more hunting across Notion, Figma, Slides, and Slack.</div>

  <div class="hub-status-row">
    <div class="hub-stat"><span class="stat-dot" style="background:#2ecc71"></span> <strong>12</strong> assets</div>
    <div class="hub-stat"><span class="stat-dot" style="background:#f59e0b"></span> <strong>3</strong> pending review</div>
    <div class="hub-stat"><span class="stat-dot" style="background:#3b82f6"></span> <strong>4</strong> regions</div>
    <div class="hub-stat"><span class="stat-dot" style="background:#8b5cf6"></span> <strong>6</strong> team members</div>
    <div class="hub-stat"><span class="stat-dot" style="background:#ef4444"></span> <strong>2</strong> outdated decks</div>
  </div>

  <div class="hub-section">
    <div class="hub-section-header">
      <h3>\uD83D\uDCC1 Brand Assets <span class="count-badge">12 files</span></h3>
    </div>
    <div class="asset-grid">
      <div class="asset-card">
        <div class="asset-thumb" style="background:linear-gradient(135deg,#6366f1,#8b5cf6);">\uD83C\uDFA8</div>
        <div class="asset-info">
          <div class="asset-name">Brand Guidelines</div>
          <div class="asset-meta"><span class="asset-version">v3</span> Figma &middot; Alex</div>
        </div>
      </div>
      <div class="asset-card">
        <div class="asset-thumb" style="background:linear-gradient(135deg,#f59e0b,#d97706);">\uD83D\uDCCA</div>
        <div class="asset-info">
          <div class="asset-name">Investor Deck</div>
          <div class="asset-meta"><span class="asset-version">v5</span> Slides &middot; Brina</div>
        </div>
      </div>
      <div class="asset-card">
        <div class="asset-thumb" style="background:linear-gradient(135deg,#10b981,#059669);">\uD83D\uDCC4</div>
        <div class="asset-info">
          <div class="asset-name">Sales Deck (Master)</div>
          <div class="asset-meta"><span class="asset-version">v4</span> Slides &middot; Sam</div>
        </div>
      </div>
      <div class="asset-card">
        <div class="asset-thumb" style="background:linear-gradient(135deg,#ec4899,#db2777);">\uD83D\uDDBC\uFE0F</div>
        <div class="asset-info">
          <div class="asset-name">Logo Kit</div>
          <div class="asset-meta"><span class="asset-version">v2</span> Figma &middot; Alex</div>
        </div>
      </div>
      <div class="asset-card">
        <div class="asset-thumb" style="background:linear-gradient(135deg,#0ea5e9,#0284c7);">\uD83C\uDF10</div>
        <div class="asset-info">
          <div class="asset-name">Website Mockups</div>
          <div class="asset-meta"><span class="asset-version">v2</span> Figma &middot; Alex</div>
        </div>
      </div>
      <div class="asset-card">
        <div class="asset-thumb" style="background:linear-gradient(135deg,#64748b,#475569);">\uD83D\uDCDD</div>
        <div class="asset-info">
          <div class="asset-name">Messaging Doc</div>
          <div class="asset-meta"><span class="asset-version">v3</span> Notion &middot; Brina</div>
        </div>
      </div>
    </div>
  </div>

  <hr class="notion-divider">

  <div class="hub-section">
    <div class="hub-section-header">
      <h3>\uD83C\uDF0D Regional Sales Decks <span class="count-badge">4 regions</span></h3>
    </div>
    <table class="region-table">
      <thead><tr><th>Region</th><th>Owner</th><th>Base version</th><th>Status</th><th>Last synced</th></tr></thead>
      <tbody>
        <tr><td><strong>North America</strong></td><td>Sam</td><td>v4</td><td><span class="region-status region-current">Current</span></td><td>Today</td></tr>
        <tr><td><strong>EMEA</strong></td><td>Jordan</td><td>v4</td><td><span class="region-status region-current">Current</span></td><td>Today</td></tr>
        <tr><td><strong>APAC</strong></td><td>Jordan</td><td>v3</td><td><span class="region-status region-outdated">Outdated</span></td><td>3 days ago</td></tr>
        <tr><td><strong>LATAM</strong></td><td>Sam</td><td>v3</td><td><span class="region-status region-outdated">Outdated</span></td><td>5 days ago</td></tr>
      </tbody>
    </table>
    <div class="notion-callout yellow" style="margin-top:12px;">
      <div class="notion-callout-icon">\u26A0\uFE0F</div>
      <div><strong>2 regions are behind.</strong> APAC and LATAM are on v3 \u2014 they\u2019re missing the updated pricing page and new case studies from v4.</div>
    </div>
  </div>

  <hr class="notion-divider">

  <div class="hub-section">
    <div class="hub-section-header">
      <h3>\uD83D\uDDE3\uFE0F Recent Feedback <span class="count-badge">5 notes</span></h3>
    </div>
    <div class="feedback-strip">
      <div class="fb-item">
        <div class="fb-avatar" style="background:#9ca3af;">B</div>
        <div class="fb-content">
          <div class="fb-author">Ben</div>
          <div class="fb-text">The icon grid in the brand guidelines needs more breathing room. Spacing feels cramped at smaller sizes.</div>
          <div class="fb-where">\uD83C\uDFA8 Brand Guidelines &middot; via Talk Through</div>
        </div>
      </div>
      <div class="fb-item">
        <div class="fb-avatar" style="background:#9ca3af;">B</div>
        <div class="fb-content">
          <div class="fb-author">Brina</div>
          <div class="fb-text">Slide 14 of the investor deck \u2014 the market size numbers are from Q3. Update to Q4 actuals before the next board meeting.</div>
          <div class="fb-where">\uD83D\uDCCA Investor Deck &middot; via comment</div>
        </div>
      </div>
      <div class="fb-item">
        <div class="fb-avatar" style="background:#94a3b8;">S</div>
        <div class="fb-content">
          <div class="fb-author">Sam</div>
          <div class="fb-text">Client X asked for a version of the sales deck without the competitor comparison slide. Can we make that a toggle?</div>
          <div class="fb-where">\uD83D\uDCC4 Sales Deck (Master) &middot; via thread</div>
        </div>
      </div>
      <div class="fb-item">
        <div class="fb-avatar" style="background:#94a3b8;">A</div>
        <div class="fb-content">
          <div class="fb-author">Alex</div>
          <div class="fb-text">New logo variants are ready. Added dark mode versions and a simplified mark for small sizes.</div>
          <div class="fb-where">\uD83D\uDDBC\uFE0F Logo Kit &middot; via update</div>
        </div>
      </div>
      <div class="fb-item">
        <div class="fb-avatar" style="background:#a1a1aa;">J</div>
        <div class="fb-content">
          <div class="fb-author">Jordan</div>
          <div class="fb-text">APAC clients prefer the blue hero variant over purple. Updated the regional deck but need sign-off on messaging changes.</div>
          <div class="fb-where">\uD83C\uDF0D APAC Sales Deck &middot; via Talk Through</div>
        </div>
      </div>
    </div>
  </div>

  <hr class="notion-divider">

  <div class="hub-section">
    <div class="hub-section-header">
      <h3>\uD83D\uDCC5 Timeline</h3>
    </div>
    <div class="timeline">
      <div class="timeline-item done">
        <div class="timeline-date">Mar 3</div>
        <div class="timeline-text"><strong>Kick-off</strong> \u2014 Brand direction approved by leadership</div>
      </div>
      <div class="timeline-item done">
        <div class="timeline-date">Mar 7</div>
        <div class="timeline-text"><strong>Logo finalized</strong> \u2014 Primary mark, wordmark, and icon approved</div>
      </div>
      <div class="timeline-item done">
        <div class="timeline-date">Mar 10</div>
        <div class="timeline-text"><strong>Guidelines v1</strong> \u2014 Color, type, spacing, and usage rules published</div>
      </div>
      <div class="timeline-item done">
        <div class="timeline-date">Mar 14</div>
        <div class="timeline-text"><strong>Decks updated</strong> \u2014 Investor and sales master decks on new brand</div>
      </div>
      <div class="timeline-item">
        <div class="timeline-date">Mar 20</div>
        <div class="timeline-text"><strong>Regional sync</strong> \u2014 All regional decks updated to v4</div>
      </div>
      <div class="timeline-item">
        <div class="timeline-date">Mar 24</div>
        <div class="timeline-text"><strong>Website launch</strong> \u2014 New brand goes live on popcorn.ai</div>
      </div>
      <div class="timeline-item">
        <div class="timeline-date">Mar 28</div>
        <div class="timeline-text"><strong>Retro</strong> \u2014 Full team review of rollout</div>
      </div>
    </div>
  </div>
</div>
</body>
</html>`;

// ============================================================
// COMPETITORS
// ============================================================
const PROTOTYPE_COMPETITORS_V0_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  ${PROTOTYPE_CAREERS_STYLES}

  .comp-grid {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .comp-card {
    background: white;
    border: 1px solid #e9e9e7;
    border-radius: 8px;
    overflow: hidden;
  }
  .comp-header {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 18px 20px;
    border-bottom: 1px solid #f1f1ef;
  }
  .comp-logo {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    flex-shrink: 0;
  }
  .comp-header-info { flex: 1; }
  .comp-name {
    font-size: 18px;
    font-weight: 700;
    color: #37352f;
  }
  .comp-tagline {
    font-size: 13px;
    color: #787774;
    margin-top: 1px;
  }
  .comp-status {
    font-size: 11px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 4px;
    flex-shrink: 0;
  }
  .status-watch { background: #fdecc8; color: #9a6700; }
  .status-threat { background: #ffe2dd; color: #93370d; }
  .status-monitor { background: #d3e5ef; color: #24548f; }

  .comp-body {
    padding: 16px 20px;
  }
  .comp-props {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px 24px;
    margin-bottom: 14px;
  }
  .comp-prop {
    display: flex;
    gap: 6px;
    font-size: 13px;
    padding: 5px 0;
    align-items: center;
  }
  .comp-prop-label {
    color: #787774;
    min-width: 80px;
    flex-shrink: 0;
  }
  .comp-prop-value {
    color: #37352f;
    font-weight: 600;
  }
  .comp-prop-value a {
    color: #2563eb;
    text-decoration: none;
  }
  .comp-prop-value a:hover {
    text-decoration: underline;
  }

  .comp-section-label {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #787774;
    margin: 14px 0 8px;
  }

  .comp-news {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .comp-news-item {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    font-size: 13px;
    line-height: 1.45;
    color: #37352f;
    padding: 6px 0;
    border-bottom: 1px solid #f1f1ef;
  }
  .comp-news-item:last-child { border-bottom: none; }
  .comp-news-date {
    font-size: 11px;
    color: #787774;
    white-space: nowrap;
    min-width: 60px;
    flex-shrink: 0;
    margin-top: 1px;
  }
  .comp-news-text a {
    color: #2563eb;
    text-decoration: none;
  }
  .comp-news-text a:hover {
    text-decoration: underline;
  }

  .comp-tags {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    margin-top: 10px;
  }
  .comp-tag {
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 3px;
    background: #f1f1ef;
    color: #787774;
  }

  @media (max-width: 700px) {
    .comp-props { grid-template-columns: 1fr; }
  }
</style>
</head>
<body>
<div class="notion-page">
  <div class="notion-icon">\uD83C\uDFAF</div>
  <div class="notion-title">Competitive Intelligence</div>
  <div class="notion-subtitle">What we know about the companies in our space. Keep this updated as you spot new moves.</div>

  <div class="comp-grid">

    <div class="comp-card">
      <div class="comp-header">
        <div class="comp-logo" style="background:#f3e8ff;">\uD83D\uDFE3</div>
        <div class="comp-header-info">
          <div class="comp-name">Loom</div>
          <div class="comp-tagline">Async video messaging for work</div>
        </div>
      </div>
      <div class="comp-body">
        <div class="comp-props">
          <div class="comp-prop"><span class="comp-prop-label">Founded</span><span class="comp-prop-value">2015</span></div>
          <div class="comp-prop"><span class="comp-prop-label">HQ</span><span class="comp-prop-value">San Francisco, CA</span></div>
          <div class="comp-prop"><span class="comp-prop-label">Funding</span><span class="comp-prop-value">$203M (Series C)</span></div>
          <div class="comp-prop"><span class="comp-prop-label">Investors</span><span class="comp-prop-value">a16z, Sequoia, Kleiner</span></div>
          <div class="comp-prop"><span class="comp-prop-label">Team size</span><span class="comp-prop-value">~300</span></div>
          <div class="comp-prop"><span class="comp-prop-label">Valuation</span><span class="comp-prop-value">$1.53B</span></div>
          <div class="comp-prop"><span class="comp-prop-label">CEO</span><span class="comp-prop-value"><a href="#">Joe Thomas</a></span></div>
          <div class="comp-prop"><span class="comp-prop-label">CTO</span><span class="comp-prop-value"><a href="#">Vinay Hiremath</a></span></div>
        </div>
        <div class="comp-section-label">Recent moves</div>
        <div class="comp-news">
          <div class="comp-news-item"><span class="comp-news-date">Mar 12</span><span class="comp-news-text">Launched async video comments \u2014 getting close to our feedback flow. <a href="#">TechCrunch article</a></span></div>
          <div class="comp-news-item"><span class="comp-news-date">Feb 28</span><span class="comp-news-text">Acquired by Atlassian for $975M. Now integrated into Jira/Confluence.</span></div>
          <div class="comp-news-item"><span class="comp-news-date">Jan 15</span><span class="comp-news-text">Shipped AI-generated summaries for recorded meetings. <a href="#">Blog post</a></span></div>
        </div>
        <div class="comp-tags">
          <span class="comp-tag">Video</span>
          <span class="comp-tag">Async</span>
          <span class="comp-tag">Enterprise</span>
          <span class="comp-tag">Atlassian</span>
        </div>
      </div>
    </div>

    <div class="comp-card">
      <div class="comp-header">
        <div class="comp-logo" style="background:#dbeafe;">\uD83D\uDD35</div>
        <div class="comp-header-info">
          <div class="comp-name">Figma</div>
          <div class="comp-tagline">Collaborative design and prototyping</div>
        </div>
      </div>
      <div class="comp-body">
        <div class="comp-props">
          <div class="comp-prop"><span class="comp-prop-label">Founded</span><span class="comp-prop-value">2012</span></div>
          <div class="comp-prop"><span class="comp-prop-label">HQ</span><span class="comp-prop-value">San Francisco, CA</span></div>
          <div class="comp-prop"><span class="comp-prop-label">Funding</span><span class="comp-prop-value">$332M (Series E)</span></div>
          <div class="comp-prop"><span class="comp-prop-label">Investors</span><span class="comp-prop-value">a16z, Greylock, KPCB</span></div>
          <div class="comp-prop"><span class="comp-prop-label">Team size</span><span class="comp-prop-value">~1,200</span></div>
          <div class="comp-prop"><span class="comp-prop-label">Valuation</span><span class="comp-prop-value">$12.5B</span></div>
          <div class="comp-prop"><span class="comp-prop-label">CEO</span><span class="comp-prop-value"><a href="#">Dylan Field</a></span></div>
          <div class="comp-prop"><span class="comp-prop-label">CTO</span><span class="comp-prop-value"><a href="#">Evan Wallace</a></span></div>
        </div>
        <div class="comp-section-label">Recent moves</div>
        <div class="comp-news">
          <div class="comp-news-item"><span class="comp-news-date">Mar 10</span><span class="comp-news-text">New enterprise pricing tier targeting same segment we\u2019re going after. <a href="#">Pricing page</a></span></div>
          <div class="comp-news-item"><span class="comp-news-date">Feb 20</span><span class="comp-news-text">Shipped Figma Slides \u2014 expanding beyond design into presentations.</span></div>
          <div class="comp-news-item"><span class="comp-news-date">Jan 8</span><span class="comp-news-text">Dev Mode GA launch \u2014 aiming to own the design-to-code handoff. <a href="#">The Verge</a></span></div>
        </div>
        <div class="comp-tags">
          <span class="comp-tag">Design</span>
          <span class="comp-tag">Prototyping</span>
          <span class="comp-tag">Enterprise</span>
          <span class="comp-tag">Dev handoff</span>
        </div>
      </div>
    </div>

    <div class="comp-card">
      <div class="comp-header">
        <div class="comp-logo" style="background:#fef3c7;">\uD83D\uDFE1</div>
        <div class="comp-header-info">
          <div class="comp-name">Linear</div>
          <div class="comp-tagline">Issue tracking built for modern teams</div>
        </div>
      </div>
      <div class="comp-body">
        <div class="comp-props">
          <div class="comp-prop"><span class="comp-prop-label">Founded</span><span class="comp-prop-value">2019</span></div>
          <div class="comp-prop"><span class="comp-prop-label">HQ</span><span class="comp-prop-value">San Francisco, CA</span></div>
          <div class="comp-prop"><span class="comp-prop-label">Funding</span><span class="comp-prop-value">$52M (Series B)</span></div>
          <div class="comp-prop"><span class="comp-prop-label">Investors</span><span class="comp-prop-value">Accel, a16z</span></div>
          <div class="comp-prop"><span class="comp-prop-label">Team size</span><span class="comp-prop-value">~80</span></div>
          <div class="comp-prop"><span class="comp-prop-label">Valuation</span><span class="comp-prop-value">$400M</span></div>
          <div class="comp-prop"><span class="comp-prop-label">CEO</span><span class="comp-prop-value"><a href="#">Karri Saarinen</a></span></div>
          <div class="comp-prop"><span class="comp-prop-label">CTO</span><span class="comp-prop-value"><a href="#">Tuomas Artman</a></span></div>
        </div>
        <div class="comp-section-label">Recent moves</div>
        <div class="comp-news">
          <div class="comp-news-item"><span class="comp-news-date">Mar 5</span><span class="comp-news-text">Shipped Linear Asks \u2014 customer feedback triage built into the issue tracker.</span></div>
          <div class="comp-news-item"><span class="comp-news-date">Feb 12</span><span class="comp-news-text">Launched AI-powered auto-triage. Classifies and assigns issues from Slack. <a href="#">Blog</a></span></div>
        </div>
        <div class="comp-tags">
          <span class="comp-tag">Issue tracking</span>
          <span class="comp-tag">Product mgmt</span>
          <span class="comp-tag">AI triage</span>
        </div>
      </div>
    </div>

    <div class="comp-card">
      <div class="comp-header">
        <div class="comp-logo" style="background:#ffe2dd;">\uD83D\uDD34</div>
        <div class="comp-header-info">
          <div class="comp-name">Notion</div>
          <div class="comp-tagline">All-in-one workspace for notes, docs, and tasks</div>
        </div>
      </div>
      <div class="comp-body">
        <div class="comp-props">
          <div class="comp-prop"><span class="comp-prop-label">Founded</span><span class="comp-prop-value">2013</span></div>
          <div class="comp-prop"><span class="comp-prop-label">HQ</span><span class="comp-prop-value">San Francisco, CA</span></div>
          <div class="comp-prop"><span class="comp-prop-label">Funding</span><span class="comp-prop-value">$343M (Series C)</span></div>
          <div class="comp-prop"><span class="comp-prop-label">Investors</span><span class="comp-prop-value">Sequoia, Coatue, a16z</span></div>
          <div class="comp-prop"><span class="comp-prop-label">Team size</span><span class="comp-prop-value">~600</span></div>
          <div class="comp-prop"><span class="comp-prop-label">Valuation</span><span class="comp-prop-value">$10B</span></div>
          <div class="comp-prop"><span class="comp-prop-label">CEO</span><span class="comp-prop-value"><a href="#">Ivan Zhao</a></span></div>
          <div class="comp-prop"><span class="comp-prop-label">COO</span><span class="comp-prop-value"><a href="#">Akshay Kothari</a></span></div>
        </div>
        <div class="comp-section-label">Recent moves</div>
        <div class="comp-news">
          <div class="comp-news-item"><span class="comp-news-date">Mar 8</span><span class="comp-news-text">Notion Sites launched \u2014 publish docs as public websites. Could compete with our channel sharing.</span></div>
          <div class="comp-news-item"><span class="comp-news-date">Feb 15</span><span class="comp-news-text">Notion AI pricing restructured \u2014 now included free for all plans. <a href="#">Announcement</a></span></div>
          <div class="comp-news-item"><span class="comp-news-date">Jan 22</span><span class="comp-news-text">Acquired Automate.io for workflow automation. Pushing into ops territory.</span></div>
        </div>
        <div class="comp-tags">
          <span class="comp-tag">Docs</span>
          <span class="comp-tag">Workspace</span>
          <span class="comp-tag">AI</span>
          <span class="comp-tag">Publishing</span>
        </div>
      </div>
    </div>

  </div>
</div>
</body>
</html>`;
