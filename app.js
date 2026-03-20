// app.js — Popcorn Demo Application

(function () {
  'use strict';

  // ============================================
  // STATE
  // ============================================
  const state = {
    currentChannel: 'prototype-careers-page',
    currentVersion: 'brina',
    liveVersion: 'brina',
    publishedVersions: ['brina'],
    previewVersion: null,
    channelVersionSelections: {},
    isRecording: false,
    isCapturePreparing: false,
    isPaused: false,
    isSidebarCollapsed: false,
    isRightPanelCollapsed: false,
    isFullscreen: false,
    threadView: null, // null or message id
    transcriptInterval: null,
    transcriptIndex: 0,
    waveformInterval: null,
    recordingMsgEl: null,
    activeSummaryVersion: null,
    feedbackFollowupVersionId: null,
    feedbackThreadSnapshot: null,
    isPanelAttentionActive: false,
    isFullscreenRightPanelVisible: false,
    hasBenIdeaFlowStarted: false,
    hasBenIdeaReady: false,
    hasOpenedBenPreview: false,
    hasMartinFollowupSent: false,
    hasBrinaV2FlowStarted: false,
    hasBrinaV2Published: false,
    hasBrinaV3Published: false,
    hasMartinV2FlowStarted: false,
    hasMartinV2IdeaReady: false,
    generatedFeedbackCount: 0,
    generatedResponseCount: 0,
    hasInitialBenThreadFlowStarted: false,
    hasInitialBenThreadRevealed: false,
    slashMenuIndex: 0,
    recordingSource: null,
    feedbackReviewData: null,
    selectedTimelineIndex: 0,
    recordingTranscriptBuffer: '',
    audioCaptureMode: 'transcribe',
    versionPublishedAt: {
      brina: Date.now(),
    },
    agentResponseCount: 0,
    isAgentCareersExpanded: false,
    showFeedbackOnly: false,
    groupFeedbackByUser: true,
    activeUpdateFlow: null,
  };

  // ============================================
  // DOM REFS
  // ============================================
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const dom = {
    app: $('#app'),
    sidebar: $('#sidebar'),
    channelList: $('#channelList'),
    centerColumn: $('#centerColumn'),
    canvasToolbarShell: $('#canvasToolbarShell'),
    versionDropdown: $('#versionDropdown'),
    versionBtn: $('#versionBtn'),
    versionKicker: $('#versionKicker'),
    versionBtnAvatarSlot: $('#versionBtnAvatarSlot'),
    versionLabel: $('#versionLabel'),
    versionMeta: $('#versionMeta'),
    versionMenu: $('#versionMenu'),
    publishSplit: $('#publishSplit'),
    btnPublishVersion: $('#btnPublishVersion'),
    btnCancelPreview: $('#btnCancelPreview'),
    btnCapture: $('#btnCapture'),
    captureSlot: $('#captureSlot'),
    audioCaptureSplit: $('#audioCaptureSplit'),
    btnAudioCapture: $('#btnAudioCapture'),
    audioCaptureSlot: $('#audioCaptureSlot'),
    btnTogglePanel: $('#btnTogglePanel'),
    canvasArea: $('#canvasArea'),
    feedbackSessionOverlay: $('#feedbackSessionOverlay'),
    feedbackSessionCountdown: $('#feedbackSessionCountdown'),
    feedbackSessionTitle: $('#feedbackSessionTitle'),
    feedbackSessionLeadCopy: $('#feedbackSessionLeadCopy'),
    feedbackSessionCaptureCopy: $('#feedbackSessionCaptureCopy'),
    feedbackSessionPostCopy: $('#feedbackSessionPostCopy'),
    btnFeedbackSessionStart: $('#btnFeedbackSessionStart'),
    btnFeedbackSessionCancel: $('#btnFeedbackSessionCancel'),
    prototypeFrame: $('#prototypeFrame'),
    prototypeIframe: $('#prototypeIframe'),
    chatPlaceholder: $('#chatPlaceholder'),
    channelChatView: $('#channelChatView'),
    channelChatTitle: $('#channelChatTitle'),
    channelChatBadge: $('#channelChatBadge'),
    channelChatSubtitle: $('#channelChatSubtitle'),
    channelChatList: $('#channelChatList'),
    channelChatInput: $('#channelChatInput'),
    channelChatSend: $('#channelChatSend'),
    prototypeControlsShell: $('#prototypeControlsShell'),
    btnProtoRefresh: $('#btnProtoRefresh'),
    btnProtoBack: $('#btnProtoBack'),
    btnProtoForward: $('#btnProtoForward'),
    recordingPill: $('#recordingPill'),
    recLabel: $('#recLabel'),
    waveform: $('#waveform'),
    btnPauseResume: $('#btnPauseResume'),
    btnStopRec: $('#btnStopRec'),
    audioRecordingPill: $('#audioRecordingPill'),
    audioRecLabel: $('#audioRecLabel'),
    audioWaveform: $('#audioWaveform'),
    btnAudioPauseResume: $('#btnAudioPauseResume'),
    btnAudioStopRec: $('#btnAudioStopRec'),
    rightPanel: $('#rightPanel'),
    rightPanelTitle: $('#rightPanelTitle'),
    rightPanelSubtitle: $('#rightPanelSubtitle'),
    rightPanelStats: $('#rightPanelStats'),
    btnThreadOptions: $('#btnThreadOptions'),
    threadOptionsMenu: $('#threadOptionsMenu'),
    rightPanelFeedbackRow: $('#rightPanelFeedbackRow'),
    showFeedbackToggle: $('#showFeedbackToggle'),
    feedbackNotesContext: $('#feedbackNotesContext'),
    messageList: $('#messageList'),
    threadStickySummary: $('#threadStickySummary'),
    composerUpdateStatus: $('#composerUpdateStatus'),
    composerUpdateStatusTitle: $('#composerUpdateStatusTitle'),
    composerUpdateStatusMeta: $('#composerUpdateStatusMeta'),
    btnComposerUpdateStop: $('#btnComposerUpdateStop'),
    messageInput: $('#messageInput'),
    slashCommandMenu: $('#slashCommandMenu'),
    messageInputContainer: $('#messageInputContainer'),
    composerCommandSplit: $('#composerCommandSplit'),
    btnComposerCommandMain: $('#btnComposerCommandMain'),
    btnAgentModel: $('#btnAgentModel'),
    btnSend: $('#btnSend'),
    restorePanelBtn: $('#restorePanelBtn'),
    agentModalOverlay: $('#agentModalOverlay'),
    agentSidebar: $('#agentSidebar'),
    agentContent: $('#agentContent'),
    agentActions: $('#agentActions'),
    feedbackReviewOverlay: $('#feedbackReviewOverlay'),
    feedbackReviewClose: $('#feedbackReviewClose'),
    feedbackReviewTitle: $('#feedbackReviewTitle'),
    feedbackReviewOutputTitle: $('#feedbackReviewOutputTitle'),
    transcriptTimeline: $('#transcriptTimeline'),
    feedbackChangeCards: $('#feedbackChangeCards'),
    btnPostFeedbackSummary: $('#btnPostFeedbackSummary'),
    btnCancelFeedbackSummary: $('#btnCancelFeedbackSummary'),
    newChannelOverlay: $('#newChannelOverlay'),
    commandPalette: $('#commandPalette'),
    commandPaletteInput: $('#commandPaletteInput'),
    commandPaletteList: $('#commandPaletteList'),
    toastContainer: $('#toastContainer'),
  };

  const VERSION_CATALOG = {
    v0: {
      id: 'v0',
      title: 'v0',
      description: 'Original baseline',
      source: 'Original',
      getHtml: () => PROTOTYPE_V0_HTML,
    },
    ben: {
      id: 'ben',
      title: 'Ben',
      description: "Ben's feedback",
      source: 'Ben',
      getHtml: () => PROTOTYPE_BEN_HTML,
    },
    brina: {
      id: 'brina',
      title: 'Brina',
      description: "Brina's feedback",
      source: 'Brina',
      getHtml: () => PROTOTYPE_BRINA_HTML,
    },
    'brina-v2': {
      id: 'brina-v2',
      title: 'Brina V2',
      description: "Brina's second pass",
      source: 'Brina',
      getHtml: () => PROTOTYPE_BRINA_V2_HTML,
    },
    'brina-v3': {
      id: 'brina-v3',
      title: 'Brina V3',
      description: "Brina's third pass",
      source: 'Brina',
      getHtml: () => PROTOTYPE_BRINA_V2_HTML,
    },
    'martin-v2a': {
      id: 'martin-v2a',
      title: 'Martin V2 A',
      description: "Martin's preview",
      source: 'Martin',
      getHtml: () => PROTOTYPE_MARTIN_V2A_HTML,
    },
  };

  const CAREERS_CHANNEL_ID = 'prototype-careers-page';
  const AGENT_CAREERS_CHANNEL_ID = 'agent-careers-page';
  const POPCORN_FEEDBACK_CHANNEL_ID = 'popcorn-feedback';
  const FULL_CHAT_CHANNEL_IDS = new Set([]);
  const FULL_CHAT_CHANNEL_META = {
    'book-club': {
      badge: '7 readers',
      subtitle: 'Async reading club with longer side threads for recommendations, notes, and scheduling.',
    },
    support: {
      badge: 'Incident triage',
      subtitle: 'Customer issues in the main feed, with debugging and follow-up isolated into threads.',
    },
  };

  const AGENT_CAREERS_CHANNEL_TEMPLATE = {
    id: AGENT_CAREERS_CHANNEL_ID,
    name: 'agent-careers-page',
    type: 'prototype',
    messages: [
      {
        id: 'agent-careers-intro',
        user: 'popcorn',
        text: 'Agent channel linked to the careers prototype. Describe a change and I will apply it directly on the canvas.',
        time: 'just now',
        reactions: [],
      },
    ],
  };

  const GENERATED_FEEDBACK_PLACEHOLDERS = [
    'The overall direction is strong, but the CTA still feels a little abrupt for a careers page. I would make the main action warmer, tighten the hierarchy inside each role card, and give the supporting copy a more confident tone.',
    'This is getting closer. I would still simplify the first screen a bit, pull the most important action higher, and make the role metadata more legible so people can scan faster.',
    'The new direction is good, but I think the page could feel even more intentional. I would make the top role feel more featured, reduce visual noise in the secondary actions, and sharpen the supporting copy.',
  ];

  const GENERATED_STRUCTURED_FEEDBACK = [
    {
      intro: 'Structured feedback from my walkthrough:',
      items: [
        'CTA still feels too abrupt for a careers page first impression.',
        'Role cards need stronger hierarchy between title, metadata, and description.',
        'Subtitle under the main heading should sound more specific and confident.',
      ],
    },
    {
      intro: 'Structured feedback from this pass:',
      items: [
        'Primary action should sit higher so users see it sooner.',
        'Top role should read as featured with clearer visual priority.',
        'Supporting copy can be tightened to reduce noise and improve scanability.',
      ],
    },
    {
      intro: 'Structured notes to apply next:',
      items: [
        'Make CTA tone warmer and more inviting.',
        'Increase metadata contrast in cards for faster scanning.',
        'Simplify secondary elements so the page feels more intentional.',
      ],
    },
  ];

  const GENERATED_COLLABORATOR_RESPONSES = {
    ben: [
      'I would soften the hero action, make the featured role more obvious, and trim some of the secondary noise so the page feels easier to scan.',
      'I think the structure is good. I would bring more contrast into the role metadata and give the top job card a clearer visual priority.',
    ],
    martin: [
      'I would keep the calmer CTA, but make the hero do more work. The strongest improvement would be surfacing the primary action earlier and making the featured role feel more deliberate.',
      'The page is almost there. I would tighten the supporting copy, give the top opening a stronger featured state, and make the metadata read more decisively.',
    ],
  };

  const SLASH_COMMANDS = [
    {
      command: '/update',
      icon: '🍿',
      helper: 'Analyse the feedback and create new prototype version automatically',
    },
  ];

  const STATIC_CHANNEL_PROTOTYPES = {
    music: {
      defaultVersion: 'v0',
      versions: [
        {
          id: 'v0',
          title: 'v0',
          description: 'Collaborative playlist prototype',
          getHtml: () => PROTOTYPE_MUSIC_V0_HTML,
        },
      ],
    },
    'popcorn-feedback': {
      defaultVersion: 'v0',
      versions: [
        {
          id: 'v0',
          title: 'v0',
          description: 'Bug feedback dashboard',
          getHtml: () => PROTOTYPE_FEEDBACK_V0_HTML,
        },
      ],
    },
    kudos: {
      defaultVersion: 'v0',
      versions: [
        {
          id: 'v0',
          title: 'v0',
          description: 'Kudos wall prototype',
          getHtml: () => PROTOTYPE_KUDOS_V0_HTML,
        },
      ],
    },
    social: {
      defaultVersion: 'v0',
      versions: [
        {
          id: 'v0',
          title: 'v0',
          description: 'Arcade game concept',
          getHtml: () => PROTOTYPE_SOCIAL_V0_HTML,
        },
        {
          id: 'v1',
          title: 'v1',
          description: "Ben's retro block suggestion",
          getHtml: () => PROTOTYPE_SOCIAL_V1_HTML,
        },
      ],
    },
    release: {
      defaultVersion: 'v1',
      versions: [
        {
          id: 'v1',
          title: 'v1',
          description: 'Connected release dashboard',
          getHtml: () => PROTOTYPE_RELEASE_V1_HTML,
        },
      ],
    },
    'deal-room': {
      defaultVersion: 'v0',
      versions: [
        {
          id: 'v0',
          title: 'v0',
          description: 'Investor deal room overview',
          getHtml: () => PROTOTYPE_DEAL_ROOM_V0_HTML,
        },
      ],
    },
    'architecture-doc': {
      defaultVersion: 'v0',
      versions: [
        {
          id: 'v0',
          title: 'v0',
          description: 'Model orchestration architecture',
          getHtml: () => PROTOTYPE_ARCHITECTURE_DOC_V0_HTML,
        },
        {
          id: 'v1',
          title: 'v1',
          description: 'Updated with feedback: caching, batching decision, migration',
          getHtml: () => PROTOTYPE_ARCHITECTURE_DOC_V1_HTML,
        },
      ],
    },
    'world-clocks': {
      defaultVersion: 'v0',
      versions: [
        {
          id: 'v0',
          title: 'v0',
          description: 'Team & customer world clocks',
          getHtml: () => PROTOTYPE_WORLD_CLOCKS_V0_HTML,
        },
      ],
    },
    'book-club': {
      defaultVersion: 'v0',
      versions: [
        {
          id: 'v0',
          title: 'v0',
          description: 'Team reading tracker',
          getHtml: () => PROTOTYPE_BOOK_CLUB_V0_HTML,
        },
      ],
    },
    'ai-news': {
      defaultVersion: 'v0',
      versions: [
        {
          id: 'v0',
          title: 'v0',
          description: 'AI news feed',
          getHtml: () => PROTOTYPE_AI_NEWS_V0_HTML,
        },
      ],
    },
    'brand-assets': {
      defaultVersion: 'v0',
      versions: [
        {
          id: 'v0',
          title: 'v0',
          description: 'Q2 rebrand project hub',
          getHtml: () => PROTOTYPE_REBRAND_V0_HTML,
        },
      ],
    },
    'competitors': {
      defaultVersion: 'v0',
      versions: [
        {
          id: 'v0',
          title: 'v0',
          description: 'Competitor intelligence tracker',
          getHtml: () => PROTOTYPE_COMPETITORS_V0_HTML,
        },
      ],
    },
    'gtm-checklist': {
      defaultVersion: 'v0',
      versions: [
        {
          id: 'v0',
          title: 'v0',
          description: 'GTM launch checklist',
          getHtml: () => PROTOTYPE_GTM_CHECKLIST_V0_HTML,
        },
      ],
    },
  };

  // ============================================
  // ARCHITECTURE DOC UPDATE FLOW
  // ============================================
  function triggerArchDocUpdateFlow() {
    const channel = CHANNELS.find((c) => c.id === 'architecture-doc');
    if (!channel) return;
    const targetMessages = channel.messages;

    const cookingMsg = {
      id: `arch-cook-${Date.now()}`,
      user: 'brina',
      sourceBadge: '\uD83C\uDF7F popcorn',
      text: 'Gathering and processing notes',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      reactions: [],
      isCookingMessage: true,
    };
    targetMessages.push(cookingMsg);
    refreshCurrentConversationView();

    setTimeout(() => {
      cookingMsg.text = 'Popcorn is cooking the architecture doc update!';
      refreshCurrentConversationView();
    }, 2000);

    setTimeout(() => {
      cookingMsg.text = 'Publishing updated architecture doc...';
      refreshCurrentConversationView();
    }, 5000);

    setTimeout(() => {
      // Remove cooking message
      const idx = targetMessages.indexOf(cookingMsg);
      if (idx !== -1) targetMessages.splice(idx, 1);

      // Add completion message
      targetMessages.push({
        id: `arch-done-${Date.now()}`,
        user: 'brina',
        sourceBadge: '\uD83C\uDF7F popcorn',
        text: 'Architecture doc updated to v1! Changes based on feedback:\n\u2022 Resolved batching decision \u2014 chose sliding-window approach\n\u2022 Added caching strategy section with TTL recommendations\n\u2022 Added technical definitions glossary\n\u2022 Added model version migration strategy\n\u2022 Moved from Draft to In Review status',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        reactions: [],
      });
      refreshCurrentConversationView();

      // Switch to v1
      const config = STATIC_CHANNEL_PROTOTYPES['architecture-doc'];
      if (config && config.versions.length > 1) {
        state.channelVersionSelections['architecture-doc'] = 'v1';
        renderStaticPrototypeChannel('architecture-doc');
      }
      showToast('\uD83C\uDF7F', 'Architecture doc updated to v1');
    }, 7000);
  }

  // ============================================
  // PROTOTYPE → PARENT MESSAGE BRIDGE
  // ============================================
  function listenForPrototypeMessages() {
    window.addEventListener('message', (e) => {
      if (!e.data || e.data.type !== 'popcorn-inject-message') return;
      const { channelId, message } = e.data;
      const channel = CHANNELS.find((c) => c.id === channelId);
      if (!channel) return;
      channel.messages.push(message);
      if (state.currentChannel === channelId && !state.threadView) {
        renderMessages(channel);
      }
    });
  }

  // ============================================
  // INIT
  // ============================================
  function init() {
    renderChannelList();
    renderWaveformBars();
    switchChannel('prototype-careers-page');
    bindEvents();
    bindKeyboardShortcuts();
    renderCommandPalette();
    listenForPrototypeMessages();
  }

  // ============================================
  // CHANNEL LIST
  // ============================================
  function renderChannelList() {
    dom.channelList.innerHTML = CHANNELS.filter((ch) => {
      if (ch.id === AGENT_CAREERS_CHANNEL_ID) return false;
      return true;
    }).map((ch) => {
      const isActive = ch.id === state.currentChannel;
      return `
        <div class="channel-item ${isActive ? 'active' : ''}" data-channel="${ch.id}">
          <span class="channel-hash">#</span>
          <span class="channel-arrow">&rsaquo;</span>
          <span class="channel-name">${ch.name}</span>
        </div>
      `;
    }).join('');
  }

  function isCareersPrototypeChannel(channelId = state.currentChannel) {
    return channelId === CAREERS_CHANNEL_ID;
  }

  function isAgentCareersChannel(channelId = state.currentChannel) {
    return channelId === AGENT_CAREERS_CHANNEL_ID;
  }

  function isCareersFamilyPrototypeChannel(channelId = state.currentChannel) {
    return isCareersPrototypeChannel(channelId) || isAgentCareersChannel(channelId);
  }

  function isPopcornFeedbackChannel(channelId = state.currentChannel) {
    return channelId === POPCORN_FEEDBACK_CHANNEL_ID;
  }

  function usesWalkthroughNotesMode(channelId = state.currentChannel) {
    return isPopcornFeedbackChannel(channelId);
  }

  function isFullChatChannel(channelId = state.currentChannel) {
    return FULL_CHAT_CHANNEL_IDS.has(channelId);
  }

  function getStaticPrototypeConfig(channelId = state.currentChannel) {
    return STATIC_CHANNEL_PROTOTYPES[channelId] || null;
  }

  function getCurrentChannelConfig() {
    return CHANNELS.find((channel) => channel.id === state.currentChannel) || null;
  }

  function isArchitectureDocChannel(channelId = state.currentChannel) {
    return channelId === 'architecture-doc';
  }

  function supportsFeedbackCapture(channelId = state.currentChannel) {
    return isCareersPrototypeChannel(channelId) || isPopcornFeedbackChannel(channelId) || isArchitectureDocChannel(channelId);
  }

  function supportsComposerAudioCapture(channelId = state.currentChannel) {
    return supportsFeedbackCapture(channelId) || isAgentCareersChannel(channelId);
  }

  function ensureAgentCareersChannel() {
    if (CHANNELS.some((channel) => channel.id === AGENT_CAREERS_CHANNEL_ID)) return;

    const insertAt = CHANNELS.findIndex((channel) => channel.id === CAREERS_CHANNEL_ID);
    const copy = JSON.parse(JSON.stringify(AGENT_CAREERS_CHANNEL_TEMPLATE));
    if (insertAt === -1) {
      CHANNELS.push(copy);
    } else {
      CHANNELS.splice(insertAt + 1, 0, copy);
    }
    renderChannelList();
    showToast('🤖', 'agent-careers-page linked.');
  }

  function toggleAgentCareersChannel() {
    if (!state.isAgentCareersExpanded) {
      ensureAgentCareersChannel();
      state.isAgentCareersExpanded = true;
      renderChannelList();
      return;
    }

    state.isAgentCareersExpanded = false;
    if (state.currentChannel === AGENT_CAREERS_CHANNEL_ID) {
      switchChannel(CAREERS_CHANNEL_ID);
      return;
    }
    renderChannelList();
  }

  function getSelectedStaticVersion(channelId = state.currentChannel) {
    const config = getStaticPrototypeConfig(channelId);
    if (!config) return null;
    return state.channelVersionSelections[channelId] || config.defaultVersion;
  }

  function getStaticVersionOptions(channelId = state.currentChannel) {
    const config = getStaticPrototypeConfig(channelId);
    return config ? config.versions : [];
  }

  function renderStaticPrototypeChannel(channelId = state.currentChannel) {
    const config = getStaticPrototypeConfig(channelId);
    if (!config) return;

    const selectedVersionId = getSelectedStaticVersion(channelId);
    const version = config.versions.find((item) => item.id === selectedVersionId) || config.versions[0];

    state.channelVersionSelections[channelId] = version.id;
    renderPrototypeHtml(version.getHtml());
    updateVersionUI();
  }

  function setRightPanelCollapsed(collapsed) {
    state.isRightPanelCollapsed = collapsed;
    dom.rightPanel.classList.toggle('collapsed', collapsed);
    state.isFullscreenRightPanelVisible = state.isFullscreen ? !collapsed : false;
    dom.app.classList.toggle('fullscreen-right-panel-visible', state.isFullscreen && !collapsed);
    dom.restorePanelBtn.classList.toggle('visible', collapsed && !isFullChatChannel());
    if (!collapsed) {
      stopPanelAttentionPulse();
    }
  }

  function renderThreadEmptyState() {
    dom.rightPanelTitle.textContent = 'Thread';
    updateRightPanelStats();
    dom.messageList.innerHTML = `
      <div class="thread-empty-state">
        <div class="thread-empty-icon">#</div>
        <h4>Select a thread</h4>
        <p>Open any reply count in the channel to continue the discussion here.</p>
      </div>
    `;
    dom.messageInput.placeholder = 'Reply in thread…';
    updateThreadActionBar();
  }

  function renderChannelChatSurface(channel) {
    const meta = FULL_CHAT_CHANNEL_META[channel.id] || { badge: 'Channel', subtitle: 'Conversation view' };
    dom.channelChatTitle.textContent = `# ${channel.name}`;
    dom.channelChatBadge.textContent = meta.badge;
    dom.channelChatSubtitle.textContent = meta.subtitle;
    renderMessagesInto(dom.channelChatList, channel.messages);
  }

  function getComposerPlaceholder(channel = getCurrentChannelConfig()) {
    if (!channel) return 'Message #prototype-careers-page…';
    const base = `Message #${channel.name}\u2026`;
    if (channel.id === CAREERS_CHANNEL_ID) {
      return `${base}\ntype: @popcorn update or /update to push new version`;
    }
    if (channel.id === 'architecture-doc') {
      return `${base}\ntype: /update to update the doc from feedback`;
    }
    return base;
  }

  function visitMessages(messages, visitor) {
    (messages || []).forEach((msg) => {
      visitor(msg);
      if (msg.replies?.length) {
        visitMessages(msg.replies, visitor);
      }
    });
  }

  function getCurrentChannelStats() {
    const channel = getCurrentChannelConfig();
    if (!channel) {
      return { participantCount: 0, captureUserCount: 0 };
    }

    const participants = new Set();
    const captureUsers = new Set();

    visitMessages(channel.messages, (msg) => {
      if (msg.user && msg.user !== 'popcorn') {
        participants.add(msg.user);
      }
      if (msg.isCapturedFeedback && msg.user) {
        captureUsers.add(msg.user);
      }
      (msg.reactions || []).forEach((reaction) => {
        (reaction.users || []).forEach((userId) => {
          if (userId !== 'popcorn') {
            participants.add(userId);
          }
        });
      });
    });

    return {
      participantCount: participants.size,
      captureUserCount: captureUsers.size,
    };
  }

  function updateRightPanelStats() {
    if (!dom.rightPanelStats) return;
    const { participantCount, captureUserCount } = getCurrentChannelStats();
    dom.rightPanelStats.innerHTML = `
      <span class="right-panel-stat-pill">${participantCount} ${participantCount === 1 ? 'person' : 'people'} in channel</span>
      <span class="right-panel-stat-pill">${captureUserCount} used capture feedback</span>
    `;
  }

  function shouldShowFeedbackToggle() {
    return supportsFeedbackCapture() && !isAgentCareersChannel();
  }

  function closeThreadOptionsMenu() {
    if (!dom.threadOptionsMenu || !dom.btnThreadOptions) return;
    dom.threadOptionsMenu.style.display = 'none';
    dom.btnThreadOptions.setAttribute('aria-expanded', 'false');
    dom.btnThreadOptions.classList.remove('is-active');
  }

  function updateThreadOptionsMenu() {
    // Reserved for future dynamic option states.
  }

  function openThreadOptionsMenu() {
    if (!dom.threadOptionsMenu || !dom.btnThreadOptions) return;
    if (!shouldShowFeedbackToggle()) return;
    updateThreadOptionsMenu();
    dom.threadOptionsMenu.style.display = 'block';
    dom.btnThreadOptions.setAttribute('aria-expanded', 'true');
    dom.btnThreadOptions.classList.add('is-active');
  }

  function setShowFeedbackOnly(next) {
    state.showFeedbackOnly = Boolean(next);
    updateFeedbackFilterUI();
    refreshCurrentConversationView();
  }

  function getFeedbackNotesTargetVersionId() {
    if (!shouldShowFeedbackToggle()) return null;
    if (state.currentVersion && isPublishedVersion(state.currentVersion) && state.currentVersion !== 'v0') {
      return state.currentVersion;
    }
    if (state.liveVersion && isPublishedVersion(state.liveVersion) && state.liveVersion !== 'v0') {
      return state.liveVersion;
    }
    return null;
  }

  function getFeedbackWindowForVersion(versionId) {
    if (!versionId) {
      return { startAt: 0, endAt: Number.POSITIVE_INFINITY };
    }

    const orderedPublished = state.publishedVersions
      .filter((id) => id !== 'v0' && state.versionPublishedAt[id] != null)
      .sort((a, b) => (state.versionPublishedAt[a] || 0) - (state.versionPublishedAt[b] || 0));

    const index = orderedPublished.indexOf(versionId);
    const nextVersionId = index >= 0 ? orderedPublished[index + 1] : null;

    return {
      // V1 should include legacy notes that existed before later version publishes.
      startAt: versionId === 'brina' ? 0 : (state.versionPublishedAt[versionId] || 0),
      endAt: nextVersionId ? (state.versionPublishedAt[nextVersionId] || Number.POSITIVE_INFINITY) : Number.POSITIVE_INFINITY,
    };
  }

  function getMessageCreatedAt(msg) {
    if (typeof msg?.createdAt === 'number') return msg.createdAt;
    return 0;
  }

  function updateFeedbackNotesContext() {
    if (!dom.feedbackNotesContext) return;

    const versionId = getFeedbackNotesTargetVersionId();
    const isVisible = state.showFeedbackOnly && Boolean(versionId);
    if (!isVisible) {
      dom.feedbackNotesContext.style.display = 'none';
      dom.feedbackNotesContext.innerHTML = '';
      return;
    }

    dom.feedbackNotesContext.style.display = 'block';
    dom.feedbackNotesContext.innerHTML = `
      <div class="feedback-notes-context-label">Notes for:</div>
      <div class="version-item-rich feedback-notes-context-card">
        ${renderVersionCreatorAvatar(getVersionCreatorId(versionId))}
        <span class="version-item-rich-copy">
          <span class="version-item-rich-title">${getVersionAuthorVerb(versionId)} by ${escapeHtml(VERSION_CATALOG[versionId]?.source || 'Brina')}</span>
          <span class="version-item-rich-meta">${escapeHtml(`${getVersionLabel(versionId)} Published on: ${formatVersionPublishedOn(versionId)}`)}</span>
        </span>
      </div>
    `;
  }

  function updateFeedbackFilterUI() {
    if (!dom.rightPanelFeedbackRow || !dom.showFeedbackToggle) return;
    const isVisible = shouldShowFeedbackToggle();
    dom.rightPanelFeedbackRow.style.display = isVisible ? 'block' : 'none';
    dom.showFeedbackToggle.checked = isVisible && state.showFeedbackOnly;
    if (dom.btnThreadOptions) {
      dom.btnThreadOptions.style.display = 'flex';
    }
    if (!isVisible && state.showFeedbackOnly) {
      state.showFeedbackOnly = false;
    }
    updateThreadOptionsMenu();
    updateFeedbackNotesContext();
  }

  function clearFeedbackSourceHighlight() {
    document.querySelectorAll('.feedback-source-message').forEach((el) => {
      el.classList.remove('feedback-source-message');
    });
    document.querySelectorAll('.feedback-source-badge').forEach((el) => el.remove());
  }

  function addTransientSummaryAction(versionId) {
    if (!state.recordingMsgEl) return;
    const sourceMsg = findChannelMessage(state.recordingMsgEl.dataset.msgId);
    if (sourceMsg) {
      sourceMsg.actionButton = {
        label: 'Review my suggestions',
        action: 'summarize-version',
        versionId,
      };
      sourceMsg.dismissibleCapturedFeedback = true;
    }

    const msgContent = state.recordingMsgEl.querySelector('.msg-content');
    const msgBody = state.recordingMsgEl.querySelector('.msg-body');
    if (!msgContent || !msgBody) return;

    const existingAction = msgContent.querySelector('.message-action-btn[data-action="summarize-version"]');
    if (existingAction) {
      existingAction.dataset.versionId = versionId;
      existingAction.textContent = 'Review my suggestions';
      return;
    }

    const actionRow = document.createElement('div');
    actionRow.className = 'transient-summary-actions';

    const button = document.createElement('button');
    button.className = 'message-action-btn transient-summary-review';
    button.type = 'button';
    button.dataset.action = 'summarize-version';
    button.dataset.versionId = versionId;
    button.textContent = 'Review my suggestions';

    const dismissButton = document.createElement('button');
    dismissButton.className = 'transient-summary-dismiss';
    dismissButton.type = 'button';
    dismissButton.dataset.action = 'delete-transient-feedback';
    dismissButton.setAttribute('aria-label', 'Delete captured feedback');
    dismissButton.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round">
        <path d="M6 6L18 18"></path>
        <path d="M18 6L6 18"></path>
      </svg>
    `;

    actionRow.appendChild(button);
    actionRow.appendChild(dismissButton);
    msgBody.insertAdjacentElement('afterend', actionRow);
  }

  function removeTransientSummaryAction() {
    if (!state.recordingMsgEl) return;
    const sourceMsg = findChannelMessage(state.recordingMsgEl.dataset.msgId);
    if (sourceMsg) {
      sourceMsg.actionButton = null;
      sourceMsg.dismissibleCapturedFeedback = false;
    }
    state.recordingMsgEl.querySelector('.transient-summary-actions')?.remove();
  }

  function removeTransientFeedbackMessage() {
    if (!state.recordingMsgEl) return;

    const messageEl = state.recordingMsgEl;
    state.feedbackFollowupVersionId = null;
    state.feedbackThreadSnapshot = null;
    clearFeedbackSourceHighlight();

    gsap.to(messageEl, {
      opacity: 0,
      y: -10,
      height: 0,
      marginTop: 0,
      marginBottom: 0,
      paddingTop: 0,
      paddingBottom: 0,
      duration: 0.22,
      ease: 'power2.inOut',
      onComplete() {
        const channel = getCurrentChannelConfig();
        if (channel) {
          removeMessageFromCollection(channel.messages, messageEl.dataset.msgId);
        }
        messageEl.remove();
        if (state.recordingMsgEl === messageEl) {
          state.recordingMsgEl = null;
        }
      },
    });
  }

  function markFeedbackImplemented(versionId) {
    const sourceMsgId = state.recordingMsgEl?.dataset.msgId || state.threadView;
    if (!sourceMsgId) return null;

    const sourceMsg = findChannelMessage(sourceMsgId);
    if (sourceMsg) {
      sourceMsg.implementedVersionId = versionId;
      sourceMsg.isRecording = false;
      sourceMsg.actionButton = null;
      sourceMsg.dismissibleCapturedFeedback = false;
    }

    if (state.recordingMsgEl) {
      clearFeedbackSourceHighlight();
      removeTransientSummaryAction();

      const msgContent = state.recordingMsgEl.querySelector('.msg-content');
      const msgBody = state.recordingMsgEl.querySelector('.msg-body');
      if (msgContent && msgBody && !msgContent.querySelector('.feedback-implemented-badge')) {
        const badge = document.createElement('div');
        badge.className = 'feedback-implemented-badge';
        badge.textContent = `Feedback was implemented to ${getVersionLabel(versionId)}`;
        msgContent.insertBefore(badge, msgBody);
      }
    }

    updateThreadActionBar();
    return sourceMsgId;
  }

  function clearStickySummary() {
    dom.threadStickySummary.innerHTML = '';
    dom.threadStickySummary.classList.remove('visible');
    state.activeSummaryVersion = null;
    updateThreadActionBar();
  }

  function dismissActiveSummary({ resetPreview = false } = {}) {
    const summaryVersionId = state.activeSummaryVersion;
    if (summaryVersionId && !isPublishedVersion(summaryVersionId)) {
      addTransientSummaryAction(summaryVersionId);
    }
    restoreGatheredFeedbackThread();
    clearStickySummary();
    clearFeedbackSourceHighlight();
    stopPanelAttentionPulse();

    if (resetPreview && summaryVersionId && state.previewVersion === summaryVersionId) {
      state.previewVersion = null;
      syncPrototypeCanvas();
    }
  }

  function resetFeedbackCaptureUI() {
    clearStickySummary();
    clearFeedbackSourceHighlight();
    state.recordingMsgEl = null;
  }

  function setThreadPanelTitle(title = 'Thread', { forceBack = false } = {}) {
    if (!state.threadView && !forceBack) {
      const channel = getCurrentChannelConfig();
      const channelName = channel?.name || 'thread';
      if (title && title !== 'Thread') {
        dom.rightPanelTitle.textContent = title;
      } else {
        dom.rightPanelTitle.innerHTML = `
          <span class="right-panel-channel-title">
            <span class="right-panel-channel-hash">#</span>
            <span class="right-panel-channel-name">${escapeHtml(channelName)}</span>
          </span>
        `;
      }
      updateRightPanelStats();
      updateFeedbackFilterUI();
      updateRightPanelSubtitle();
      return;
    }

    dom.rightPanelTitle.innerHTML = `
      <span class="thread-back-btn" id="threadBackBtn">\u2190 Back</span>
      <span class="thread-title-label">${escapeHtml(title)}</span>
    `;
    document.getElementById('threadBackBtn')?.addEventListener('click', closeThread);
    updateRightPanelStats();
    updateFeedbackFilterUI();
    updateRightPanelSubtitle();
  }

  function updateRightPanelSubtitle() {
    if (!dom.rightPanelSubtitle) return;

    const shouldShow = isAgentCareersChannel() && !state.threadView;
    if (!shouldShow) {
      dom.rightPanelSubtitle.style.display = 'none';
      dom.rightPanelSubtitle.innerHTML = '';
      return;
    }

    const brina = USERS.brina;
    const avatar = brina?.avatar
      ? `<span class="right-panel-subtitle-avatar avatar-photo"><img src="${escapeHtml(brina.avatar)}" alt="${escapeHtml(brina.name)}"></span>`
      : `<span class="right-panel-subtitle-avatar default-avatar">${escapeHtml(brina?.initials || 'B')}</span>`;

    dom.rightPanelSubtitle.style.display = 'flex';
    dom.rightPanelSubtitle.innerHTML = `
      <span>This channel is private and visible only to</span>
      <span class="right-panel-subtitle-user">
        ${avatar}
        <span>${escapeHtml(brina?.name || 'Brina')}</span>
      </span>
    `;
  }

  function openFeedbackFollowupThread(sourceMsgId = null, versionId = null) {
    const resolvedSourceMsgId = sourceMsgId || state.recordingMsgEl?.dataset.msgId;
    if (!resolvedSourceMsgId) return;

    if (!state.recordingMsgEl || state.recordingMsgEl.dataset.msgId !== resolvedSourceMsgId) {
      state.recordingMsgEl = dom.messageList.querySelector(`[data-msg-id="${resolvedSourceMsgId}"]`);
    }

    const sourceMsg = findChannelMessage(resolvedSourceMsgId);
    const resolvedVersionId = versionId || sourceMsg?.feedbackFollowupVersionId || state.feedbackFollowupVersionId;
    if (!state.recordingMsgEl || !resolvedVersionId) return;

    state.feedbackFollowupVersionId = resolvedVersionId;

    state.feedbackThreadSnapshot = {
      html: dom.messageList.innerHTML,
      title: dom.rightPanelTitle.innerHTML,
      placeholder: dom.messageInput.placeholder,
    };

    setThreadPanelTitle('Thread', { forceBack: true });
    dom.messageList.innerHTML = '';

    const parentEl = state.recordingMsgEl.cloneNode(true);
    parentEl.querySelector('.feedback-followup-thread')?.remove();
    parentEl.querySelector('.message-hover-actions')?.remove();
    parentEl.classList.remove('gathering-focus', 'feedback-source-message');
    parentEl.style.borderBottom = '1px solid var(--border)';
    parentEl.style.paddingBottom = '12px';
    parentEl.style.marginBottom = '8px';
    dom.messageList.appendChild(parentEl);

    const readyEl = createVersionReadyElement(resolvedVersionId);
    readyEl.querySelector('.changes-list').innerHTML = getVersionChangeSummary(resolvedVersionId)
      .map((item) => `<li>${item}</li>`)
      .join('');
    dom.messageList.appendChild(readyEl);

    dom.messageInput.placeholder = 'Reply…';
    updateRightPanelStats();
    scrollToBottom();
  }

  function markFeedbackSourceMessage() {
    if (!state.recordingMsgEl) return;

    state.recordingMsgEl.classList.add('feedback-source-message');
    const msgContent = state.recordingMsgEl.querySelector('.msg-content');
    const msgBody = state.recordingMsgEl.querySelector('.msg-body');
    if (!msgContent || !msgBody || msgContent.querySelector('.feedback-source-badge')) return;

    const badge = document.createElement('div');
    badge.className = 'feedback-source-badge';
    badge.textContent = 'Source feedback';
    msgContent.insertBefore(badge, msgBody);
  }

  function showStickySummary(summaryEl) {
    summaryEl.classList.add('sticky-summary-message');
    dom.threadStickySummary.innerHTML = '';
    dom.threadStickySummary.appendChild(summaryEl);
    dom.threadStickySummary.classList.add('visible');
  }

  function showVersionSummary(versionId, sourceMsgId = null) {
    if (sourceMsgId) {
      const channel = getCurrentChannelConfig();
      const threadId = channel ? findTopLevelThreadId(channel.messages, sourceMsgId) || sourceMsgId : sourceMsgId;
      openThread(threadId);
      state.recordingMsgEl = dom.messageList.querySelector(`[data-msg-id="${sourceMsgId}"]`);
    }

    state.activeSummaryVersion = versionId;
    const summaryEl = createPopcornSummaryElement();
    markFeedbackSourceMessage();
    showStickySummary(summaryEl);
    gsap.fromTo(summaryEl, { opacity: 0, y: 16, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'back.out(1.2)' });
    startPanelAttentionPulse();
  }

  function focusGatheredFeedbackThread() {
    if (!state.recordingMsgEl) return;

    if (state.recordingMsgEl.classList.contains('gathering-focus')) {
      setThreadPanelTitle('Gathering feedback');
      return;
    }

    setThreadPanelTitle('Gathering feedback');

    const recordingEl = state.recordingMsgEl;
    const otherMessages = [...dom.messageList.querySelectorAll('.message')].filter((el) => el !== recordingEl);
    const startTop = recordingEl.getBoundingClientRect().top;

    dom.messageList.prepend(recordingEl);

    const endTop = recordingEl.getBoundingClientRect().top;
    const deltaY = startTop - endTop;

    recordingEl.classList.add('gathering-focus');
    otherMessages.forEach((el) => el.classList.add('gathering-hidden'));

    gsap.killTweensOf([recordingEl, ...otherMessages, dom.messageList]);
    gsap.to(dom.messageInputContainer, {
      opacity: 0,
      y: 8,
      height: 0,
      paddingTop: 0,
      paddingBottom: 0,
      duration: 0.22,
      ease: 'power2.out',
      pointerEvents: 'none',
    });
    dom.messageList.scrollTop = 0;
    gsap.to(dom.messageList, {
      scrollTop: 0,
      duration: 0.4,
      ease: 'power2.out',
    });

    gsap.fromTo(recordingEl, {
      y: deltaY,
    }, {
      y: 0,
      duration: 0.48,
      ease: 'power3.out',
      clearProps: 'transform',
    });

    gsap.to(otherMessages, {
      opacity: 0,
      y: -12,
      height: 0,
      marginTop: 0,
      marginBottom: 0,
      paddingTop: 0,
      paddingBottom: 0,
      duration: 0.3,
      stagger: 0.04,
      ease: 'power2.inOut',
      onComplete() {
        otherMessages.forEach((el) => {
          el.style.display = 'none';
        });
      },
    });
  }

  function restoreGatheredFeedbackThread() {
    const recordingEl = state.recordingMsgEl;
    if (!recordingEl) {
      setThreadPanelTitle('Thread');
      return;
    }

    const hiddenMessages = [...dom.messageList.querySelectorAll('.gathering-hidden')];
    const isFocused = recordingEl.classList.contains('gathering-focus');

    if (!isFocused && hiddenMessages.length === 0) {
      setThreadPanelTitle('Thread');
      gsap.set(dom.messageInputContainer, {
        clearProps: 'opacity,transform,height,paddingTop,paddingBottom,pointerEvents',
      });
      return;
    }

    setThreadPanelTitle('Thread');

    hiddenMessages.forEach((el) => {
      el.style.display = '';
      el.classList.remove('gathering-hidden');
      gsap.set(el, {
        opacity: 0,
        y: -10,
        clearProps: 'height,marginTop,marginBottom,paddingTop,paddingBottom',
      });
    });

    const startTop = recordingEl.getBoundingClientRect().top;
    dom.messageList.appendChild(recordingEl);
    const endTop = recordingEl.getBoundingClientRect().top;
    const deltaY = startTop - endTop;

    recordingEl.classList.remove('gathering-focus');

    gsap.killTweensOf([recordingEl, ...hiddenMessages, dom.messageList]);
    gsap.fromTo(recordingEl, {
      y: deltaY,
    }, {
      y: 0,
      duration: 0.42,
      ease: 'power3.out',
      clearProps: 'transform',
    });

    gsap.to(hiddenMessages, {
      opacity: 1,
      y: 0,
      duration: 0.28,
      stagger: 0.03,
      ease: 'power2.out',
      clearProps: 'opacity,transform',
    });

    gsap.to(dom.messageList, {
      scrollTop: dom.messageList.scrollHeight,
      duration: 0.38,
      ease: 'power2.out',
    });

    gsap.fromTo(dom.messageInputContainer, {
      opacity: 0,
      y: 8,
      height: 0,
      paddingTop: 0,
      paddingBottom: 0,
      pointerEvents: 'none',
    }, {
      opacity: 1,
      y: 0,
      height: 'auto',
      paddingTop: '',
      paddingBottom: '',
      duration: 0.24,
      ease: 'power2.out',
      clearProps: 'opacity,transform,height,paddingTop,paddingBottom,pointerEvents',
    });
  }

  function resolveActiveSummary(versionId) {
    if (!state.activeSummaryVersion) return;
    const sourceMsgId = markFeedbackImplemented(versionId);
    dismissActiveSummary();

    if (sourceMsgId && state.threadView === sourceMsgId) {
      openThread(sourceMsgId);
    }
  }

  function switchChannel(channelId) {
    const channel = CHANNELS.find((c) => c.id === channelId);
    if (!channel) return;

    closeThreadOptionsMenu();
    if (!isCareersPrototypeChannel(channelId)) {
      cancelActiveUpdateFlow({ silent: true });
    }

    if (!supportsFeedbackCapture(channelId)) {
      state.showFeedbackOnly = false;
    }

    state.currentChannel = channelId;
    state.threadView = null;
    stopPanelAttentionPulse();
    resetFeedbackSessionIntro();
    resetFeedbackCaptureUI();
    closeFeedbackReviewModal();

    // Update sidebar active
    $$('.channel-item').forEach((el) => {
      el.classList.toggle('active', el.dataset.channel === channelId);
    });

    // Update input placeholder
    dom.messageInput.placeholder = getComposerPlaceholder(channel);
    dom.channelChatInput.placeholder = `Message #${channel.name}\u2026`;

    // Show/hide prototype vs placeholder
    const isPrototype = channel.type === 'prototype';
    const isFullChat = isFullChatChannel(channelId);
    const isAgentChannel = isAgentCareersChannel(channelId);
    dom.canvasArea.style.display = isFullChat ? 'none' : 'flex';
    dom.channelChatView.style.display = isFullChat ? 'flex' : 'none';
    dom.canvasToolbarShell.style.display = isPrototype ? 'flex' : 'none';
    if (dom.prototypeControlsShell) {
      dom.prototypeControlsShell.style.display = isPrototype ? 'flex' : 'none';
    }
    dom.prototypeFrame.style.display = isPrototype ? 'block' : 'none';
    dom.chatPlaceholder.style.display = !isPrototype && !isFullChat ? 'flex' : 'none';
    dom.captureSlot.style.display = isPrototype && supportsFeedbackCapture(channelId) ? 'flex' : 'none';
    dom.audioCaptureSlot.style.display = supportsComposerAudioCapture(channelId) ? 'flex' : 'none';
    dom.composerCommandSplit.style.display = (isCareersPrototypeChannel(channelId) || isAgentChannel || isArchitectureDocChannel(channelId)) ? 'inline-flex' : 'none';
    dom.btnAgentModel.style.display = isAgentChannel ? 'inline-flex' : 'none';
    dom.btnCapture.style.display = isPrototype && supportsFeedbackCapture(channelId) ? 'flex' : 'none';
    dom.audioCaptureSplit.style.display = supportsComposerAudioCapture(channelId) ? 'inline-flex' : 'none';
    dom.recordingPill.classList.remove('visible');
    dom.audioRecordingPill.classList.remove('visible');

    if (isPrototype) {
      if (isCareersFamilyPrototypeChannel(channelId)) {
        syncPrototypeCanvas();
      } else {
        renderStaticPrototypeChannel(channelId);
      }
    } else {
      closeVersionMenu();
      dom.versionDropdown.style.display = 'none';
      dom.publishSplit.style.display = 'none';
      dom.captureSlot.style.display = 'none';
      if (dom.prototypeControlsShell) {
        dom.prototypeControlsShell.style.display = 'none';
      }
      dom.audioCaptureSlot.style.display = 'none';
      dom.btnAgentModel.style.display = 'none';
      // Set placeholder icon from channel
      dom.chatPlaceholder.querySelector('.placeholder-icon').textContent = channel.icon || '\uD83D\uDCAC';
    }

    if (isFullChat) {
      renderChannelChatSurface(channel);
      renderThreadEmptyState();
      setRightPanelCollapsed(true);
    } else {
      renderMessages(channel);
      setRightPanelCollapsed(false);
      if (isCareersPrototypeChannel(channelId)) {
        triggerInitialBenThreadFlow();
      }
    }

    // Right panel title
    setThreadPanelTitle('Thread');
    updateFeedbackFilterUI();
    dom.messageInput.placeholder = isAgentChannel
      ? 'Ask Agent Careers page…'
      : getComposerPlaceholder(channel);

    // Animate channel switch
    gsap.fromTo(isFullChat ? dom.channelChatView : dom.canvasArea, { opacity: 0.5, y: 6 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });
    gsap.fromTo(isFullChat ? dom.channelChatList : dom.messageList, { opacity: 0.5, x: 6 }, { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out' });
    updateFeedbackSessionModalCopy();
    updateThreadActionBar();
  }

  // ============================================
  // PROTOTYPE VERSIONS
  // ============================================
  function isPublishedVersion(versionId) {
    return state.publishedVersions.includes(versionId);
  }

  function getBrinaVersionNumber(versionId) {
    if (versionId === 'brina') return 1;
    const match = /^brina-v(\d+)$/.exec(String(versionId || ''));
    return match ? Number(match[1]) : null;
  }

  function getBrinaVersionId(versionNumber) {
    if (!Number.isFinite(versionNumber) || versionNumber <= 1) return 'brina';
    return `brina-v${versionNumber}`;
  }

  function isBrinaVersion(versionId) {
    return Number.isFinite(getBrinaVersionNumber(versionId));
  }

  function getLatestPublishedBrinaVersionNumber() {
    const publishedBrinaNumbers = state.publishedVersions
      .map((versionId) => getBrinaVersionNumber(versionId))
      .filter((value) => Number.isFinite(value));
    if (!publishedBrinaNumbers.length) return 1;
    return Math.max(...publishedBrinaNumbers);
  }

  function ensureBrinaVersionCatalogEntry(versionId) {
    if (VERSION_CATALOG[versionId]) return;
    const versionNumber = getBrinaVersionNumber(versionId);
    if (!Number.isFinite(versionNumber) || versionNumber <= 1) return;
    VERSION_CATALOG[versionId] = {
      id: versionId,
      title: `Brina V${versionNumber}`,
      description: `Brina's v${versionNumber} pass`,
      source: 'Brina',
      getHtml: () => PROTOTYPE_BRINA_V2_HTML,
    };
  }

  function getPublishedVersionNumber(versionId) {
    const brinaVersionNumber = getBrinaVersionNumber(versionId);
    if (Number.isFinite(brinaVersionNumber)) return brinaVersionNumber;
    if (versionId === 'martin-v2a') return '2 A';
    if (versionId === 'ben') return state.publishedVersions.includes('ben') ? '1 A' : null;
    return null;
  }

  function getVersionLabel(versionId) {
    const brinaVersionNumber = getBrinaVersionNumber(versionId);
    if (Number.isFinite(brinaVersionNumber)) return `V${brinaVersionNumber}`;
    if (versionId === 'martin-v2a') return 'V2 A';
    if (versionId === 'ben') return 'V1 A';
    if (versionId === 'v0') return 'V0';
    return VERSION_CATALOG[versionId].title;
  }

  function getVersionDescription(versionId) {
    if (isBrinaVersion(versionId)) {
      return versionId === state.liveVersion ? '(Brina) · Live' : '(Brina)';
    }
    if (versionId === 'martin-v2a') {
      return state.publishedVersions.includes('martin-v2a') ? '(Martin)' : '(Martin) · Preview';
    }
    if (versionId === 'ben') {
      return versionId === state.liveVersion ? '(Ben) · Live' : '(Ben)';
    }
    if (versionId === 'v0') return VERSION_CATALOG.v0.description;
    if (isPublishedVersion(versionId)) {
      return `${VERSION_CATALOG[versionId].source}'s published version`;
    }
    return `${VERSION_CATALOG[versionId].source}'s preview`;
  }

  function getVersionCreatorId(versionId) {
    if (isBrinaVersion(versionId)) return 'brina';
    if (versionId === 'ben') return 'ben';
    if (versionId === 'martin-v2a') return 'martin';
    return 'brina';
  }

  function formatVersionPublishedOn(versionId) {
    const publishedAt = state.versionPublishedAt?.[versionId];
    if (!publishedAt) return '--';
    return new Date(publishedAt).toLocaleString([], {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function getVersionAuthorVerb(versionId) {
    return getVersionLabel(versionId) === 'V1' ? 'Created' : 'Updated';
  }

  function renderVersionCreatorAvatar(userId) {
    const user = USERS[userId];
    if (user?.avatar) {
      return `
        <span class="version-author-avatar has-photo">
          <img src="${escapeHtml(user.avatar)}" alt="${escapeHtml(user.name)}">
        </span>
      `;
    }

    const initial = user?.initials || '?';
    return `<span class="version-author-avatar">${escapeHtml(initial)}</span>`;
  }

  function renderPrototypeVersion(versionId) {
    renderPrototypeHtml(VERSION_CATALOG[versionId].getHtml());
  }

  function renderPrototypeHtml(html) {
    const nextIframe = document.createElement('iframe');
    nextIframe.id = 'prototypeIframe';
    nextIframe.setAttribute('sandbox', 'allow-scripts');
    nextIframe.srcdoc = html;
    dom.prototypeFrame.replaceChild(nextIframe, dom.prototypeIframe);
    dom.prototypeIframe = nextIframe;
  }

  function getVisiblePrototypeVersion() {
    return state.previewVersion ?? state.currentVersion;
  }

  function isDraftPreviewActive() {
    return state.previewVersion !== null && !isPublishedVersion(state.previewVersion);
  }

  function syncPrototypeCanvas() {
    renderPrototypeVersion(getVisiblePrototypeVersion());
    updateVersionUI();
  }

  function getPrimaryToolbarAction() {
    if (state.currentVersion === 'v0' && state.liveVersion !== 'v0' && !isDraftPreviewActive()) {
      return 'restore-v0';
    }
    return 'capture-feedback';
  }

  function renderCaptureFeedbackButton() {
    dom.btnCapture.innerHTML = `
      <svg class="capture-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l7.2 17.6 2.6-7.7 7.7-2.6L3 3z"/><path d="M10.2 20.6l3.2-6.3"/><path d="M12.8 12.9L20.6 10.2"/></svg>
      <span class="capture-label">Talk through</span>
      <span class="capture-shortcut">R</span>
    `;
  }

  function updatePrimaryToolbarAction() {
    dom.btnCapture.classList.remove('is-placeholder');
    dom.btnCapture.classList.remove('is-capture-compact');
    dom.btnCapture.removeAttribute('aria-disabled');

    const action = getPrimaryToolbarAction();
    if (action === 'restore-v0') {
      dom.btnCapture.innerHTML = `
        <svg class="mic-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7v6h6"/><path d="M21 17V11h-6"/><path d="M21 11a8 8 0 0 0-14.9-4"/><path d="M3 13a8 8 0 0 0 14.9 4"/></svg>
        <span>Restore original v0</span>
      `;
      dom.btnCapture.title = 'Restore original v0 as the live version';
      return;
    }

    renderCaptureFeedbackButton();
    dom.btnCapture.title = 'Talk through feedback';
  }

  function resetFeedbackSessionIntro() {
    state.isCapturePreparing = false;
    if (dom.feedbackSessionOverlay) {
      dom.feedbackSessionOverlay.style.display = 'none';
      dom.feedbackSessionOverlay.classList.remove('visible');
    }
    dom.btnCapture.classList.remove('is-ready');
    updatePrimaryToolbarAction();
  }

  function getVersionOptions() {
    const brinaOptions = state.publishedVersions
      .filter((versionId) => isBrinaVersion(versionId))
      .sort((a, b) => (getBrinaVersionNumber(b) || 0) - (getBrinaVersionNumber(a) || 0))
      .map((versionId) => ({
        value: versionId,
        title: getVersionLabel(versionId),
        description: versionId === state.liveVersion ? '(Brina) · Live' : '(Brina)',
      }));

    return [
      ...brinaOptions,
      ...((state.hasMartinV2IdeaReady || state.publishedVersions.includes('martin-v2a'))
        ? [{
            value: 'martin-v2a',
            title: '↳ V2 A',
            description: state.publishedVersions.includes('martin-v2a') ? '(Martin)' : '(Martin) · Preview',
          }]
        : []),
    ];
  }

  function setVersionButtonSimple(title, meta = '') {
    dom.versionBtn.classList.remove('is-avatar-only');
    dom.versionBtn.classList.remove('is-rich');
    const versionCopy = dom.versionBtn?.querySelector('.version-btn-copy');
    if (versionCopy) versionCopy.style.display = 'flex';
    if (dom.versionKicker) dom.versionKicker.style.display = 'inline';
    if (dom.versionBtnAvatarSlot) {
      dom.versionBtnAvatarSlot.style.display = 'none';
      dom.versionBtnAvatarSlot.innerHTML = '';
    }
    dom.versionLabel.textContent = title;
    if (dom.versionMeta) {
      const hasMeta = Boolean(meta);
      dom.versionMeta.style.display = hasMeta ? 'block' : 'none';
      dom.versionMeta.textContent = hasMeta ? meta : '';
    }
  }

  function setVersionButtonRich(versionId) {
    const sourceName = VERSION_CATALOG[versionId]?.source || 'Brina';
    const verb = getVersionAuthorVerb(versionId);
    const meta = `${getVersionLabel(versionId)} Published on: ${formatVersionPublishedOn(versionId)}`;

    dom.versionBtn.classList.remove('is-avatar-only');
    dom.versionBtn.classList.add('is-rich');
    const versionCopy = dom.versionBtn?.querySelector('.version-btn-copy');
    if (versionCopy) versionCopy.style.display = 'flex';
    if (dom.versionKicker) dom.versionKicker.style.display = 'none';
    if (dom.versionBtnAvatarSlot) {
      dom.versionBtnAvatarSlot.style.display = 'inline-flex';
      dom.versionBtnAvatarSlot.innerHTML = renderVersionCreatorAvatar(getVersionCreatorId(versionId));
    }
    dom.versionLabel.textContent = `${verb} by ${sourceName}`;
    if (dom.versionMeta) {
      dom.versionMeta.style.display = 'block';
      dom.versionMeta.textContent = meta;
    }
  }

  function setVersionButtonAvatarOnly(versionId) {
    dom.versionBtn.classList.remove('is-rich');
    dom.versionBtn.classList.add('is-avatar-only');

    if (dom.versionKicker) dom.versionKicker.style.display = 'none';
    const versionCopy = dom.versionBtn?.querySelector('.version-btn-copy');
    if (versionCopy) versionCopy.style.display = 'none';

    if (dom.versionBtnAvatarSlot) {
      dom.versionBtnAvatarSlot.style.display = 'inline-flex';
      dom.versionBtnAvatarSlot.innerHTML = renderVersionCreatorAvatar(getVersionCreatorId(versionId));
    }

    dom.versionLabel.textContent = getVersionLabel(versionId);
    if (dom.versionMeta) {
      dom.versionMeta.style.display = 'none';
      dom.versionMeta.textContent = '';
    }

    const a11yLabel = `${getVersionLabel(versionId)}. Open version list`;
    dom.versionBtn.setAttribute('aria-label', a11yLabel);
    dom.versionBtn.title = a11yLabel;
  }

  function updateVersionUI() {
    if (!isCareersFamilyPrototypeChannel()) {
      const staticOptions = getStaticVersionOptions();
      const selectedVersionId = getSelectedStaticVersion();
      const selectedVersion = staticOptions.find((option) => option.id === selectedVersionId) || staticOptions[0];

      closeVersionMenu();
      dom.versionDropdown.style.display = selectedVersion ? 'inline-block' : 'none';
      dom.publishSplit.style.display = 'none';
      dom.captureSlot.style.display = 'flex';
      dom.btnCapture.style.display = 'flex';
      renderCaptureFeedbackButton();
      if (supportsFeedbackCapture()) {
        dom.btnCapture.classList.remove('is-placeholder');
        dom.btnCapture.removeAttribute('aria-disabled');
        dom.btnCapture.title = 'Talk through feedback';
      } else {
        dom.btnCapture.classList.add('is-placeholder');
        dom.btnCapture.setAttribute('aria-disabled', 'true');
        dom.btnCapture.title = 'Talk through is only active on careers and popcorn-feedback';
      }
      setVersionButtonAvatarOnly(selectedVersion?.id || selectedVersionId || 'v0');
      dom.versionMenu.innerHTML = staticOptions.map((option, index) => {
        const isActive = option.id === selectedVersionId;
        return `
          <button
            class="version-menu-item ${isActive ? 'active' : ''}"
            data-version="${option.id}"
            type="button"
            role="option"
            aria-selected="${isActive}"
            tabindex="${index === 0 ? '0' : '-1'}"
          >
            <span class="version-item-copy">
              <span class="version-item-title">${option.title}</span>
              <span class="version-item-desc">${option.description}</span>
            </span>
            <span class="check">${isActive ? '\u2713' : ''}</span>
          </button>
        `;
      }).join('');
      updateFeedbackFilterUI();
      return;
    }

    setVersionButtonAvatarOnly(state.currentVersion);
    dom.versionBtn.setAttribute('aria-expanded', 'false');
    updatePrimaryToolbarAction();
    dom.versionDropdown.style.display = 'inline-block';
    dom.publishSplit.style.display = isDraftPreviewActive() ? 'inline-flex' : 'none';
    if (isDraftPreviewActive()) {
      closeVersionMenu();
      dom.versionDropdown.style.display = 'none';
    }

    // Rebuild menu
    const menuOptions = (() => {
      const options = getVersionOptions();
      const activeIndex = options.findIndex((option) => option.value === state.currentVersion);
      if (activeIndex <= 0) return options;
      const [activeOption] = options.splice(activeIndex, 1);
      return [activeOption, ...options];
    })();

    const items = menuOptions.map((option, index) => {
      const isActive = state.currentVersion === option.value;
      const isCurrentEntry = isActive && index === 0;
      const isPublishedOption = isPublishedVersion(option.value);
      const authorVerb = getVersionAuthorVerb(option.value);
      const promoteAction = isCareersPrototypeChannel() && !isCurrentEntry
        ? `
          <span
            class="version-hover-update"
            role="button"
            tabindex="-1"
            data-action="version-promote"
            data-version="${option.value}"
            aria-label="Promote ${option.title}"
          >
            <span class="version-hover-update-icon" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 19V6"></path>
                <path d="M6 12l6-6 6 6"></path>
              </svg>
            </span>
            <span>Promote</span>
          </span>
        `
        : '';
      const currentTag = isCareersPrototypeChannel() && isCurrentEntry
        ? '<span class="version-current-tag">Current</span>'
        : '';
      const rightIndicator = currentTag || `<span class="check">${isActive ? '\u2713' : ''}</span>`;
      const optionContent = isPublishedOption
        ? `
          <span class="version-item-rich">
            ${renderVersionCreatorAvatar(getVersionCreatorId(option.value))}
            <span class="version-item-rich-copy">
              <span class="version-item-rich-title">${authorVerb} by ${escapeHtml(VERSION_CATALOG[option.value]?.source || 'Brina')}</span>
              <span class="version-item-rich-meta">${escapeHtml(
                `${option.title} Published on: ${formatVersionPublishedOn(option.value)}`
              )}</span>
            </span>
          </span>
        `
        : `
          <span class="version-item-copy">
            <span class="version-item-title">${option.title}</span>
            <span class="version-item-desc">${option.description}</span>
          </span>
        `;
      return `
        <button
          class="version-menu-item ${isActive ? 'active' : ''} ${promoteAction ? 'has-update-action' : ''}"
          data-version="${option.value}"
          type="button"
          role="option"
          aria-selected="${isActive}"
          tabindex="${index === 0 ? '0' : '-1'}"
        >
          ${optionContent}
          ${promoteAction}
          ${rightIndicator}
        </button>
      `;
    }).join('');
    dom.versionMenu.innerHTML = items;
    updateFeedbackFilterUI();
  }

  function closeVersionMenu() {
    dom.versionMenu.classList.remove('open');
    dom.versionBtn.setAttribute('aria-expanded', 'false');
  }

  function startPanelAttentionPulse() {
    if (!state.isFullscreen) return;
    if (!dom.btnTogglePanel) return;
    state.isPanelAttentionActive = true;
    dom.btnTogglePanel.classList.add('attention-pulse');
  }

  function stopPanelAttentionPulse() {
    state.isPanelAttentionActive = false;
    if (!dom.btnTogglePanel) return;
    dom.btnTogglePanel.classList.remove('attention-pulse');
  }

  function openRightPanel() {
    setRightPanelCollapsed(false);
  }

  function showPublishedVersion(versionId) {
    state.currentVersion = versionId;
    state.previewVersion = null;
    syncPrototypeCanvas();
    if (state.showFeedbackOnly) {
      refreshCurrentConversationView();
    }
  }

  function previewPrototypeVersion(versionId) {
    state.previewVersion = versionId;
    syncPrototypeCanvas();
  }

  function cancelPreviewVersion() {
    if (!state.previewVersion) return;
    state.previewVersion = null;
    syncPrototypeCanvas();
    resolveActiveSummary(state.liveVersion);
    showToast('\u21A9\uFE0F', 'Returned to the published version.');
  }

  function restoreOriginalVersion() {
    state.liveVersion = 'v0';
    state.currentVersion = 'v0';
    state.previewVersion = null;
    syncPrototypeCanvas();
    addSystemNote('Restored original v0 as the live version');
    showToast('\u21A9\uFE0F', 'Original v0 restored as the live version.');
  }

  function focusVersionOption(index) {
    const items = [...dom.versionMenu.querySelectorAll('.version-menu-item')];
    if (!items.length) return;

    const nextIndex = ((index % items.length) + items.length) % items.length;
    items.forEach((item, itemIndex) => {
      item.setAttribute('tabindex', itemIndex === nextIndex ? '0' : '-1');
    });
    items[nextIndex].focus();
  }

  function openVersionMenu(preferredIndex) {
    if (!dom.versionDropdown || dom.versionDropdown.style.display === 'none') return;

    dom.versionMenu.classList.add('open');
    dom.versionBtn.setAttribute('aria-expanded', 'true');

    const items = [...dom.versionMenu.querySelectorAll('.version-menu-item')];
    if (!items.length) return;

    let targetIndex = preferredIndex;
    if (typeof targetIndex !== 'number') {
      targetIndex = items.findIndex((item) => item.getAttribute('aria-selected') === 'true');
    }
    focusVersionOption(targetIndex < 0 ? 0 : targetIndex);
  }

  function selectVersion(value, options = {}) {
    const { announcePromotion = false, promotedByUserId = null } = options;
    if (!isCareersFamilyPrototypeChannel()) {
      const config = getStaticPrototypeConfig();
      if (!config) return;

      const version = config.versions.find((item) => item.id === value);
      if (!version) return;

      closeVersionMenu();
      state.channelVersionSelections[state.currentChannel] = value;
      renderPrototypeHtml(version.getHtml());
      updateVersionUI();
      return;
    }

    closeVersionMenu();

    showPublishedVersion(value);

    if (announcePromotion) {
      const targetMessages = getActiveMessageCollection();
      if (targetMessages) {
        const promotedMessage = createVersionPromotionMessage(value, promotedByUserId);
        targetMessages.push({
          id: `timeline-${Date.now()}`,
          text: `${getVersionLabel(value)} - promoted`,
          isTimelineMarker: true,
          parentMessageId: promotedMessage.id,
        });
        targetMessages.push(promotedMessage);
        refreshCurrentConversationView();
        scrollToBottom();
      }
      showToast('⬆️', `${getVersionLabel(value)} promoted as current.`);
    }
  }

  function getPreviousPromotableBrinaVersionId() {
    const currentVersionNumber = getBrinaVersionNumber(state.currentVersion);
    const baseVersionNumber = Number.isFinite(currentVersionNumber)
      ? currentVersionNumber
      : getLatestPublishedBrinaVersionNumber();
    const previousVersionNumber = baseVersionNumber - 1;
    if (previousVersionNumber < 1) return null;
    const previousVersionId = getBrinaVersionId(previousVersionNumber);
    return isPublishedVersion(previousVersionId) ? previousVersionId : null;
  }

  // ============================================
  // MESSAGES
  // ============================================
  function isFeedbackMessage(msg) {
    if (!msg || msg.isTimelineMarker || msg.isCookingMessage || msg.hiddenUntilReveal) return false;
    if (Array.isArray(msg.structuredFeedbackItems) && msg.structuredFeedbackItems.length > 0) return true;
    if (msg.isCapturedFeedback) return true;
    if (typeof msg.text !== 'string') return false;

    const text = msg.text.trim();
    if (!text) return false;
    if (/[•]\s/.test(text) || /\n\s*[-•]\s/.test(text)) return true;

    const lower = text.toLowerCase();
    return /(feedback|suggestion|thought|improve|should|cta|hierarchy|copy|layout|scan)/.test(lower);
  }

  function normalizeFeedbackItemText(text) {
    return text
      .replace(/^[•\-]\s*/, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function extractFeedbackItemsFromMessage(msg) {
    if (Array.isArray(msg.structuredFeedbackItems) && msg.structuredFeedbackItems.length > 0) {
      return msg.structuredFeedbackItems.map(normalizeFeedbackItemText).filter(Boolean);
    }

    const raw = typeof msg.text === 'string' ? msg.text : '';
    const lines = raw.split('\n').map((line) => line.trim()).filter(Boolean);
    const bulletLines = lines
      .filter((line) => /^[-•]\s+/.test(line))
      .map(normalizeFeedbackItemText)
      .filter(Boolean);

    if (bulletLines.length) {
      return bulletLines.slice(0, 6);
    }

    const compact = lines.join(' ');
    const sentences = compact
      .split(/(?<=[.!?])\s+/)
      .map(normalizeFeedbackItemText)
      .filter(Boolean)
      .slice(0, 4);

    if (sentences.length) {
      return sentences;
    }

    const single = normalizeFeedbackItemText(raw);
    return single ? [single] : [];
  }

  function simplifyFeedbackItemForView(text) {
    let simplified = normalizeFeedbackItemText(text);
    if (!simplified) return '';

    simplified = simplified
      .replace(/\([^)]*\)/g, '')
      .replace(/\b(i think|i would|we should|maybe|just|overall|a little|kind of|sort of)\b/gi, '')
      .replace(/\b(primary action|call to action)\b/gi, 'CTA')
      .replace(/\brole cards?\b/gi, 'job cards')
      .replace(/\bsubtitle copy|supporting paragraph\b/gi, 'supporting copy')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/^[—\-:;,.\s]+/, '')
      .replace(/[—\-:;,.\s]+$/, '');

    const words = simplified.split(' ').filter(Boolean);
    if (words.length > 12) {
      simplified = words.slice(0, 12).join(' ');
    }

    if (!simplified) return '';
    return simplified.charAt(0).toUpperCase() + simplified.slice(1);
  }

  function simplifyFeedbackItemsForView(items, msg) {
    const concise = [];
    const seen = new Set();

    items.forEach((item) => {
      const next = simplifyFeedbackItemForView(item);
      if (!next) return;
      const key = next.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      concise.push(next);
    });

    if (concise.length) {
      return concise.slice(0, 4);
    }

    const text = String(msg?.text || '').toLowerCase();
    const fallback = [];

    if (/cta|apply|join/.test(text)) fallback.push('Make CTA warmer and clearer');
    if (/card|role|metadata|hierarchy/.test(text)) fallback.push('Improve job card hierarchy and scanability');
    if (/copy|subtitle|intro|support/.test(text)) fallback.push('Tighten supporting copy');

    if (!fallback.length) fallback.push('Summarize feedback into clear, actionable changes');
    return fallback.slice(0, 3);
  }

  function getVersionScopedFeedbackMessages(messages) {
    const targetVersionId = getFeedbackNotesTargetVersionId();
    const feedbackWindow = getFeedbackWindowForVersion(targetVersionId);

    return (messages || []).filter((msg) => {
      if (!isFeedbackMessage(msg)) return false;
      if (!msg.user || USERS[msg.user]?.isBot) return false;
      const createdAt = getMessageCreatedAt(msg);
      if (feedbackWindow.startAt > 0 && createdAt < feedbackWindow.startAt) return false;
      if (Number.isFinite(feedbackWindow.endAt) && createdAt >= feedbackWindow.endAt) return false;
      return true;
    });
  }

  function getRenderableMessages(messages) {
    const base = (messages || []).filter((msg) => !msg.hiddenUntilReveal);
    if (!state.showFeedbackOnly || !shouldShowFeedbackToggle()) return base;

    const scoped = getVersionScopedFeedbackMessages(base);
    if (state.groupFeedbackByUser) {
      return getGroupedFeedbackMessages(scoped);
    }
    return scoped;
  }

  function getGroupedFeedbackMessages(messages) {
    const groups = new Map();
    const order = [];

    (messages || []).forEach((msg) => {
      if (!groups.has(msg.user)) {
        groups.set(msg.user, {
          id: `feedback-group-${msg.user}-${Date.now()}-${order.length}`,
          user: msg.user,
          text: '',
          time: msg.time || '',
          reactions: [],
          structuredFeedbackItems: [],
          isCapturedFeedback: true,
        });
        order.push(msg.user);
      }

      const grouped = groups.get(msg.user);
      grouped.structuredFeedbackItems.push(...extractFeedbackItemsFromMessage(msg));
      grouped.time = msg.time || grouped.time;
    });

    return order.map((userId) => {
      const grouped = groups.get(userId);
      grouped.structuredFeedbackItems = simplifyFeedbackItemsForView(grouped.structuredFeedbackItems, grouped);
      return grouped;
    });
  }

  function renderMessagesInto(container, messages) {
    container.innerHTML = '';

    getRenderableMessages(messages).forEach((msg) => {
      const el = createRenderedItemElement(msg);
      container.appendChild(el);
    });

    scrollElementToBottom(container);
  }

  function renderMessages(channel) {
    renderMessagesInto(dom.messageList, channel.messages);
    updateRightPanelStats();
    updateThreadActionBar();
  }

  function createTimelineMarkerElement(msg) {
    const div = document.createElement('div');
    div.className = 'system-note timeline-note';
    div.textContent = msg.text;
    return div;
  }

  function createRenderedItemElement(msg) {
    if (msg.isTimelineMarker) {
      return createTimelineMarkerElement(msg);
    }
    return createMessageElement(msg);
  }

  function findMessageInCollection(messages, msgId) {
    for (const msg of messages || []) {
      if (msg.id === msgId) return msg;
      if (msg.replies?.length) {
        const nested = findMessageInCollection(msg.replies, msgId);
        if (nested) return nested;
      }
    }
    return null;
  }

  function findTopLevelThreadId(messages, msgId) {
    for (const msg of messages || []) {
      if (msg.id === msgId) return msg.id;
      if (findMessageInCollection(msg.replies, msgId)) return msg.id;
    }
    return null;
  }

  function removeMessageFromCollection(messages, msgId) {
    if (!messages?.length) return false;

    const index = messages.findIndex((msg) => msg.id === msgId);
    if (index !== -1) {
      messages.splice(index, 1);
      return true;
    }

    return messages.some((msg) => removeMessageFromCollection(msg.replies, msgId));
  }

  function resizeTextarea(textarea, maxHeight = 180) {
    if (!textarea) return;
    const effectiveMaxHeight = textarea === dom.messageInput ? 260 : maxHeight;
    textarea.style.overflowY = 'hidden';
    textarea.style.height = 'auto';
    const nextHeight = Math.min(textarea.scrollHeight, effectiveMaxHeight);
    textarea.style.height = nextHeight + 'px';
    textarea.style.overflowY = textarea.scrollHeight > effectiveMaxHeight ? 'auto' : 'hidden';
  }

  function getActiveMessageCollection() {
    const channel = getCurrentChannelConfig();
    if (!channel) return null;

    if (state.threadView) {
      const parent = findMessageInCollection(channel.messages, state.threadView);
      if (!parent) return null;
      parent.replies = parent.replies || [];
      return parent.replies;
    }

    return channel.messages;
  }

  function keepActiveUpdateStatusMostRecent() {
    const flow = state.activeUpdateFlow;
    if (!flow?.targetMessages || !flow.statusMessageId) return;
    const messages = flow.targetMessages;
    const statusIndex = messages.findIndex((msg) => msg.id === flow.statusMessageId);
    if (statusIndex === -1 || statusIndex === messages.length - 1) return;
    const [statusMessage] = messages.splice(statusIndex, 1);
    messages.push(statusMessage);
  }

  function refreshCurrentConversationView() {
    const channel = getCurrentChannelConfig();
    if (!channel) return;
    keepActiveUpdateStatusMostRecent();

    if (state.threadView) {
      openThread(state.threadView);
      return;
    }

    renderMessages(channel);
  }

  function updateThreadActionBar() {}

  function getMatchingSlashCommands(value = dom.messageInput.value) {
    // Slash suggestions are intentionally disabled; direct slash commands still work on send.
    return [];
  }

  function closeSlashCommandMenu() {
    state.slashMenuIndex = 0;
    if (!dom.slashCommandMenu) return;
    dom.slashCommandMenu.style.display = 'none';
    dom.slashCommandMenu.innerHTML = '';
  }

  function applySlashCommand(command) {
    dom.messageInput.value = command;
    resizeTextarea(dom.messageInput);
    closeSlashCommandMenu();
    dom.messageInput.focus();
  }

  function renderSlashCommandMenu() {
    if (!dom.slashCommandMenu) return;

    const items = getMatchingSlashCommands();
    if (!items.length) {
      closeSlashCommandMenu();
      return;
    }

    state.slashMenuIndex = Math.max(0, Math.min(state.slashMenuIndex, items.length - 1));
    dom.slashCommandMenu.style.display = 'block';
    dom.slashCommandMenu.innerHTML = items.map((item, index) => `
      <button
        class="slash-command-item ${index === state.slashMenuIndex ? 'highlighted' : ''}"
        type="button"
        data-command="${item.command}"
      >
        <span class="slash-command-icon ${item.iconClass || ''}">${item.icon}</span>
        <span class="slash-command-copy">
          <span class="slash-command-title">${item.command}</span>
          <span class="slash-command-helper">${item.helper}</span>
        </span>
      </button>
    `).join('');
  }

  function clearInQueueTags(messages = [], publishedVersionNumber = Number.POSITIVE_INFINITY) {
    (messages || []).forEach((msg) => {
      const clearOnVersion = Number(msg?.inQueueClearVersion);
      const shouldClearQueuedTag = Boolean(msg?.inQueue) && (
        !Number.isFinite(clearOnVersion) ||
        clearOnVersion <= publishedVersionNumber
      );
      if (shouldClearQueuedTag) {
        delete msg.inQueue;
        delete msg.inQueueClearVersion;
      }
      if (msg?.replies?.length) {
        clearInQueueTags(msg.replies, publishedVersionNumber);
      }
    });
  }

  function clearInQueueTagsForCareersChannel(publishedVersionNumber) {
    const careersChannel = CHANNELS.find((channel) => channel.id === CAREERS_CHANNEL_ID);
    if (!careersChannel) return;
    clearInQueueTags(careersChannel.messages, publishedVersionNumber);
  }

  function finalizeBrinaPublish(targetMessages, versionId = 'brina-v2', sourceMessage = null) {
    ensureBrinaVersionCatalogEntry(versionId);
    publishVersion(versionId, { skipReadyMessage: true });
    const publishedVersionNumber = getBrinaVersionNumber(versionId);

    if (versionId === 'brina-v2') {
      state.hasBrinaV2Published = true;
    } else if (versionId === 'brina-v3') {
      state.hasBrinaV3Published = true;
    }
    clearInQueueTagsForCareersChannel(publishedVersionNumber);

    if (sourceMessage) {
      sourceMessage.implementedVersionId = versionId;
    }

    const versionLabel = getVersionLabel(versionId);
    const versionNumber = getBrinaVersionNumber(versionId);
    const brinaPublishId = `${versionId}-published-${Date.now()}`;
    targetMessages.push({
      id: `timeline-${Date.now()}`,
      text: `${versionLabel} - published`,
      isTimelineMarker: true,
      parentMessageId: brinaPublishId,
    });
    targetMessages.push({
      id: brinaPublishId,
      user: 'brina',
      headerNameOverride: 'New version is live!',
      text: Number.isFinite(versionNumber) && versionNumber >= 3
        ? `I reviewed the queued notes, folded them into this pass, and pushed a cleaner ${versionLabel} update.`
        : 'I moved the primary action higher, gave the role metadata stronger contrast, and tightened the supporting copy so the page feels more decisive.',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      reactions: [],
      sourceBadge: '🍿 popcorn',
    });

    refreshCurrentConversationView();
    showToast('\u2705', `${versionLabel} is now live on the canvas.`);
  }

  function triggerInitialBenThreadFlow() {
    if (!isCareersPrototypeChannel() || state.hasInitialBenThreadFlowStarted || state.hasInitialBenThreadRevealed) return;

    const channel = getCurrentChannelConfig();
    const benSeedMessage = channel?.messages?.find((msg) => msg.id === 'm3');
    if (!channel || !benSeedMessage) return;

    state.hasInitialBenThreadFlowStarted = true;

    setTimeout(() => {
      const firstTypingMessage = {
        id: `initial-ben-typing-${Date.now()}`,
        user: 'ben',
        text: 'Ben is typing',
        time: '10:22 AM',
        reactions: [],
        isCookingMessage: true,
        isEphemeralIntro: true,
      };

      channel.messages.push(firstTypingMessage);
      refreshCurrentConversationView();

      setTimeout(() => {
        const firstTypingIndex = channel.messages.findIndex((msg) => msg.id === firstTypingMessage.id);
        if (firstTypingIndex !== -1) {
          channel.messages.splice(firstTypingIndex, 1);
        }

        const secondTypingMessage = {
          id: `initial-ben-typing-${Date.now()}`,
          user: 'ben',
          text: 'Ben is typing',
          time: '10:22 AM',
          reactions: [],
          isCookingMessage: true,
          isEphemeralIntro: true,
        };

        channel.messages.push(secondTypingMessage);
        refreshCurrentConversationView();

        setTimeout(() => {
          const secondTypingIndex = channel.messages.findIndex((msg) => msg.id === secondTypingMessage.id);
          if (secondTypingIndex !== -1) {
            channel.messages.splice(secondTypingIndex, 1);
          }

          benSeedMessage.hiddenUntilReveal = false;
          state.hasInitialBenThreadRevealed = true;
          refreshCurrentConversationView();
        }, 1000);
      }, 1000);
    }, 2000);
  }

  function triggerBrinaV2PublishFlow(targetMessages, sourceMessage) {
    if (!isCareersPrototypeChannel() || state.hasBrinaV2FlowStarted || !targetMessages || !sourceMessage) return;
    state.hasBrinaV2FlowStarted = true;

    setTimeout(() => {
      finalizeBrinaPublish(targetMessages, 'brina-v2', sourceMessage);
    }, 3000);
  }

  function showUpdateFlowStatus(text, meta = '') {
    // Update progress is rendered as an in-thread status message.
    hideUpdateFlowStatus();
  }

  function hideUpdateFlowStatus() {
    if (!dom.composerUpdateStatus || !dom.composerUpdateStatusTitle || !dom.composerUpdateStatusMeta) return;
    dom.composerUpdateStatus.classList.remove('visible');
    dom.composerUpdateStatus.style.display = 'none';
    dom.composerUpdateStatusTitle.textContent = '';
    dom.composerUpdateStatusMeta.textContent = '';
    dom.composerUpdateStatusMeta.style.display = 'none';
  }

  function updateUpdateFlowStatusMessage(flow, text, meta = '') {
    if (!flow?.targetMessages || !flow.statusMessageId) return;
    const statusMessage = flow.targetMessages.find((msg) => msg.id === flow.statusMessageId);
    if (!statusMessage) return;
    statusMessage.text = text;
    statusMessage.statusMeta = meta || '';
    refreshCurrentConversationView();
  }

  function scheduleUpdateFlowStep(flow, delayMs, callback) {
    const timeoutId = setTimeout(() => {
      if (!state.activeUpdateFlow || state.activeUpdateFlow.id !== flow.id) return;
      callback();
    }, delayMs);
    flow.timeouts.push(timeoutId);
  }

  function cancelActiveUpdateFlow({ silent = false } = {}) {
    const flow = state.activeUpdateFlow;
    if (!flow) return;

    flow.timeouts.forEach((timeoutId) => clearTimeout(timeoutId));
    removeUpdateFlowStatusMessage(flow);
    state.activeUpdateFlow = null;
    hideUpdateFlowStatus();

    if (!silent) {
      showToast('🛑', 'Update canceled.');
    }
  }

  function removeUpdateFlowStatusMessage(flow) {
    if (!flow?.targetMessages || !flow.statusMessageId) return;
    const messageIndex = flow.targetMessages.findIndex((msg) => msg.id === flow.statusMessageId);
    if (messageIndex !== -1) {
      flow.targetMessages.splice(messageIndex, 1);
      refreshCurrentConversationView();
    }
  }

  function applyUpdateQueueTag(message) {
    if (!message || !state.activeUpdateFlow) return message;
    const author = USERS[message.user];
    if (!author || author.isBot) return message;
    message.inQueue = true;
    const targetVersionNumber = Number(state.activeUpdateFlow.targetVersionNumber);
    if (Number.isFinite(targetVersionNumber)) {
      message.inQueueClearVersion = targetVersionNumber + 1;
    }
    return message;
  }

  function triggerBrinaUpdateCommandFlow(targetMessages) {
    if (!isCareersPrototypeChannel() || !targetMessages) return;
    const targetVersionNumber = getLatestPublishedBrinaVersionNumber() + 1;
    const targetVersionId = getBrinaVersionId(targetVersionNumber);
    ensureBrinaVersionCatalogEntry(targetVersionId);

    if (state.activeUpdateFlow) {
      showToast('⏳', 'Update is already in progress.');
      return;
    }

    const flow = {
      id: `update-flow-${Date.now()}`,
      timeouts: [],
      targetMessages,
      statusMessageId: null,
      targetVersionId,
      targetVersionNumber,
    };
    state.activeUpdateFlow = flow;

    const cookingMessage = {
      id: `popcorn-update-status-${Date.now()}`,
      user: 'brina',
      sourceBadge: '🍿 popcorn',
      text: 'Gathering and processing notes',
      statusMeta: '',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      createdAt: Date.now(),
      reactions: [],
      isCookingMessage: true,
      canCancelUpdate: true,
    };
    flow.statusMessageId = cookingMessage.id;
    targetMessages.push(cookingMessage);
    refreshCurrentConversationView();

    scheduleUpdateFlowStep(flow, 1500, () => {
      updateUpdateFlowStatusMessage(flow, 'Popcorn is cooking!');
    });

    scheduleUpdateFlowStep(flow, 3000, () => {
      removeUpdateFlowStatusMessage(flow);
      state.activeUpdateFlow = null;
      hideUpdateFlowStatus();
      finalizeBrinaPublish(flow.targetMessages, flow.targetVersionId);
    });
  }

  function triggerGrabContextCommandFlow(targetMessages) {
    if (!isCareersPrototypeChannel() || !targetMessages) return;

    const statusMessage = {
      id: `popcorn-grab-status-${Date.now()}`,
      user: 'popcorn',
      text: 'Gathering and processing feedback from the conversation',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      reactions: [],
      isCookingMessage: true,
    };

    targetMessages.push(statusMessage);
    refreshCurrentConversationView();

    setTimeout(() => {
      statusMessage.text = 'Packaging';
      refreshCurrentConversationView();
    }, 3000);

    setTimeout(() => {
      statusMessage.text = 'Sending to Claude Code';
      refreshCurrentConversationView();
    }, 6000);

    setTimeout(() => {
      const statusIndex = targetMessages.findIndex((msg) => msg.id === statusMessage.id);
      if (statusIndex !== -1) {
        targetMessages.splice(statusIndex, 1);
      }

      targetMessages.push({
        id: `popcorn-grab-complete-${Date.now()}`,
        user: 'popcorn',
        text: 'Context from the conversation sent to Claude Code',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        reactions: [],
      });

      refreshCurrentConversationView();
      showToast('\uD83E\uDD16', 'Context sent to Claude Code.');
    }, 9000);
  }

  function triggerMartinV2PreviewFlow() {
    if (!isCareersPrototypeChannel() || !state.hasBrinaV2Published || state.hasMartinV2FlowStarted) return;

    if (state.hasMartinV2IdeaReady) {
      state.currentVersion = 'martin-v2a';
      state.previewVersion = null;
      syncPrototypeCanvas();
      showToast('\uD83D\uDC41\uFE0F', 'V2 A loaded on the canvas.');
      return;
    }

    const targetMessages = getActiveMessageCollection();
    if (!targetMessages) return;

    state.hasMartinV2FlowStarted = true;

    const loaderMessage = {
      id: `popcorn-martin-v2a-${Date.now()}`,
      user: 'martin',
      text: 'Martin is typing',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      reactions: [],
      isCookingMessage: true,
    };

    targetMessages.push(loaderMessage);
    refreshCurrentConversationView();

    setTimeout(() => {
      const loaderIndex = targetMessages.findIndex((msg) => msg.id === loaderMessage.id);
      if (loaderIndex !== -1) {
        targetMessages.splice(loaderIndex, 1);
      }

      const martinPreviewId = `martin-preview-${Date.now()}`;
      targetMessages.push({
        id: martinPreviewId,
        user: 'martin',
        text: 'Martin just created new idea preview',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        reactions: [],
        actionButton: {
          label: 'New idea preview (V2 A)',
          action: 'preview-version',
          versionId: 'martin-v2a',
        },
      });
      targetMessages.push({
        id: `timeline-${Date.now()}`,
        text: 'V2 A - created',
        isTimelineMarker: true,
        parentMessageId: martinPreviewId,
      });

      state.hasMartinV2IdeaReady = true;
      refreshCurrentConversationView();
      showToast('\u2728', 'Martin created a new preview.');
    }, 5400);
  }

  function getNextGeneratedFeedbackPlaceholder() {
    const text = GENERATED_FEEDBACK_PLACEHOLDERS[state.generatedFeedbackCount % GENERATED_FEEDBACK_PLACEHOLDERS.length];
    state.generatedFeedbackCount += 1;
    return text;
  }

  function getNextStructuredFeedbackPayload() {
    const payload = GENERATED_STRUCTURED_FEEDBACK[state.generatedFeedbackCount % GENERATED_STRUCTURED_FEEDBACK.length];
    state.generatedFeedbackCount += 1;
    return payload;
  }

  function triggerCollaboratorFeedbackResponseFlow(targetMessages) {
    if (!isCareersPrototypeChannel() || !targetMessages) return;

    const collaborator = state.generatedResponseCount % 2 === 0 ? 'ben' : 'martin';
    const responsePool = GENERATED_COLLABORATOR_RESPONSES[collaborator];
    const responseText = responsePool[Math.floor(state.generatedResponseCount / 2) % responsePool.length];
    state.generatedResponseCount += 1;

    setTimeout(() => {
      const firstTypingMessage = {
        id: `${collaborator}-feedback-loader-${Date.now()}`,
        user: collaborator,
        text: `${collaborator === 'martin' ? 'Martin' : 'Ben'} is typing`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        createdAt: Date.now(),
        reactions: [],
        isCookingMessage: true,
      };

      targetMessages.push(firstTypingMessage);
      refreshCurrentConversationView();

      setTimeout(() => {
        const firstLoaderIndex = targetMessages.findIndex((msg) => msg.id === firstTypingMessage.id);
        if (firstLoaderIndex !== -1) {
          targetMessages.splice(firstLoaderIndex, 1);
        }

        const secondTypingMessage = {
          id: `${collaborator}-feedback-loader-${Date.now()}`,
          user: collaborator,
          text: `${collaborator === 'martin' ? 'Martin' : 'Ben'} is typing`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          createdAt: Date.now(),
          reactions: [],
          isCookingMessage: true,
        };

        targetMessages.push(secondTypingMessage);
        refreshCurrentConversationView();

        setTimeout(() => {
          const secondLoaderIndex = targetMessages.findIndex((msg) => msg.id === secondTypingMessage.id);
          if (secondLoaderIndex !== -1) {
            targetMessages.splice(secondLoaderIndex, 1);
          }

          targetMessages.push({
            id: `${collaborator}-feedback-response-${Date.now()}`,
            user: collaborator,
            text: responseText,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            createdAt: Date.now(),
            reactions: [],
          });
          applyUpdateQueueTag(targetMessages[targetMessages.length - 1]);

          refreshCurrentConversationView();
        }, 1000);
      }, 1000);
    }, 2000);
  }

  function findChannelMessage(msgId, channelId = state.currentChannel) {
    const channel = CHANNELS.find((item) => item.id === channelId);
    return channel ? findMessageInCollection(channel.messages, msgId) : null;
  }

  function shouldShowMessageActionButton(msg) {
    if (!msg.actionButton) return false;
    const versionId = msg.actionButton.versionId;
    if (!versionId) return true;
    if (msg.implementedVersionId) return false;
    return !state.publishedVersions.includes(versionId);
  }

  function renderAvatar(user, className = 'avatar') {
    if (user.avatar) {
      return `
        <div class="${className} avatar-photo">
          <img src="${user.avatar}" alt="${escapeHtml(user.name)}">
        </div>
      `;
    }

    if (user.isBot) {
      return `<div class="${className} bot-avatar">${user.initials}</div>`;
    }

    return `<div class="${className} default-avatar">${user.initials}</div>`;
  }

  function createMessageElement(msg) {
    const user = USERS[msg.user];
    const isAgentChannel = isAgentCareersChannel();
    const isFeedbackView = state.showFeedbackOnly && shouldShowFeedbackToggle() && !isAgentChannel;
    const shouldRenderFeedbackCard = isFeedbackView && isFeedbackMessage(msg);
    const feedbackItems = shouldRenderFeedbackCard
      ? simplifyFeedbackItemsForView(extractFeedbackItemsFromMessage(msg), msg)
      : [];
    const rawHeaderName = msg.headerNameOverride || user.name;
    const normalizedHeaderName = String(rawHeaderName).replace(/^notes from\s+/i, '').trim();
    const messageHeaderName = shouldRenderFeedbackCard
      ? (user?.name || 'user')
      : (normalizedHeaderName || user.name);
    const effectiveSourceBadge = shouldRenderFeedbackCard ? '🍿 popcorn' : msg.sourceBadge;
    const div = document.createElement('div');
    div.className = `message${msg.isCapturedFeedback ? ' recording-msg' : ''}${shouldRenderFeedbackCard ? ' feedback-view' : ''}${msg.canCancelUpdate ? ' has-inline-stop' : ''}`;
    div.dataset.msgId = msg.id;
    const headerBadgeHTML = [
      user.isBot && !shouldRenderFeedbackCard ? '<span class="bot-badge source-badge">BOT</span>' : '',
      effectiveSourceBadge ? `<span class="bot-badge source-badge">${escapeHtml(effectiveSourceBadge)}</span>` : '',
      msg.inQueue ? '<span class="bot-badge queue-badge">in queue</span>' : '',
    ].join('');

    const reactionsHTML = !isAgentChannel && !isFeedbackView && (msg.reactions && msg.reactions.length > 0)
      ? `<div class="reactions">${msg.reactions.map((r) => `
          <span class="reaction-pill">
            <span>${r.emoji}</span>
            <span class="count">${r.users.length}</span>
          </span>`).join('')}
        </div>`
      : '';

    const implementedBadgeHTML = !isFeedbackView && msg.implementedVersionId
      ? `<div class="feedback-implemented-badge">Feedback was implemented to ${getVersionLabel(msg.implementedVersionId)}</div>`
      : '';

    const messageBodyHTML = shouldRenderFeedbackCard
      ? `<div class="msg-body rich-content structured-feedback">
          <ul>
            ${feedbackItems.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
        </div>`
      : Array.isArray(msg.structuredFeedbackItems) && msg.structuredFeedbackItems.length > 0
      ? `<div class="msg-body rich-content structured-feedback">
          ${msg.text && msg.text.trim()
            ? `<div class="structured-feedback-intro">${escapeHtml(msg.text)}</div>`
            : ''}
          <ul>
            ${msg.structuredFeedbackItems.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
          ${Array.isArray(msg.mediaAttachments) && msg.mediaAttachments.length > 0
            ? `<div class="msg-media-row">${msg.mediaAttachments.map((m) =>
                m.type === 'video'
                  ? `<div class="msg-media-thumb msg-media-video" style="background:${m.bg || '#e2e8f0'}"><svg width="20" height="20" viewBox="0 0 24 24" fill="white" opacity="0.9"><polygon points="8,5 19,12 8,19"/></svg></div>`
                  : m.type === 'code'
                  ? `<div class="msg-media-thumb msg-media-code" style="background:${m.bg || '#1e293b'}"><span>&lt;/&gt;</span></div>`
                  : `<div class="msg-media-thumb" style="background:${m.bg || '#e2e8f0'}"></div>`
              ).join('')}</div>`
            : ''}
        </div>`
      : msg.isCookingMessage
      ? `<div class="msg-body rich-content">
          <div class="message-cooking">
            ${msg.bodyTitle ? `<div class="message-cooking-title">${escapeHtml(msg.bodyTitle)}</div>` : ''}
            <div class="message-cooking-main">
              <span>${escapeHtml(msg.text)}</span>
              <span class="typing-dots inline">
                <span class="dot"></span>
                <span class="dot"></span>
                <span class="dot"></span>
              </span>
            </div>
            ${msg.statusMeta ? `<div class="message-cooking-meta">${escapeHtml(msg.statusMeta)}</div>` : ''}
          </div>
        </div>`
      : msg.bodyTitle
      ? `<div class="msg-body rich-content msg-body-with-title">
          <div class="msg-body-title">${escapeHtml(msg.bodyTitle)}</div>
          ${msg.text && msg.text.trim() ? `<p>${escapeHtml(msg.text)}</p>` : ''}
        </div>`
      : msg.clickAction
        ? `<div class="msg-body rich-content">
            <button class="message-inline-link" type="button" data-action="${msg.clickAction}"${msg.versionId ? ` data-version-id="${msg.versionId}"` : ''}>${escapeHtml(msg.text)}</button>
          </div>`
        : `<div class="msg-body">${escapeHtml(msg.text)}${msg.unfurledLink ? `
            <div class="msg-unfurl">
              <div class="msg-unfurl-accent" style="background:${msg.unfurledLink.color || '#6366f1'}"></div>
              <div class="msg-unfurl-body">
                <div class="msg-unfurl-source">${escapeHtml(msg.unfurledLink.source || '')}</div>
                <div class="msg-unfurl-title">${escapeHtml(msg.unfurledLink.title)}</div>
                <div class="msg-unfurl-desc">${escapeHtml(msg.unfurledLink.description || '')}</div>
              </div>
            </div>` : ''}</div>`;

    const messageUpdateStopHTML = msg.canCancelUpdate
      ? `<button class="message-update-stop" type="button" data-action="cancel-update-flow" title="Stop update" aria-label="Stop update">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 6L18 18"></path>
            <path d="M18 6L6 18"></path>
          </svg>
        </button>`
      : '';

    const actionButtonHTML = !isFeedbackView && shouldShowMessageActionButton(msg)
      ? msg.dismissibleCapturedFeedback
        ? `<div class="transient-summary-actions">
            <button class="message-action-btn transient-summary-review" type="button" data-action="${msg.actionButton.action}"${msg.actionButton.versionId ? ` data-version-id="${msg.actionButton.versionId}"` : ''}>${escapeHtml(msg.actionButton.label)}</button>
            <button class="transient-summary-dismiss" type="button" data-action="delete-transient-feedback" aria-label="Delete captured feedback">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round">
                <path d="M6 6L18 18"></path>
                <path d="M18 6L6 18"></path>
              </svg>
            </button>
          </div>`
        : `<button class="message-action-btn" type="button" data-action="${msg.actionButton.action}"${msg.actionButton.versionId ? ` data-version-id="${msg.actionButton.versionId}"` : ''}>${escapeHtml(msg.actionButton.label)}</button>`
      : '';

    const feedbackFollowupHTML = !isAgentChannel && !isFeedbackView && msg.feedbackFollowupVersionId
      ? `<div class="feedback-followup-thread">
          <button class="thread-indicator feedback-followup-toggle" type="button" data-action="open-feedback-followup" data-version-id="${msg.feedbackFollowupVersionId}" data-source-msg-id="${msg.id}">
            <div class="thread-avatars">
              ${renderAvatar(USERS.popcorn, 'mini-avatar')}
            </div>
            <span class="thread-text">1 reply</span>
          </button>
        </div>`
      : '';

    const threadHTML = !isAgentChannel && !isFeedbackView && (msg.replies && msg.replies.length > 0)
      ? `<div class="thread-indicator" data-msg-id="${msg.id}">
          <div class="thread-avatars">
            ${[...new Set(msg.replies.map((r) => r.user))].slice(0, 3).map((u) => {
              const usr = USERS[u];
              return renderAvatar(usr, 'mini-avatar');
            }).join('')}
          </div>
          <span class="thread-text">${msg.replies.length} ${msg.replies.length === 1 ? 'reply' : 'replies'}</span>
        </div>`
      : '';

    const feedbackContextButtonHTML = `<button title="Grab the feedback context" aria-label="Grab the feedback context" data-action="grab-feedback-context">\uD83D\uDD96</button>`;

    const hoverActionsHTML = isAgentChannel || isFeedbackView || msg.canCancelUpdate ? '' : `
      <div class="message-hover-actions">
        <button title="Reply" data-action="reply" data-msg-id="${msg.id}">\uD83D\uDCAC</button>
        <button title="React" data-action="react">\uD83D\uDE00</button>
        ${feedbackContextButtonHTML}
        <button title="More" data-action="more">\u22EF</button>
      </div>
    `;
    div.innerHTML = `
      ${renderAvatar(user)}
      <div class="msg-content">
        <div class="msg-header">
          <span class="msg-name">${escapeHtml(messageHeaderName)}${headerBadgeHTML}</span>
          <span class="msg-time">${msg.time}</span>
        </div>
        ${implementedBadgeHTML}
        ${messageBodyHTML}
        ${actionButtonHTML}
        ${reactionsHTML}
        ${feedbackFollowupHTML}
        ${threadHTML}
        ${messageUpdateStopHTML}
      </div>
      ${hoverActionsHTML}
    `;

    return div;
  }

  function getSummaryContent(versionId) {
    if (versionId === 'ben') {
      return {
        versionId: 'ben',
        title: 'Review captured',
        intent: 'Feedback focused on softening the careers CTA, improving job card hierarchy, and making the subtitle more specific.',
        updates: [
          'Change the primary CTA from red to a calmer neutral accent.',
          'Increase job card hierarchy with stronger contrast and clearer metadata.',
          'Refine subtitle copy so the open roles feel more specific and inviting.',
        ],
        questions: [],
      };
    }

    return {
      versionId: 'brina',
      title: POPCORN_SUMMARY.title,
      intent: POPCORN_SUMMARY.intent,
      updates: POPCORN_SUMMARY.updates,
      questions: POPCORN_SUMMARY.questions,
    };
  }

  function createPopcornSummaryElement() {
    const summary = getSummaryContent(state.activeSummaryVersion || 'brina');
    const msg = {
      id: 'popcorn-summary-' + Date.now(),
      user: 'popcorn',
      text: '',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      reactions: [],
    };

    const user = USERS.popcorn;
    const div = document.createElement('div');
    div.className = 'message';
    div.dataset.msgId = msg.id;

    div.innerHTML = `
      ${renderAvatar(user)}
      <div class="msg-content">
        <div class="msg-header">
          <span class="msg-name">${summary.title}<span class="bot-badge source-badge">BOT</span></span>
          <span class="msg-time">${msg.time}</span>
        </div>
        <div class="msg-body rich-content">
          <div class="popcorn-summary">
            <div class="summary-intent">${summary.intent}</div>
            <div class="summary-section-title">Proposed updates</div>
            <ul>
              ${summary.updates.map((u) => `<li>${escapeHtml(u)}</li>`).join('')}
            </ul>
            ${summary.questions.length ? `
            <div class="summary-section-title">Questions / Needs confirmation</div>
            <ul class="questions-list">
              ${summary.questions.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}
            </ul>
            ` : ''}
            <div class="summary-actions">
              <button class="btn-generate" type="button" data-action="generate-version" data-version-id="${summary.versionId}">\uD83C\uDF7F Pop the app!</button>
              <button class="btn-generate btn-preview" type="button" data-action="preview-version" data-version-id="${summary.versionId}">Preview</button>
              <button class="btn-generate btn-preview btn-summary-cancel" type="button" data-action="cancel-summary" aria-label="Cancel review">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round">
                  <path d="M6 6L18 18"></path>
                  <path d="M18 6L6 18"></path>
                </svg>
              </button>
            </div>
            <div class="summary-actions-full">
              <button class="btn-generate btn-preview btn-summary-full" type="button" data-action="send-claude-summary">Send to my claude instance</button>
            </div>
            <div class="summary-actions-secondary">
              <button class="btn-ghost-sm" type="button" data-action="view-agent">View agent message</button>
              <button class="btn-ghost-sm" type="button" data-action="copy-summary">Copy summary</button>
            </div>
          </div>
        </div>
      </div>
    `;

    return div;
  }

  function createVersionReadyElement(versionId) {
    const user = USERS.popcorn;
    const label = getVersionLabel(versionId);
    const source = VERSION_CATALOG[versionId].source;
    const div = document.createElement('div');
    div.className = 'message';

    div.innerHTML = `
      ${renderAvatar(user)}
      <div class="msg-content">
        <div class="msg-header">
          <span class="msg-name">${user.name}<span class="bot-badge source-badge">BOT</span></span>
          <span class="msg-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
        <div class="msg-body rich-content">
          <div class="v1-ready-title">
            <span class="check-icon">\u2705</span> ${label} ready - I applied ${source}'s proposed updates.
          </div>
          <ul class="changes-list">
            <li>CTA updated to accent color with \u201CJoin the Team\u201D label</li>
            <li>Job cards now have accent border + improved hierarchy</li>
            <li>Subtitle copy refined for warmth</li>
            <li>Added supportive note under CTA</li>
          </ul>
          <button class="preview-btn" type="button" data-action="show-version" data-version-id="${versionId}">Preview ${label} \u2192</button>
          <div class="version-ready-actions">
            <button class="btn-secondary btn-secondary-sm" type="button" data-action="send-claude-summary">Send to my claude instance</button>
            <button class="btn-secondary btn-secondary-sm" type="button" data-action="view-agent">View agent message</button>
            <button class="btn-secondary btn-secondary-sm" type="button" data-action="copy-summary">Copy summary</button>
          </div>
        </div>
      </div>
    `;

    return div;
  }

  function insertVersionReadyMessage(versionId) {
    const sourceMsgId = state.recordingMsgEl?.dataset.msgId || state.threadView;
    const sourceMsg = sourceMsgId ? findChannelMessage(sourceMsgId) : null;

      if (sourceMsg) {
        sourceMsg.feedbackFollowupVersionId = versionId;
        state.feedbackFollowupVersionId = versionId;

      if (state.threadView) {
        const channel = getCurrentChannelConfig();
        const threadId = channel ? findTopLevelThreadId(channel.messages, sourceMsgId) || state.threadView : state.threadView;
        openThread(threadId);
        state.recordingMsgEl = dom.messageList.querySelector(`[data-msg-id="${sourceMsgId}"]`);
      } else if (state.recordingMsgEl) {
        const freshMessageEl = createMessageElement(sourceMsg);
        state.recordingMsgEl.replaceWith(freshMessageEl);
        state.recordingMsgEl = freshMessageEl;
      }
      updateThreadActionBar();
      return;
    }

    const readyEl = createVersionReadyElement(versionId);
    readyEl.querySelector('.changes-list').innerHTML = getVersionChangeSummary(versionId)
      .map((item) => `<li>${item}</li>`)
      .join('');
    dom.messageList.appendChild(readyEl);
    scrollToBottom();
    gsap.fromTo(readyEl, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(1.2)' });
  }

  function buildSummaryCopyText() {
    const summary = getSummaryContent(state.activeSummaryVersion || 'brina');
    const questionsBlock = summary.questions.length
      ? `\n\nQuestions:\n${summary.questions.map((q) => '- ' + q).join('\n')}`
      : '';
    return `${summary.title}\n\n${summary.intent}\n\nProposed updates:\n${summary.updates.map((u) => '- ' + u).join('\n')}${questionsBlock}`;
  }

  function addSystemNote(text) {
    const div = document.createElement('div');
    div.className = 'system-note';
    div.textContent = text;
    dom.messageList.appendChild(div);
    scrollToBottom();
  }

  function scrollElementToBottom(element) {
    requestAnimationFrame(() => {
      element.scrollTop = element.scrollHeight;
    });
  }

  function scrollToBottom() {
    scrollElementToBottom(dom.messageList);
  }

  // ============================================
  // THREAD VIEW
  // ============================================
  function openThread(msgId) {
    const channel = CHANNELS.find((c) => c.id === state.currentChannel);
    const msg = findMessageInCollection(channel.messages, msgId);
    if (!msg) return;
    msg.replies = msg.replies || [];
    resetFeedbackCaptureUI();

    state.threadView = msgId;
    setRightPanelCollapsed(false);
    setThreadPanelTitle('Thread');

    dom.messageList.innerHTML = '';

    if (state.showFeedbackOnly) {
      const groupedThreadFeedback = getRenderableMessages([msg, ...msg.replies]);
      groupedThreadFeedback.forEach((feedbackMsg) => {
        dom.messageList.appendChild(createMessageElement(feedbackMsg));
      });
      if (!groupedThreadFeedback.length) {
        const emptyState = document.createElement('div');
        emptyState.className = 'system-note';
        emptyState.textContent = 'No feedback messages in this thread yet.';
        dom.messageList.appendChild(emptyState);
      }
      dom.messageInput.placeholder = 'Reply…';
      scrollToBottom();
      return;
    }

    let renderedCount = 0;

    // Parent message (pinned)
    if (!state.showFeedbackOnly || isFeedbackMessage(msg)) {
      const parentEl = createMessageElement(msg);
      if (!state.showFeedbackOnly) {
        parentEl.style.borderBottom = '1px solid var(--border)';
        parentEl.style.paddingBottom = '12px';
        parentEl.style.marginBottom = '8px';
      }
      dom.messageList.appendChild(parentEl);
      renderedCount += 1;
    }

    // Replies
    getRenderableMessages(msg.replies).forEach((reply) => {
      if (state.showFeedbackOnly && !isFeedbackMessage(reply)) return;
      const div = createRenderedItemElement(reply);
      dom.messageList.appendChild(div);
      renderedCount += 1;
    });

    if (state.showFeedbackOnly && renderedCount === 0) {
      const emptyState = document.createElement('div');
      emptyState.className = 'system-note';
      emptyState.textContent = 'No feedback messages in this thread yet.';
      dom.messageList.appendChild(emptyState);
    }

    dom.messageInput.placeholder = 'Reply\u2026';
    scrollToBottom();
  }

  function closeThread() {
    if (state.feedbackThreadSnapshot) {
      const snapshot = state.feedbackThreadSnapshot;
      state.feedbackThreadSnapshot = null;
      dom.rightPanelTitle.innerHTML = snapshot.title;
      dom.messageList.innerHTML = snapshot.html;
      dom.messageInput.placeholder = snapshot.placeholder;
      state.recordingMsgEl = dom.messageList.querySelector('.recording-msg');
      document.getElementById('threadBackBtn')?.addEventListener('click', closeThread);
      updateFeedbackFilterUI();
        return;
      }

    state.threadView = null;
    resetFeedbackCaptureUI();
    const channel = CHANNELS.find((c) => c.id === state.currentChannel);
    if (isFullChatChannel()) {
      renderThreadEmptyState();
      setRightPanelCollapsed(true);
    } else {
      setThreadPanelTitle('Thread');
      renderMessages(channel);
      dom.messageInput.placeholder = getComposerPlaceholder(channel);
    }
    updateThreadActionBar();
  }

  // ============================================
  // RECORDING (feedback capture)
  // ============================================
  function beginRecording() {
    const ui = getActiveRecordingUI();
    if (!ui) return;

    resetFeedbackSessionIntro();
    state.isRecording = true;
    state.isPaused = false;
    state.transcriptIndex = 0;
    state.recordingTranscriptBuffer = '';
    resetFeedbackCaptureUI();
    dom.messageInput.value = '';
    dom.messageInput.readOnly = true;
    dom.messageInput.placeholder = state.recordingSource === 'toolbar'
      ? 'Walkthrough in progress…'
      : 'Transcribing audio…';
    resizeTextarea(dom.messageInput);

    // Morph button into recording pill in-place
    ui.button.style.display = 'none';
    ui.pill.classList.add('visible');
    ui.pill.classList.remove('paused');
    ui.recLabel.textContent = 'Recording';

    gsap.fromTo(ui.pill, { scaleX: 0.5, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.35, ease: 'back.out(1.4)' });
    state.recordingMsgEl = null;

    // Start transcript simulation
    startTranscriptStream();
    startWaveformAnimation();
  }

  function startRecording() {
    if (state.isRecording || state.isCapturePreparing) return;

    state.isCapturePreparing = true;
    updateFeedbackSessionModalCopy();
    dom.btnCapture.classList.remove('is-capture-compact');
    dom.btnCapture.classList.add('is-ready');
    dom.btnCapture.innerHTML = `
      <svg class="capture-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l7.2 17.6 2.6-7.7 7.7-2.6L3 3z"/><path d="M10.2 20.6l3.2-6.3"/><path d="M12.8 12.9L20.6 10.2"/></svg>
      <span class="capture-label">Ready</span>
    `;

    dom.feedbackSessionOverlay.style.display = 'flex';
    requestAnimationFrame(() => {
      dom.feedbackSessionOverlay.classList.add('visible');
    });
  }

  function startFeedbackSessionFromOverlay() {
    if (!state.isCapturePreparing) return;
    dom.feedbackSessionOverlay.classList.remove('visible');
    setTimeout(() => {
      dom.feedbackSessionOverlay.style.display = 'none';
    }, 220);
    state.isCapturePreparing = false;
    state.recordingSource = 'toolbar';
    beginRecording();
  }

  function cancelFeedbackSessionOverlay() {
    if (!state.isCapturePreparing) return;
    resetFeedbackSessionIntro();
  }

  function startAudioRecording(mode = 'transcribe') {
    if (state.isRecording || state.isCapturePreparing || !supportsComposerAudioCapture()) return;
    state.audioCaptureMode = mode;
    state.recordingSource = 'composer';
    beginRecording();
  }

  function getActiveRecordingUI() {
    if (state.recordingSource === 'composer') {
      return {
        button: dom.audioCaptureSplit,
        pill: dom.audioRecordingPill,
        recLabel: dom.audioRecLabel,
        waveform: dom.audioWaveform,
        pauseBtn: dom.btnAudioPauseResume,
        stopBtn: dom.btnAudioStopRec,
      };
    }

    if (state.recordingSource === 'toolbar' || !state.recordingSource) {
      return {
        button: dom.btnCapture,
        pill: dom.recordingPill,
        recLabel: dom.recLabel,
        waveform: dom.waveform,
        pauseBtn: dom.btnPauseResume,
        stopBtn: dom.btnStopRec,
      };
    }

    return null;
  }

  function pauseRecording() {
    const ui = getActiveRecordingUI();
    if (!ui) return;

    state.isPaused = true;
    ui.recLabel.textContent = 'Paused';
    ui.pill.classList.add('paused');
    ui.pauseBtn.textContent = '\u25B6';
    ui.pauseBtn.title = 'Resume';
    stopWaveformAnimation();
  }

  function resumeRecording() {
    const ui = getActiveRecordingUI();
    if (!ui) return;

    state.isPaused = false;
    ui.recLabel.textContent = 'Recording';
    ui.pill.classList.remove('paused');
    ui.pauseBtn.textContent = '\u23F8';
    ui.pauseBtn.title = 'Pause';
    startWaveformAnimation();
  }

  function stopRecording() {
    const recordingSource = state.recordingSource;
    const ui = getActiveRecordingUI();
    if (!ui) return;
    const skipProcessingStep =
      (recordingSource === 'toolbar' && supportsFeedbackCapture()) ||
      (recordingSource === 'composer' && state.audioCaptureMode === 'transcribe');

    state.isRecording = false;
    state.isPaused = false;

    // Stop streams
    clearInterval(state.transcriptInterval);
    stopWaveformAnimation();
    const transcript = state.recordingTranscriptBuffer.trim();

    const finishRecording = () => {
      // Morph pill back to button
      gsap.to(ui.pill, {
        scaleX: 0.5, opacity: 0, duration: 0.25, ease: 'power2.in',
        onComplete: () => {
          ui.pill.classList.remove('visible');
          resetRecordingPill();
          dom.messageInput.readOnly = false;
          dom.messageInput.placeholder = state.threadView ? 'Reply\u2026' : getComposerPlaceholder(getCurrentChannelConfig());

          if (skipProcessingStep && state.isFullscreen) {
            openRightPanel();
            setThreadPanelTitle('Thread');
          }

          dom.messageInput.value = '';

          resizeTextarea(dom.messageInput);
          // Restore trigger button with animation
          ui.button.style.display = recordingSource === 'composer' ? 'inline-flex' : 'flex';
          gsap.fromTo(ui.button, { scaleX: 0.5, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.2)' });
        }
      });

      if (transcript) {
        const targetMessages = getActiveMessageCollection();
        const recordingMsg = recordingSource === 'toolbar' && skipProcessingStep
          ? (() => {
              const structuredItems = buildStructuredDraftItemsFromTranscript(transcript);
              if (!structuredItems.length) {
                return createCapturedFeedbackMessage(transcript);
              }
              const structuredMessage = createCapturedFeedbackMessage('');
              structuredMessage.structuredFeedbackItems = structuredItems;
              structuredMessage.headerNameOverride = 'Brina';
              structuredMessage.sourceBadge = '🍿 popcorn';
              structuredMessage.mediaAttachments = [
                { type: 'image', bg: 'linear-gradient(135deg, #dbeafe, #bfdbfe)' },
                { type: 'image', bg: 'linear-gradient(135deg, #e0e7ff, #c7d2fe)' },
                { type: 'video', bg: 'linear-gradient(135deg, #1e293b, #334155)' },
                { type: 'image', bg: 'linear-gradient(135deg, #fef3c7, #fde68a)' },
                { type: 'code', bg: 'linear-gradient(135deg, #1e1b4b, #312e81)' },
              ];
              return structuredMessage;
            })()
          : createCapturedFeedbackMessage(transcript);
        targetMessages?.push(recordingMsg);

        if (state.activeUpdateFlow) {
          refreshCurrentConversationView();
          state.recordingMsgEl = dom.messageList.querySelector(`[data-msg-id="${recordingMsg.id}"]`);
          updateThreadActionBar();
          scrollToBottom();
          triggerCollaboratorFeedbackResponseFlow(targetMessages);
          return;
        }

        const messageEl = createMessageElement(recordingMsg);
        dom.messageList.appendChild(messageEl);
        state.recordingMsgEl = messageEl;
        updateThreadActionBar();
        scrollToBottom();
        gsap.fromTo(messageEl, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' });
        triggerCollaboratorFeedbackResponseFlow(targetMessages);
      }
    };

    if (skipProcessingStep) {
      finishRecording();
      return;
    }

    // Pill to "Processing..."
    ui.recLabel.textContent = 'Processing\u2026';
    ui.pill.classList.remove('paused');
    ui.pill.classList.add('processing');
    ui.pill.querySelector('.rec-dot').style.animation = 'none';
    ui.pill.querySelector('.rec-dot').style.background = 'var(--accent-dark)';
    ui.pauseBtn.style.display = 'none';
    ui.stopBtn.style.display = 'none';

    // Hide waveform in pill
    ui.waveform.style.display = 'none';

    setTimeout(finishRecording, 2000);
  }

  function resetRecordingPill() {
    const ui = getActiveRecordingUI();
    if (!ui) return;

    ui.pill.classList.remove('processing');
    ui.pill.querySelector('.rec-dot').style.animation = '';
    ui.pill.querySelector('.rec-dot').style.background = '';
    ui.pauseBtn.style.display = '';
    ui.stopBtn.style.display = '';
    ui.pauseBtn.textContent = '\u23F8';
    ui.pauseBtn.title = 'Pause';
    ui.waveform.style.display = '';
    state.recordingTranscriptBuffer = '';
    state.recordingSource = null;
    state.audioCaptureMode = 'transcribe';
  }

  function startTranscriptStream() {
    state.transcriptInterval = setInterval(() => {
      if (state.isPaused) return;
      if (state.transcriptIndex >= TRANSCRIPT_FRAGMENTS.length) {
        clearInterval(state.transcriptInterval);
        return;
      }
      const fragment = TRANSCRIPT_FRAGMENTS[state.transcriptIndex];
      state.recordingTranscriptBuffer += (state.transcriptIndex > 0 ? ' ' : '') + fragment;
      if (state.recordingSource === 'composer' && state.audioCaptureMode === 'transcribe') {
        dom.messageInput.value = state.recordingTranscriptBuffer;
        resizeTextarea(dom.messageInput);
      }
      state.transcriptIndex++;
    }, 900 + Math.random() * 400);
  }

  // ============================================
  // WAVEFORM
  // ============================================
  function renderWaveformBars() {
    const barsHTML = Array.from({ length: 8 }, () =>
      '<div class="bar" style="height:4px"></div>'
    ).join('');
    dom.waveform.innerHTML = barsHTML;
    dom.audioWaveform.innerHTML = barsHTML;
  }

  function startWaveformAnimation() {
    const ui = getActiveRecordingUI();
    if (!ui) return;

    const bars = ui.waveform.querySelectorAll('.bar');
    const inlineBars = state.recordingMsgEl?.querySelectorAll('.inline-waveform .bar');

    state.waveformInterval = setInterval(() => {
      bars.forEach((bar) => {
        bar.style.height = (4 + Math.random() * 16) + 'px';
      });
      if (inlineBars) {
        inlineBars.forEach((bar) => {
          bar.style.height = (2 + Math.random() * 10) + 'px';
        });
      }
    }, 100);
  }

  function stopWaveformAnimation() {
    clearInterval(state.waveformInterval);
    const ui = getActiveRecordingUI();
    if (!ui) return;
    ui.waveform.querySelectorAll('.bar').forEach((bar) => {
      bar.style.height = '4px';
    });
  }

  // ============================================
  // FEEDBACK REVIEW MODAL
  // ============================================
  function formatTimelineTime(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function inferMomentType(text, index) {
    const lower = text.toLowerCase();
    if (/(confus|unclear|not sure|hard to)/.test(lower)) return 'confusion';
    if (/(aggressive|dislike|too much|noisy|doesn't work|bad)/.test(lower)) return 'dislike';
    if (/(love|great|nice|excited|strong|good)/.test(lower)) return 'excitement';
    return ['confusion', 'dislike', 'excitement'][index % 3];
  }

  function getMomentLabel(type) {
    if (type === 'confusion') return 'Confusion';
    if (type === 'dislike') return 'Dislike';
    return 'Excitement';
  }

  function buildTranscriptChunks(transcript) {
    let parts = transcript
      .split(/(?<=[.!?])\s+/)
      .map((part) => part.trim())
      .filter(Boolean);

    if (parts.length < 3) {
      parts = transcript.match(/.{1,90}(?:\s|$)/g)?.map((part) => part.trim()).filter(Boolean) || [transcript];
    }

    return parts.slice(0, 8).map((text, index) => {
      const momentType = inferMomentType(text, index);
      return {
        id: `chunk-${Date.now()}-${index}`,
        text,
        time: formatTimelineTime(index * 8),
        momentType,
      };
    });
  }

  function buildChangeCardsFromTranscript(transcript) {
    const lower = transcript.toLowerCase();
    if (isArchitectureDocChannel()) {
      return [
        {
          id: `card-${Date.now()}-0`,
          title: 'Batching decision unresolved',
          proposed: 'Resolve the A/B decision in favor of sliding-window batch and document the rationale.',
          where: 'Section 2: Router Logic',
          removed: false,
        },
        {
          id: `card-${Date.now()}-1`,
          title: 'Caching strategy missing',
          proposed: 'Add a new section covering response caching with intent-aware TTL policies.',
          where: 'New section after Fallback Chain',
          removed: false,
        },
        {
          id: `card-${Date.now()}-2`,
          title: 'Model version migration unclear',
          proposed: 'Document how centroid weights are handled during model version upgrades with a phased rollout.',
          where: 'New section: Model Version Migration',
          removed: false,
        },
      ];
    }
    if (usesWalkthroughNotesMode()) {
      return [
        {
          id: `card-${Date.now()}-0`,
          title: 'Repro context needs clarity',
          proposed: 'Capture clearer steps-to-reproduce and expected result in one short line.',
          where: 'Feedback thread context',
          removed: false,
        },
        {
          id: `card-${Date.now()}-1`,
          title: 'Issue impact is underspecified',
          proposed: 'Add who is affected and how often this appears so triage is faster.',
          where: '#popcorn-feedback timeline',
          removed: false,
        },
        {
          id: `card-${Date.now()}-2`,
          title: 'Owner and next step are missing',
          proposed: 'Attach a recommended owner and immediate next action for handoff.',
          where: 'Thread follow-up note',
          removed: false,
        },
      ];
    }

    const cards = [
      {
        id: `card-${Date.now()}-0`,
        title: 'Remove non-coding roles',
        proposed: 'Drop Content Strategist and DevOps \u2014 every role should include hands-on engineering work.',
        where: 'Open Roles table',
        removed: false,
      },
      {
        id: `card-${Date.now()}-1`,
        title: 'Rename roles to reflect coding',
        proposed: 'Product Designer \u2192 Design Engineer, Product Manager \u2192 Product Engineer (PM). Everyone codes.',
        where: 'Open Roles table',
        removed: false,
      },
      {
        id: `card-${Date.now()}-2`,
        title: 'Add "Why Everyone Codes" section',
        proposed: 'New section explaining the philosophy: faster iteration, better decisions, shared language.',
        where: 'New section after roles',
        removed: false,
      },
    ];

    return cards;
  }

  function openFeedbackReviewModal(transcript) {
    state.feedbackReviewData = {
      transcript,
      chunks: buildTranscriptChunks(transcript),
      cards: buildChangeCardsFromTranscript(transcript),
    };
    state.selectedTimelineIndex = 0;
    updateFeedbackReviewModalCopy();
    renderFeedbackReviewModal();
    dom.feedbackReviewOverlay.classList.add('open');
  }

  function closeFeedbackReviewModal() {
    state.feedbackReviewData = null;
    dom.feedbackReviewOverlay.classList.remove('open');
  }

  function renderFeedbackReviewModal() {
    const data = state.feedbackReviewData;
    if (!data) return;

    dom.transcriptTimeline.innerHTML = data.chunks.map((chunk, index) => `
      <button class="timeline-chunk ${index === state.selectedTimelineIndex ? 'active' : ''} moment-${chunk.momentType}" type="button" data-action="select-timeline-chunk" data-index="${index}">
        <div class="timeline-chunk-meta">
          <span class="timeline-time">${chunk.time}</span>
          <span class="timeline-moment">${getMomentLabel(chunk.momentType)}</span>
        </div>
        <p class="timeline-chunk-text">${escapeHtml(chunk.text)}</p>
      </button>
    `).join('');

    dom.feedbackChangeCards.innerHTML = data.cards.map((card, index) => `
      <article class="change-card ${card.removed ? 'is-removed' : ''}" data-index="${index}">
        <h5>${escapeHtml(card.title)}</h5>
        <p class="change-card-proposed">${escapeHtml(card.proposed)}</p>
        <p class="change-card-where"><span>Where:</span> ${escapeHtml(card.where)}</p>
        <div class="change-card-controls">
          <button class="btn-secondary btn-secondary-sm" type="button" data-action="edit-change-card" data-index="${index}">Edit</button>
          <button class="btn-secondary btn-secondary-sm" type="button" data-action="remove-change-card" data-index="${index}">Remove</button>
        </div>
      </article>
    `).join('');
  }

  function buildFeedbackReviewSummaryText() {
    const data = state.feedbackReviewData;
    if (!data) return '';

    const keptCards = data.cards.filter((card) => !card.removed);
    const primary = keptCards.map((card) => `• ${card.title} — ${card.proposed} (${card.where})`).join('\n');

    const summaryHeading = usesWalkthroughNotesMode() ? 'Notes from walkthrough:' : 'Walkthrough summary:';
    return `${summaryHeading}\n${primary}`;
  }

  function buildFeedbackReviewSummaryPayload() {
    const data = state.feedbackReviewData;
    if (!data) return null;

    const keptCards = data.cards.filter((card) => !card.removed);
    if (!keptCards.length) return null;

    return {
      heading: usesWalkthroughNotesMode() ? 'Notes from walkthrough:' : 'Walkthrough summary:',
      items: keptCards.map((card) => `${card.title} — ${card.proposed} (${card.where})`),
    };
  }

  function buildStructuredDraftItemsFromTranscript(transcript) {
    const cards = buildChangeCardsFromTranscript(transcript).filter((card) => !card.removed);
    if (!cards.length) return [];
    return cards.map((card) => `${card.title} — ${card.proposed} (${card.where})`);
  }

  function parseStructuredComposerItems(text) {
    const lines = String(text || '')
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const bulletLines = lines
      .filter((line) => /^[-•*]\s+/.test(line))
      .map((line) => line.replace(/^[-•*]\s+/, '').trim())
      .filter(Boolean);

    if (bulletLines.length) return bulletLines.slice(0, 8);
    return [];
  }

  function updateFeedbackSessionModalCopy() {
    if (!dom.feedbackSessionTitle) return;
    if (usesWalkthroughNotesMode()) {
      dom.feedbackSessionTitle.textContent = 'Start walkthrough';
      dom.feedbackSessionLeadCopy.textContent = "Talk while you explore, we'll turn it into clean notes for the team.";
      dom.feedbackSessionCaptureCopy.textContent = 'We capture: Voice (transcript) · Clicks + cursor movement';
      dom.feedbackSessionPostCopy.textContent = 'Nothing posts until you stop and share notes.';
      return;
    }

    dom.feedbackSessionTitle.textContent = 'Start walkthrough';
    dom.feedbackSessionLeadCopy.textContent = "Talk while you explore, we'll turn it into a clean summary for the team.";
    dom.feedbackSessionCaptureCopy.textContent = 'We capture: Voice (transcript) · Clicks + cursor movement';
    dom.feedbackSessionPostCopy.textContent = 'Nothing posts until you stop and share.';
  }

  function updateFeedbackReviewModalCopy() {
    if (!dom.feedbackReviewTitle) return;
    if (usesWalkthroughNotesMode()) {
      dom.feedbackReviewTitle.textContent = 'Walkthrough Notes Review';
      dom.feedbackReviewOutputTitle.textContent = 'Notes from walkthrough';
      dom.btnPostFeedbackSummary.textContent = 'Share notes to thread';
      return;
    }

    dom.feedbackReviewTitle.textContent = 'Feedback Review';
    dom.feedbackReviewOutputTitle.textContent = 'Extracted Output';
    dom.btnPostFeedbackSummary.textContent = 'Post summary to thread';
  }

  function postFeedbackReviewSummaryToThread() {
    const targetMessages = getActiveMessageCollection();
    if (!targetMessages || !state.feedbackReviewData) {
      closeFeedbackReviewModal();
      return;
    }

    const summaryPayload = buildFeedbackReviewSummaryPayload();
    if (!summaryPayload) {
      showToast('⚠️', 'No changes selected to post.');
      return;
    }

    const feedbackMsg = createCapturedFeedbackMessage('');
    feedbackMsg.structuredFeedbackItems = summaryPayload.items;
    feedbackMsg.headerNameOverride = 'Brina';
    feedbackMsg.sourceBadge = '🍿 popcorn';
    feedbackMsg.mediaAttachments = [
      { type: 'image', bg: 'linear-gradient(135deg, #dbeafe, #bfdbfe)' },
      { type: 'image', bg: 'linear-gradient(135deg, #e0e7ff, #c7d2fe)' },
      { type: 'video', bg: 'linear-gradient(135deg, #1e293b, #334155)' },
      { type: 'image', bg: 'linear-gradient(135deg, #fef3c7, #fde68a)' },
      { type: 'code', bg: 'linear-gradient(135deg, #1e1b4b, #312e81)' },
    ];
    targetMessages.push(feedbackMsg);

    const messageEl = createMessageElement(feedbackMsg);
    dom.messageList.appendChild(messageEl);
    state.recordingMsgEl = messageEl;
    updateThreadActionBar();
    scrollToBottom();
    gsap.fromTo(messageEl, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' });
    triggerCollaboratorFeedbackResponseFlow(targetMessages);
    closeFeedbackReviewModal();
  }

  function handleFeedbackReviewInteraction(e) {
    if (!state.feedbackReviewData) return;

    const btn = e.target.closest('button[data-action]');
    const checkbox = e.target.closest('input[data-action]');
    const control = btn || checkbox;
    if (!control) return;

    const action = control.dataset.action;
    const index = Number(control.dataset.index);

    if (action === 'select-timeline-chunk') {
      state.selectedTimelineIndex = Number.isNaN(index) ? 0 : index;
      renderFeedbackReviewModal();
      return;
    }

    if (action === 'remove-change-card' && !Number.isNaN(index)) {
      state.feedbackReviewData.cards[index].removed = true;
      renderFeedbackReviewModal();
      return;
    }

    if (action === 'edit-change-card' && !Number.isNaN(index)) {
      const card = state.feedbackReviewData.cards[index];
      const next = prompt('Edit proposed change', card.proposed);
      if (next && next.trim()) {
        card.proposed = next.trim();
        renderFeedbackReviewModal();
      }
      return;
    }
  }

  // ============================================
  // TYPING INDICATOR
  // ============================================
  let typingEl = null;

  function showTypingIndicator() {
    const user = USERS.popcorn;
    typingEl = document.createElement('div');
    typingEl.className = 'typing-indicator';
    typingEl.innerHTML = `
      ${renderAvatar(user)}
      <div class="typing-dots">
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
      </div>
    `;
    dom.messageList.appendChild(typingEl);
    scrollToBottom();
  }

  function hideTypingIndicator() {
    if (typingEl) {
      typingEl.remove();
      typingEl = null;
    }
  }

  // ============================================
  // GENERATE V1
  // ============================================
  function generateWithProgress(callback) {
    setTimeout(() => {
      showTypingIndicator();
      setTimeout(() => {
        hideTypingIndicator();
        callback();
      }, 1200);
    }, 2500);
  }

  function getVersionChangeSummary(versionId) {
    if (versionId === 'ben') {
      return [
        'CTA softened to a calmer slate tone',
        'Job cards now have stronger hierarchy and contrast',
        'Subtitle copy is more specific to the open roles',
      ];
    }

    return [
      'CTA updated to accent color with \u201CJoin the Team\u201D label',
      'Job cards now have accent border + improved hierarchy',
      'Subtitle copy refined for warmth',
      'Added supportive note under CTA',
    ];
  }

  function publishVersion(versionId, options = {}) {
    const alreadyPublished = state.publishedVersions.includes(versionId);

    if (!alreadyPublished) {
      state.publishedVersions.push(versionId);
      state.versionPublishedAt[versionId] = Date.now();
    } else if (!state.versionPublishedAt[versionId]) {
      state.versionPublishedAt[versionId] = Date.now();
    }

    state.liveVersion = versionId;
    showPublishedVersion(versionId);
    resolveActiveSummary(versionId);

    if (!alreadyPublished && !options.skipReadyMessage) {
      insertVersionReadyMessage(versionId);
    }
  }

  function generateVersion(versionId) {
    if (state.publishedVersions.includes(versionId)) {
      showPublishedVersion(versionId);
      resolveActiveSummary(versionId);
      showToast('\u2705', `${getVersionLabel(versionId)} is already published.`);
      return;
    }

    if (state.previewVersion === versionId) {
      publishVersion(versionId);
      showToast('\u2705', `${getVersionLabel(versionId)} is live! Added to version dropdown.`);
      return;
    }

    showToast('\uD83C\uDF7F', 'Popping the app\u2026');
    generateWithProgress(() => {
      publishVersion(versionId);
      showToast('\u2705', `${getVersionLabel(versionId)} is live! Added to version dropdown.`);
    });
  }

  function previewVersion(versionId) {
    if (isCareersPrototypeChannel() && versionId === 'ben') {
      state.hasOpenedBenPreview = true;
      state.currentVersion = 'ben';
      state.previewVersion = null;
      syncPrototypeCanvas();
      updateThreadActionBar();
      showToast('\uD83D\uDC41\uFE0F', 'V1 A loaded on the canvas.');
      return;
    }

    if (isCareersPrototypeChannel() && versionId === 'martin-v2a') {
      state.currentVersion = 'martin-v2a';
      state.previewVersion = null;
      syncPrototypeCanvas();
      showToast('\uD83D\uDC41\uFE0F', 'V2 A loaded on the canvas.');
      return;
    }

    if (isPublishedVersion(versionId)) {
      showPublishedVersion(versionId);
      showToast('\uD83D\uDC41\uFE0F', `${getVersionLabel(versionId)} loaded on the canvas.`);
      return;
    }

    if (state.previewVersion === versionId) {
      showToast('\uD83D\uDC41\uFE0F', `${VERSION_CATALOG[versionId].source}'s preview is already loaded on the canvas.`);
      return;
    }

    showToast('\uD83D\uDC41\uFE0F', 'Generating preview\u2026');
    generateWithProgress(() => {
      previewPrototypeVersion(versionId);
      showToast('\uD83D\uDC41\uFE0F', `${VERSION_CATALOG[versionId].source}'s preview loaded. Capture more feedback or pop the version to publish it.`);
    });
  }

  function publishActivePreview() {
    if (!state.previewVersion) return;
    generateVersion(state.previewVersion);
  }

  function handlePrimaryToolbarAction() {
    if (!supportsFeedbackCapture()) {
      return;
    }

    if (getPrimaryToolbarAction() === 'restore-v0') {
      restoreOriginalVersion();
      return;
    }
    startRecording();
  }

  // ============================================
  // AGENT MESSAGE MODAL
  // ============================================
  function openAgentModal() {
    renderAgentModal();
    dom.agentModalOverlay.classList.add('open');
  }

  function closeAgentModal() {
    dom.agentModalOverlay.classList.remove('open');
  }

  function renderAgentModal() {
    // Sidebar nav
    const navItems = [
      { label: 'Header', id: 'agent-header' },
      { label: 'Executive Summary', id: 'agent-summary' },
      ...AGENT_MESSAGE.changes.map((c) => ({ label: `Change #${c.id}`, id: `agent-change-${c.id}` })),
      { label: 'Open Questions', id: 'agent-questions' },
      { label: 'Constraints', id: 'agent-constraints' },
    ];

    dom.agentSidebar.innerHTML = '<h4>Navigation</h4>' + navItems.map((item, i) => `
      <button class="agent-nav-item ${i === 0 ? 'active' : ''}" data-target="${item.id}">${item.label}</button>
    `).join('');

    // Content
    const d = AGENT_MESSAGE;
    dom.agentContent.innerHTML = `
      <div class="agent-header-block" id="agent-header">
        <div class="meta">
          <span>Source: ${d.header.source}</span>
          <span>Scope: ${d.header.scope}</span>
        </div>
        <div class="meta">
          <span>${d.header.generated}</span>
          <span>${new Date().toLocaleString()}</span>
        </div>
        <h2>Prototype Feedback \u2014 Agent Instructions</h2>
      </div>

      <div class="agent-section" id="agent-summary">
        <h3>Executive Summary</h3>
        <p>${d.summary}</p>
      </div>

      <div class="agent-section" id="agent-changes">
        <h3>Confirmed Changes</h3>
        ${d.changes.map((c) => `
          <div class="agent-change-item" id="agent-change-${c.id}">
            <div class="change-num">Change #${c.id}</div>
            <div class="change-label">Current issue</div>
            <div class="change-value">${c.issue}</div>
            <div class="change-label">Change requested</div>
            <div class="change-value">${c.change}</div>
            <div class="change-label">Where</div>
            <div class="change-value" style="font-family:monospace;font-size:12px">${c.where}</div>
          </div>
        `).join('')}
      </div>

      <div class="agent-section" id="agent-questions">
        <h3>Open Questions <span style="font-weight:400;font-size:12px;color:var(--text-tertiary)">(Do not implement yet)</span></h3>
        ${d.questions.map((q) => `<p style="margin-bottom:6px">\u2022 ${q}</p>`).join('')}
      </div>

      <div class="agent-section" id="agent-constraints">
        <h3>Constraints</h3>
        ${d.constraints.map((c) => `<div class="agent-constraint">${c}</div>`).join('')}
      </div>
    `;

    // Bind nav clicks
    dom.agentSidebar.querySelectorAll('.agent-nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        dom.agentSidebar.querySelectorAll('.agent-nav-item').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const target = document.getElementById(btn.dataset.target);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function buildAgentMarkdown() {
    const d = AGENT_MESSAGE;
    return `# Prototype Feedback \u2014 Agent Instructions

**Source:** ${d.header.source}
**Scope:** ${d.header.scope}
**${d.header.generated}** | ${new Date().toLocaleString()}

## Executive Summary
${d.summary}

## Confirmed Changes
${d.changes.map((c) => `### Change #${c.id}
- **Current issue:** ${c.issue}
- **Change requested:** ${c.change}
- **Where:** \`${c.where}\``).join('\n\n')}

## Open Questions (Do not implement yet)
${d.questions.map((q) => `- ${q}`).join('\n')}

## Constraints
${d.constraints.map((c) => `- ${c}`).join('\n')}
`;
  }

  // ============================================
  // PANELS
  // ============================================
  function toggleSidebar() {
    state.isSidebarCollapsed = !state.isSidebarCollapsed;
    dom.sidebar.classList.toggle('collapsed', state.isSidebarCollapsed);
  }

  function toggleRightPanel() {
    if (state.isFullscreen) {
      if (state.isFullscreenRightPanelVisible) {
        setRightPanelCollapsed(true);
      } else {
        openRightPanel();
      }
      return;
    }

    if (isFullChatChannel() && state.threadView) {
      closeThread();
      return;
    }

    setRightPanelCollapsed(!state.isRightPanelCollapsed);
  }

  function toggleFullscreen() {
    state.isFullscreen = !state.isFullscreen;
    dom.app.classList.toggle('fullscreen', state.isFullscreen);
    if (!state.isFullscreen) {
      stopPanelAttentionPulse();
      state.isFullscreenRightPanelVisible = false;
      dom.app.classList.remove('fullscreen-right-panel-visible');
    } else {
      state.isFullscreenRightPanelVisible = false;
      dom.app.classList.remove('fullscreen-right-panel-visible');
    }

    gsap.fromTo(
      dom.centerColumn,
      {
        scale: state.isFullscreen ? 0.992 : 1.008,
        opacity: 0.94,
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.42,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      }
    );
  }

  // ============================================
  // NEW CHANNEL MODAL
  // ============================================
  function openNewChannelModal() {
    dom.newChannelOverlay.classList.add('open');
    setTimeout(() => {
      document.getElementById('newChannelInput').focus();
    }, 100);
  }

  function closeNewChannelModal() {
    dom.newChannelOverlay.classList.remove('open');
    document.getElementById('newChannelInput').value = '';
  }

  function createNewChannel() {
    const name = document.getElementById('newChannelInput').value.trim().toLowerCase().replace(/\s+/g, '-');
    if (!name) return;

    const newChannel = {
      id: name,
      name: name,
      type: 'chat',
      icon: '\uD83D\uDCAC',
      messages: [],
    };

    CHANNELS.push(newChannel);
    renderChannelList();
    closeNewChannelModal();
    switchChannel(name);
    showToast('\u2705', `#${name} created`);
  }

  // ============================================
  // COMMAND PALETTE
  // ============================================
  const COMMANDS = [
    { icon: '\uD83D\uDCE2', label: 'Toggle sidebar', shortcut: '\u2318B', action: toggleSidebar },
    { icon: '\uD83D\uDCCB', label: 'Toggle right panel', shortcut: '\u2318\\', action: toggleRightPanel },
    { icon: '\u26A1', label: 'Toggle full screen', shortcut: '', action: toggleFullscreen },
    { icon: '\uD83C\uDF19', label: 'Toggle dark mode', shortcut: '', action: toggleTheme },
    { icon: '\uD83C\uDFA4', label: 'Start recording', shortcut: 'R', action: () => { if (!state.isRecording) startRecording(); } },
    { icon: '\uD83C\uDFA4', label: 'Talk in composer', shortcut: 'T', action: () => { if (!state.isRecording) startAudioRecording('transcribe'); } },
    { icon: '\u2795', label: 'New channel', shortcut: '', action: openNewChannelModal },
  ];

  function renderCommandPalette() {
    dom.commandPaletteList.innerHTML = COMMANDS.map((cmd, i) => `
      <div class="command-palette-item ${i === 0 ? 'highlighted' : ''}" data-index="${i}">
        <span class="cmd-icon">${cmd.icon}</span>
        <span>${cmd.label}</span>
        ${cmd.shortcut ? `<span class="cmd-shortcut">${cmd.shortcut}</span>` : ''}
      </div>
    `).join('');
  }

  function openCommandPalette() {
    dom.commandPalette.classList.add('open');
    dom.commandPaletteInput.value = '';
    dom.commandPaletteInput.focus();
    renderCommandPalette();
  }

  function closeCommandPalette() {
    dom.commandPalette.classList.remove('open');
  }

  // ============================================
  // THEME
  // ============================================
  function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
  }

  // ============================================
  // TOASTS
  // ============================================
  function showToast(icon, message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${message}</span>`;
    dom.toastContainer.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('visible'));

    setTimeout(() => {
      toast.classList.remove('visible');
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  }

  // ============================================
  // SEND MESSAGE
  // ============================================
  function createOutgoingMessage(text) {
    return applyUpdateQueueTag({
      id: 'user-' + Date.now(),
      user: 'brina',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      createdAt: Date.now(),
      reactions: [],
    });
  }

  function createCapturedFeedbackMessage(text) {
    return applyUpdateQueueTag({
      id: `captured-feedback-${Date.now()}`,
      user: 'brina',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      createdAt: Date.now(),
      reactions: [],
      isCapturedFeedback: true,
    });
  }

  function createAgentAssistantMessage(text) {
    return {
      id: `agent-${Date.now()}`,
      user: 'popcorn',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      createdAt: Date.now(),
      reactions: [],
    };
  }

  function createVersionPromotionMessage(versionId, promotedByUserId = null) {
    const creatorId = promotedByUserId || getVersionCreatorId(versionId);
    return {
      id: `version-promote-${versionId}-${Date.now()}`,
      user: creatorId,
      text: `Promoted ${getVersionLabel(versionId)} as current version on canvas.`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      createdAt: Date.now(),
      reactions: [],
      sourceBadge: '🍿 popcorn',
    };
  }

  function applyAgentPrototypeUpdate(versionId) {
    if (versionId === 'martin-v2a') {
      state.hasMartinV2IdeaReady = true;
      state.currentVersion = 'martin-v2a';
      state.previewVersion = null;
      syncPrototypeCanvas();
      return;
    }

    if (versionId === 'brina-v2') {
      if (!state.publishedVersions.includes('brina-v2')) {
        state.publishedVersions.push('brina-v2');
      }
      state.liveVersion = 'brina-v2';
      state.currentVersion = 'brina-v2';
      state.previewVersion = null;
      syncPrototypeCanvas();
      return;
    }

    state.currentVersion = 'brina';
    state.previewVersion = null;
    syncPrototypeCanvas();
  }

  function getAgentResponseForPrompt(prompt) {
    const normalized = prompt.toLowerCase();
    if (/(alternative|variant|option|experiment|a\/b|ab test)/.test(normalized)) {
      return {
        versionId: 'martin-v2a',
        text: 'Generated an alternative direction and applied it on canvas as V2 A. It emphasizes stronger top-of-page structure and a tighter CTA hierarchy.',
      };
    }

    if (/(publish|ship|go live|final|push)/.test(normalized)) {
      return {
        versionId: 'brina-v2',
        text: 'Applied and published the updated careers prototype as V2. The page now has clearer CTA hierarchy and stronger role metadata readability.',
      };
    }

    const alternating = state.agentResponseCount % 2 === 0
      ? {
          versionId: 'brina-v2',
          text: 'Applied your update directly to V2 on canvas. I tightened copy around the hero and improved visual hierarchy in role cards.',
        }
      : {
          versionId: 'martin-v2a',
          text: 'Applied a fast alternative pass as V2 A so you can compare directions. This variation increases structural contrast and featured role emphasis.',
        };
    state.agentResponseCount += 1;
    return alternating;
  }

  function sendAgentCareersMessage(text) {
    const channel = CHANNELS.find((c) => c.id === state.currentChannel);
    if (!channel) return;
    channel.messages = channel.messages || [];

    const outgoing = createOutgoingMessage(text);
    channel.messages.push(outgoing);
    const outgoingEl = createMessageElement(outgoing);
    dom.messageList.appendChild(outgoingEl);
    scrollToBottom();
    gsap.fromTo(outgoingEl, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' });

    dom.messageInput.value = '';
    closeSlashCommandMenu();
    resizeTextarea(dom.messageInput);

    showTypingIndicator();
    setTimeout(() => {
      hideTypingIndicator();
      const result = getAgentResponseForPrompt(text);
      applyAgentPrototypeUpdate(result.versionId);

      const reply = createAgentAssistantMessage(result.text);
      channel.messages.push(reply);
      const replyEl = createMessageElement(reply);
      dom.messageList.appendChild(replyEl);
      scrollToBottom();
      gsap.fromTo(replyEl, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' });
    }, 1200);
  }

  function isUpdateCommand(input) {
    const normalized = String(input || '').toLowerCase().replace(/\s+/g, ' ').trim();
    return normalized === '/update' || normalized === '@popcorn update';
  }

  function sendMessage() {
    if (state.isRecording) return;
    const channel = CHANNELS.find((c) => c.id === state.currentChannel);
    if (!channel) return;

    const text = dom.messageInput.value.trim();
    if (!text) return;

    if (isAgentCareersChannel()) {
      sendAgentCareersMessage(text);
      return;
    }

    if (isArchitectureDocChannel()) {
      if (isUpdateCommand(text)) {
        closeSlashCommandMenu();
        dom.messageInput.value = '';
        resizeTextarea(dom.messageInput);
        triggerArchDocUpdateFlow();
        return;
      }
    }

    if (isCareersPrototypeChannel()) {
      const targetMessages = getActiveMessageCollection();
      const normalizedCommand = text.toLowerCase().replace(/\s+/g, ' ').trim();

      if (text === '/grab') {
        closeSlashCommandMenu();
        dom.messageInput.value = '';
        resizeTextarea(dom.messageInput);
        triggerGrabContextCommandFlow(targetMessages);
        return;
      }

      if (isUpdateCommand(text)) {
        closeSlashCommandMenu();
        dom.messageInput.value = '';
        resizeTextarea(dom.messageInput);
        triggerBrinaUpdateCommandFlow(targetMessages);
        return;
      }

      if (normalizedCommand === '@popcorn ben promote') {
        closeSlashCommandMenu();
        dom.messageInput.value = '';
        resizeTextarea(dom.messageInput);
        const previousVersionId = getPreviousPromotableBrinaVersionId();
        if (!previousVersionId) {
          showToast('⚠️', 'No previous version to promote.');
          return;
        }
        selectVersion(previousVersionId, { announcePromotion: true, promotedByUserId: 'ben' });
        return;
      }

      const structuredComposerItems = parseStructuredComposerItems(text);
      if (structuredComposerItems.length) {
        const feedbackMsg = createCapturedFeedbackMessage('');
        feedbackMsg.structuredFeedbackItems = structuredComposerItems;
        feedbackMsg.headerNameOverride = 'Brina';
        feedbackMsg.sourceBadge = '🍿 popcorn';
        targetMessages?.push(feedbackMsg);

        if (state.activeUpdateFlow) {
          refreshCurrentConversationView();
          state.recordingMsgEl = dom.messageList.querySelector(`[data-msg-id="${feedbackMsg.id}"]`);
          scrollToBottom();
          triggerCollaboratorFeedbackResponseFlow(targetMessages);
          dom.messageInput.value = '';
          closeSlashCommandMenu();
          resizeTextarea(dom.messageInput);
          return;
        }

        const el = createMessageElement(feedbackMsg);
        dom.messageList.appendChild(el);
        state.recordingMsgEl = el;
        scrollToBottom();
        gsap.fromTo(el, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' });
        triggerCollaboratorFeedbackResponseFlow(targetMessages);

        dom.messageInput.value = '';
        closeSlashCommandMenu();
        resizeTextarea(dom.messageInput);
        return;
      }

      const feedbackMsg = createCapturedFeedbackMessage(getNextGeneratedFeedbackPlaceholder());
      targetMessages?.push(feedbackMsg);

      if (state.activeUpdateFlow) {
        refreshCurrentConversationView();
        state.recordingMsgEl = dom.messageList.querySelector(`[data-msg-id="${feedbackMsg.id}"]`);
        scrollToBottom();
        triggerCollaboratorFeedbackResponseFlow(targetMessages);
        dom.messageInput.value = '';
        closeSlashCommandMenu();
        resizeTextarea(dom.messageInput);
        return;
      }

      const el = createMessageElement(feedbackMsg);
      if (state.threadView) {
        dom.messageList.appendChild(el);
      } else {
        dom.messageList.appendChild(el);
      }
      state.recordingMsgEl = el;
      scrollToBottom();
      gsap.fromTo(el, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' });
      triggerCollaboratorFeedbackResponseFlow(targetMessages);

      dom.messageInput.value = '';
      closeSlashCommandMenu();
      resizeTextarea(dom.messageInput);
      return;
    }

    const msg = isCareersPrototypeChannel()
      ? createCapturedFeedbackMessage(text)
      : createOutgoingMessage(text);

    if (state.threadView) {
      const parent = channel.messages.find((item) => item.id === state.threadView);
      if (!parent) return;
      parent.replies = parent.replies || [];
      parent.replies.push({ id: 'reply-' + Date.now(), user: msg.user, text: msg.text, time: msg.time });
      openThread(parent.id);
      if (isFullChatChannel()) {
        renderChannelChatSurface(channel);
      }
      dom.messageInput.value = '';
      closeSlashCommandMenu();
      dom.messageInput.style.height = 'auto';
      return;
    }

    channel.messages.push(msg);

    // Add to DOM
    const el = createMessageElement(msg);
    dom.messageList.appendChild(el);
    scrollToBottom();

    // Animate
    gsap.fromTo(el, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' });

    dom.messageInput.value = '';
    closeSlashCommandMenu();
    dom.messageInput.style.height = 'auto';
  }

  function sendChannelChatMessage() {
    const text = dom.channelChatInput.value.trim();
    if (!text) return;

    const channel = CHANNELS.find((c) => c.id === state.currentChannel);
    if (!channel) return;

    channel.messages.push(createOutgoingMessage(text));
    renderChannelChatSurface(channel);
    dom.channelChatInput.value = '';
    dom.channelChatInput.style.height = 'auto';
  }

  // ============================================
  // EVENTS
  // ============================================
  function bindEvents() {
    const handleMessageListClick = (e) => {
      const summaryAction = e.target.closest('[data-action]');
      if (summaryAction) {
        const action = summaryAction.dataset.action;
        const versionId = summaryAction.dataset.versionId;
        if (action === 'summarize-version' && versionId) {
          const sourceMsgId = summaryAction.closest('.message')?.dataset.msgId;
          showVersionSummary(versionId, sourceMsgId);
          return;
        }
        if (action === 'select-static-version' && versionId) {
          selectVersion(versionId);
          showToast('\u2705', `${versionId} loaded on the canvas.`);
          return;
        }
        if (action === 'generate-version' && versionId) {
          generateVersion(versionId);
          return;
        }
        if ((action === 'preview-version' || action === 'show-version') && versionId) {
          previewVersion(versionId);
          return;
        }
        if (action === 'cancel-update-flow') {
          cancelActiveUpdateFlow();
          return;
        }
        if (action === 'cancel-summary') {
          dismissActiveSummary({ resetPreview: true });
          return;
        }
        if (action === 'delete-transient-feedback') {
          removeTransientFeedbackMessage();
          return;
        }
        if (action === 'open-feedback-followup') {
          openFeedbackFollowupThread(summaryAction.dataset.sourceMsgId, summaryAction.dataset.versionId);
          return;
        }
        if (action === 'send-claude-summary') {
          showToast('\uD83E\uDD16', 'Sent to Claude via MCP (simulated)');
          return;
        }
        if (action === 'view-agent') {
          openAgentModal();
          return;
        }
        if (action === 'copy-summary') {
          navigator.clipboard.writeText(buildSummaryCopyText()).then(() => showToast('\u2705', 'Summary copied to clipboard'));
          return;
        }
      }

      const replyBtn = e.target.closest('[data-action="reply"]');
      if (replyBtn) {
        openThread(replyBtn.dataset.msgId);
        return;
      }
      const grabFeedbackContextBtn = e.target.closest('[data-action="grab-feedback-context"]');
      if (grabFeedbackContextBtn) {
        showToast('\uD83D\uDD96', 'Feedback context prepared for AI (simulated).');
        return;
      }
      const threadInd = e.target.closest('.thread-indicator');
      if (threadInd) {
        openThread(threadInd.dataset.msgId);
      }
    };

    // Channel clicks
    dom.channelList.addEventListener('click', (e) => {
      const linkTrigger = e.target.closest('[data-action="toggle-agent-careers"]');
      if (linkTrigger) {
        e.stopPropagation();
        toggleAgentCareersChannel();
        return;
      }
      const item = e.target.closest('.channel-item');
      if (item) switchChannel(item.dataset.channel);
    });

    // Version dropdown
    dom.versionBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (dom.versionMenu.classList.contains('open')) {
        closeVersionMenu();
      } else {
        openVersionMenu();
      }
    });

    dom.versionBtn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openVersionMenu();
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        openVersionMenu(dom.versionMenu.querySelectorAll('.version-menu-item').length - 1);
      }
    });

    dom.versionMenu.addEventListener('click', (e) => {
      const promoteAction = e.target.closest('[data-action="version-promote"]');
      if (promoteAction) {
        e.preventDefault();
        e.stopPropagation();
        const versionId = promoteAction.dataset.version;
        if (versionId) {
          selectVersion(versionId, { announcePromotion: true });
        }
        closeVersionMenu();
        return;
      }

      const btn = e.target.closest('.version-menu-item');
      if (!btn) return;
      if (isCareersFamilyPrototypeChannel()) {
        return;
      }
      selectVersion(btn.dataset.version);
    });

    dom.versionMenu.addEventListener('keydown', (e) => {
      const items = [...dom.versionMenu.querySelectorAll('.version-menu-item')];
      const currentIndex = items.findIndex((item) => item === document.activeElement);

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        focusVersionOption(currentIndex + 1);
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        focusVersionOption(currentIndex - 1);
      }
      if (e.key === 'Home') {
        e.preventDefault();
        focusVersionOption(0);
      }
      if (e.key === 'End') {
        e.preventDefault();
        focusVersionOption(items.length - 1);
      }
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const promoteBtn = document.activeElement.closest('[data-action="version-promote"]');
        if (promoteBtn) {
          promoteBtn.click();
          return;
        }
        if (isCareersFamilyPrototypeChannel()) {
          return;
        }
        const activeItem = document.activeElement.closest('.version-menu-item');
        if (activeItem) selectVersion(activeItem.dataset.version);
      }
      if (e.key === 'Escape') {
        closeVersionMenu();
        dom.versionBtn.focus();
      }
      if (e.key === 'Tab') {
        closeVersionMenu();
      }
    });

    // Close version menu on outside click
    document.addEventListener('click', (e) => {
      if (!dom.versionDropdown.contains(e.target)) {
        closeVersionMenu();
      }
      if (!dom.threadOptionsMenu?.contains(e.target) && !dom.btnThreadOptions?.contains(e.target)) {
        closeThreadOptionsMenu();
      }
    });

    dom.btnPublishVersion.addEventListener('click', publishActivePreview);
    dom.btnCancelPreview.addEventListener('click', cancelPreviewVersion);

    // Capture feedback
    dom.btnCapture.addEventListener('click', handlePrimaryToolbarAction);
    dom.btnFeedbackSessionStart.addEventListener('click', startFeedbackSessionFromOverlay);
    dom.btnFeedbackSessionCancel.addEventListener('click', cancelFeedbackSessionOverlay);
    dom.btnAudioCapture.addEventListener('click', () => startAudioRecording('transcribe'));

    // Recording controls
    dom.btnPauseResume.addEventListener('click', () => {
      if (state.isPaused) resumeRecording();
      else pauseRecording();
    });
    dom.btnAudioPauseResume.addEventListener('click', () => {
      if (state.isPaused) resumeRecording();
      else pauseRecording();
    });

    dom.btnStopRec.addEventListener('click', stopRecording);
    dom.btnAudioStopRec.addEventListener('click', stopRecording);

    dom.showFeedbackToggle?.addEventListener('change', (e) => {
      setShowFeedbackOnly(Boolean(e.target.checked));
    });
    dom.btnThreadOptions?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (dom.threadOptionsMenu?.style.display === 'block') {
        closeThreadOptionsMenu();
      } else {
        openThreadOptionsMenu();
      }
    });
    dom.threadOptionsMenu?.addEventListener('click', (e) => {
      const option = e.target.closest('[data-thread-option]');
      if (!option) return;
      const optionKey = option.dataset.threadOption;

      if (optionKey === 'channel-info') showToast('ℹ️', 'Channel info opened (simulated).');
      if (optionKey === 'members') showToast('👥', 'Members panel opened (simulated).');
      if (optionKey === 'notifications') showToast('🔔', 'Notification settings opened (simulated).');
      if (optionKey === 'settings') showToast('⚙️', 'Channel settings opened (simulated).');
      if (optionKey === 'duplicate-channel') showToast('🧬', 'Channel duplicated (simulated).');
      closeThreadOptionsMenu();
    });

    // Panel controls
    $('#btnHamburger').addEventListener('click', toggleSidebar);
    dom.btnTogglePanel?.addEventListener('click', toggleRightPanel);
    dom.restorePanelBtn.addEventListener('click', toggleRightPanel);
    $('#btnCollapsePanel').addEventListener('click', () => {
      if (isFullChatChannel() && state.threadView) {
        closeThread();
        return;
      }
      toggleRightPanel();
    });
    $('#btnFullscreen').addEventListener('click', toggleFullscreen);

    dom.btnProtoRefresh?.addEventListener('click', () => {
      if (!getCurrentChannelConfig()?.type || getCurrentChannelConfig().type !== 'prototype') return;
      if (isCareersFamilyPrototypeChannel()) {
        syncPrototypeCanvas();
      } else {
        renderStaticPrototypeChannel(state.currentChannel);
      }
      showToast('↻', 'Prototype refreshed.');
    });

    dom.btnProtoBack?.addEventListener('click', () => {
      if (!dom.prototypeIframe?.contentWindow) return;
      try {
        dom.prototypeIframe.contentWindow.history.back();
      } catch (error) {
        // noop for static/non-navigable iframe history
      }
    });

    dom.btnProtoForward?.addEventListener('click', () => {
      if (!dom.prototypeIframe?.contentWindow) return;
      try {
        dom.prototypeIframe.contentWindow.history.forward();
      } catch (error) {
        // noop for static/non-navigable iframe history
      }
    });

    // Theme
    $('#btnThemeToggle').addEventListener('click', toggleTheme);

    // Send message
    dom.btnSend.addEventListener('click', sendMessage);
    dom.btnAgentModel?.addEventListener('click', () => {
      showToast('🤖', 'Model: Sonnet 4.6 [Claude]');
    });
    dom.btnComposerUpdateStop?.addEventListener('click', () => {
      cancelActiveUpdateFlow();
    });
    dom.messageInput.addEventListener('keydown', (e) => {
      const slashItems = getMatchingSlashCommands();
      const normalizedInput = dom.messageInput.value.trim();
      const exactSlashMatch = slashItems.find((item) => item.command === normalizedInput);
      if (slashItems.length) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          state.slashMenuIndex = (state.slashMenuIndex + 1) % slashItems.length;
          renderSlashCommandMenu();
          return;
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          state.slashMenuIndex = (state.slashMenuIndex - 1 + slashItems.length) % slashItems.length;
          renderSlashCommandMenu();
          return;
        }
        if (e.key === 'Enter' && !e.shiftKey) {
          if (!exactSlashMatch) {
            e.preventDefault();
            applySlashCommand(slashItems[state.slashMenuIndex].command);
            return;
          }
        }
        if (e.key === 'Escape') {
          e.preventDefault();
          closeSlashCommandMenu();
          return;
        }
      }

      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });
    dom.channelChatSend.addEventListener('click', sendChannelChatMessage);
    dom.channelChatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendChannelChatMessage();
      }
    });

    // Auto-resize textarea
    dom.messageInput.addEventListener('input', () => {
      resizeTextarea(dom.messageInput);
      state.slashMenuIndex = 0;
      renderSlashCommandMenu();
    });
    dom.channelChatInput.addEventListener('input', () => {
      resizeTextarea(dom.channelChatInput, 120);
    });

    // Message hover actions (reply, thread)
    dom.messageList.addEventListener('click', handleMessageListClick);
    dom.channelChatList.addEventListener('click', handleMessageListClick);
    dom.threadStickySummary.addEventListener('click', handleMessageListClick);
    dom.slashCommandMenu.addEventListener('click', (e) => {
      const item = e.target.closest('.slash-command-item');
      if (!item) return;
      applySlashCommand(item.dataset.command);
    });
    document.addEventListener('click', (e) => {
      if (!dom.messageInputContainer.contains(e.target)) {
        closeSlashCommandMenu();
      }
    });

    // New channel
    $('#btnNewChannel').addEventListener('click', openNewChannelModal);
    $('#newChannelClose').addEventListener('click', closeNewChannelModal);
    $('#newChannelCancel').addEventListener('click', closeNewChannelModal);
    $('#newChannelCreate').addEventListener('click', createNewChannel);
    document.getElementById('newChannelInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') createNewChannel();
    });

    // Agent modal
    $('#agentModalClose').addEventListener('click', closeAgentModal);
    dom.agentModalOverlay.addEventListener('click', (e) => {
      if (e.target === dom.agentModalOverlay) closeAgentModal();
    });

    // Feedback review modal
    dom.feedbackReviewClose.addEventListener('click', closeFeedbackReviewModal);
    dom.btnCancelFeedbackSummary.addEventListener('click', closeFeedbackReviewModal);
    dom.btnPostFeedbackSummary.addEventListener('click', postFeedbackReviewSummaryToThread);
    dom.feedbackReviewOverlay.addEventListener('click', (e) => {
      if (e.target === dom.feedbackReviewOverlay) {
        closeFeedbackReviewModal();
        return;
      }
      handleFeedbackReviewInteraction(e);
    });

    // Agent actions
    $('#btnCopyAgent').addEventListener('click', () => {
      navigator.clipboard.writeText(buildAgentMarkdown()).then(() => {
        showToast('\u2705', 'Agent message copied to clipboard');
      });
    });
    $('#btnSendClaude').addEventListener('click', () => {
      showToast('\uD83E\uDD16', 'Sent to Claude via MCP (simulated)');
    });
    $('#btnDownloadMd').addEventListener('click', () => {
      showToast('\uD83D\uDCC4', 'Downloaded feedback.md (simulated)');
    });

    // New channel overlay close on bg click
    dom.newChannelOverlay.addEventListener('click', (e) => {
      if (e.target === dom.newChannelOverlay) closeNewChannelModal();
    });

    // Command palette
    dom.commandPalette.addEventListener('click', (e) => {
      if (e.target === dom.commandPalette) closeCommandPalette();
      const item = e.target.closest('.command-palette-item');
      if (item) {
        const idx = parseInt(item.dataset.index);
        COMMANDS[idx]?.action();
        closeCommandPalette();
      }
    });

    dom.commandPaletteInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      const items = dom.commandPaletteList.querySelectorAll('.command-palette-item');
      items.forEach((item) => {
        const match = item.textContent.toLowerCase().includes(query);
        item.style.display = match ? 'flex' : 'none';
      });
    });
  }

  // ============================================
  // KEYBOARD SHORTCUTS
  // ============================================
  function bindKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      const meta = e.metaKey || e.ctrlKey;

      // Cmd+B toggle sidebar
      if (meta && e.key === 'b') {
        e.preventDefault();
        toggleSidebar();
      }

      // Cmd+\ toggle right panel
      if (meta && e.key === '\\') {
        e.preventDefault();
        toggleRightPanel();
      }

      // Cmd+K command palette
      if (meta && e.key === 'k') {
        e.preventDefault();
        if (dom.commandPalette.classList.contains('open')) {
          closeCommandPalette();
        } else {
          openCommandPalette();
        }
      }

      // Esc
      if (e.key === 'Escape') {
        if (state.isFullscreen) {
          toggleFullscreen();
        } else if (dom.feedbackReviewOverlay.classList.contains('open')) {
          closeFeedbackReviewModal();
        } else if (dom.commandPalette.classList.contains('open')) {
          closeCommandPalette();
        } else if (dom.agentModalOverlay.classList.contains('open')) {
          closeAgentModal();
        } else if (dom.newChannelOverlay.classList.contains('open')) {
          closeNewChannelModal();
        }
      }

      // R to toggle recording (prototype channel, no input focused)
      if (e.key === 'r' && !meta && !e.altKey && !e.shiftKey) {
        const tag = document.activeElement.tagName.toLowerCase();
        if (tag === 'input' || tag === 'textarea') return;
        if (!supportsFeedbackCapture()) return;
        if (!state.isRecording) {
          startRecording();
        } else {
          stopRecording();
        }
      }

      // T to toggle composer talk recording (no input focused)
      if (e.key === 't' && !meta && !e.altKey && !e.shiftKey) {
        const tag = document.activeElement.tagName.toLowerCase();
        if (tag === 'input' || tag === 'textarea') return;
        if (!supportsComposerAudioCapture()) return;
        if (!state.isRecording) {
          startAudioRecording('transcribe');
        } else if (state.recordingSource === 'composer') {
          stopRecording();
        }
      }
    });
  }

  // ============================================
  // UTILS
  // ============================================
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML.replace(/\n/g, '<br>');
  }

  // ============================================
  // BOOT
  // ============================================
  init();
})();
