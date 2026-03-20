// terminal.js — Fake terminal landing screen

(function () {
  'use strict';

  var overlay = document.getElementById('terminalOverlay');
  var container = document.getElementById('terminalContainer');
  var phase = 'typing'; // typing | stopped | pop-typing | committing | link

  // Build output lines
  var buildLines = [
    { text: '$ npm run build', cls: 't-green t-bold' },
    { text: '', cls: '' },
    { text: '> careers-app@0.1.0 build', cls: 't-dim' },
    { text: '> next build', cls: 't-dim' },
    { text: '', cls: '' },
    { text: '   \u25B2 Next.js 14.2.3', cls: 't-bold' },
    { text: '', cls: '' },
    { text: '   Creating an optimized production build ...', cls: 't-cyan' },
    { text: '   \u2713 Compiled successfully', cls: 't-green' },
    { text: '   \u2713 Linting and checking validity of types', cls: 't-green' },
    { text: '   \u2713 Collecting page data', cls: 't-green' },
    { text: '   \u2713 Generating static pages (7/7)', cls: 't-green' },
    { text: '   \u2713 Collecting build traces', cls: 't-green' },
    { text: '   \u2713 Finalizing page optimization', cls: 't-green' },
    { text: '', cls: '' },
    { text: 'Route (app)                    Size     First Load JS', cls: 't-dim' },
    { text: '\u250C \u25CB /                          4.2 kB     87.3 kB', cls: '' },
    { text: '\u251C \u25CB /about                     2.1 kB     85.2 kB', cls: '' },
    { text: '\u251C \u25CB /careers                   3.8 kB     86.9 kB', cls: '' },
    { text: '\u2514 \u25CB /apply                     5.1 kB     88.2 kB', cls: '' },
    { text: '', cls: '' },
    { text: '\u2713 Build completed in 4.2s', cls: 't-green t-bold' },
    { text: '', cls: '' },
  ];

  // /pop commit output lines
  var commitLines = [
    { text: '', delay: 0 },
    { text: '\uD83C\uDF7F Popcorn', cls: 't-yellow t-bold', delay: 300 },
    { text: '', delay: 400 },
    { text: '   Scanning workspace for changes...', cls: 't-dim', delay: 800 },
    { text: '   Found 7 files changed', cls: 't-dim', delay: 1400 },
    { text: '   \u2713 Changes committed (a3f8c2d)', cls: 't-green', delay: 2000 },
    { text: '', delay: 2400 },
    { text: '   Creating app channel...', cls: 't-cyan', delay: 2800 },
    { text: '   \u2713 App deployed to channel', cls: 't-green', delay: 3600 },
    { text: '   \u2713 #prototype-careers-page channel created', cls: 't-green', delay: 4200 },
    { text: '', delay: 4600 },
  ];

  function makeLine(text, cls) {
    var div = document.createElement('div');
    div.className = 'terminal-line';
    var span = document.createElement('span');
    span.className = cls || '';
    span.textContent = text;
    div.appendChild(span);
    container.appendChild(div);
    scrollToBottom();
    return div;
  }

  function scrollToBottom() {
    container.scrollTop = container.scrollHeight;
  }

  // Phase 1: Type build lines
  function typeBuildLines() {
    var i = 0;
    var interval = setInterval(function () {
      if (i < buildLines.length) {
        makeLine(buildLines[i].text, buildLines[i].cls);
        i++;
      } else {
        clearInterval(interval);
        showPrompt();
      }
    }, 120);
  }

  // Show blinking cursor prompt + hint
  function showPrompt() {
    phase = 'stopped';
    var div = document.createElement('div');
    div.className = 'terminal-line';
    div.id = 'promptLine';
    div.innerHTML =
      '<span class="t-green t-bold">$ </span>' +
      '<span class="cursor-blink" style="border-left:2px solid #7ee787;margin-left:2px">&nbsp;</span>' +
      '<div class="hint">Click anywhere to continue...</div>';
    container.appendChild(div);
    scrollToBottom();
  }

  // Phase 2: Type /pop
  function typePopCommand() {
    phase = 'pop-typing';
    // Remove prompt line
    var promptLine = document.getElementById('promptLine');
    if (promptLine) promptLine.remove();

    var full = '/pop';
    var div = document.createElement('div');
    div.className = 'terminal-line';
    div.id = 'popLine';
    div.innerHTML = '<span class="t-green t-bold">$ </span><span class="t-yellow t-bold" id="popText"></span><span class="cursor-blink" id="popCursor" style="border-left:2px solid #e3b341;margin-left:1px">&nbsp;</span>';
    container.appendChild(div);
    scrollToBottom();

    var popTextEl = document.getElementById('popText');
    var i = 0;
    var interval = setInterval(function () {
      if (i <= full.length) {
        popTextEl.textContent = full.slice(0, i);
        i++;
        scrollToBottom();
      } else {
        clearInterval(interval);
        // Remove cursor
        var cursor = document.getElementById('popCursor');
        if (cursor) cursor.remove();
        setTimeout(runCommitAnimation, 400);
      }
    }, 100);
  }

  // Phase 3: Commit animation
  function runCommitAnimation() {
    phase = 'committing';
    commitLines.forEach(function (line) {
      setTimeout(function () {
        makeLine(line.text, line.cls || '');
      }, line.delay);
    });

    // Show link after commit lines
    setTimeout(showLink, 5200);
  }

  // Phase 4: Show clickable link
  function showLink() {
    phase = 'link';
    var div = document.createElement('div');
    div.className = 'terminal-line';
    div.style.animation = 'terminalFadeInUp 0.4s ease';
    div.innerHTML =
      '<span class="t-dim">   \u2192 </span>' +
      '<span class="t-link" id="terminalLink">Open in Popcorn: https://popcorn.app/channels/prototype-careers-page</span>';
    container.appendChild(div);
    scrollToBottom();

    document.getElementById('terminalLink').addEventListener('click', function (e) {
      e.stopPropagation();
      transitionToApp();
    });
  }

  // Transition to the actual app
  function transitionToApp() {
    overlay.classList.add('hidden');
    var appEl = document.getElementById('app');
    appEl.style.display = '';
    // After transition ends, remove overlay from DOM
    setTimeout(function () {
      overlay.remove();
    }, 600);
  }

  // Click handler
  container.addEventListener('click', function () {
    if (phase === 'stopped') {
      typePopCommand();
    }
  });

  // Skip button
  document.getElementById('terminalSkip').addEventListener('click', function (e) {
    e.stopPropagation();
    transitionToApp();
  });

  // Start
  typeBuildLines();
})();
