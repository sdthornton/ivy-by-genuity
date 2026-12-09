(() => {
  const assistant = 'assistant-show.html';
  const workflows = 'workflows.html';
  const collections = '../collections-index.html';
  const chat = '../collection-show-chat-version.html';

  const fullCards = {
    attention: { title: 'Needs Attention', icon: 'alert', items: [
      { title: 'Unexpected sign-in followed by an admin role grant', meta: 'Critical · Identity & Access', summary: 'Entra ID recorded a privileged role assignment shortly after an unfamiliar sign-in.', icon: 'assistants', tone: 'critical', href: assistant + '?id=1', destination: 'Identity & Access' },
      { title: 'Backup verification stopped early', meta: 'Blocked · Workflow', summary: 'The run could not verify the latest backup. Review the run before relying on its results.', icon: 'workflows', tone: 'attention', href: workflows, destination: 'Workflows' },
      { title: 'Avanan sync needs attention', meta: 'Source · Email Security', summary: 'Mailbox data has not refreshed since the last successful sync.', icon: 'sources', tone: 'attention', href: '#your-sources', destination: 'Your Sources' }
    ] },
    running: { title: 'Running Now', icon: 'clock', items: [
      { title: 'Device health review', meta: '4 min elapsed', summary: 'The run connected to its endpoint sources and is collecting evidence before evaluating device health.', icon: 'workflows', runStep: { number: 2, total: 3, label: 'Collecting evidence' }, href: workflows, destination: 'Workflows' },
      { title: 'Network Health', meta: 'First check pending', summary: 'Connectivity and DNS checks will run when the first investigation starts.', icon: 'assistants', tone: 'pending', href: assistant + '?id=4', destination: 'Network Health' }
    ] },
    changes: { title: 'Since Your Last Visit', icon: 'sparkles', items: [
      { title: 'Finance sign-in failures worsened', meta: 'Today · Identity & Access', summary: 'Repeated sign-in failures now affect seven Finance users.', icon: 'assistants', href: assistant + '?id=1', destination: 'Identity & Access' },
      { title: 'Microsoft 365 sync recovered', meta: 'Today · Sources', summary: 'The latest sync completed and mailbox data is current again.', icon: 'check', tone: 'success', href: '#your-sources', destination: 'Your Sources' }
    ] },
    resume: { title: 'Resume Work', icon: 'chat', items: [
      { title: "Greg can’t access Microsoft Teams", meta: 'Chat · Just now', summary: 'Conditional access looks like the likely cause. The next step is to review the policy and sign-in evidence.', icon: 'chat', href: chat, destination: 'Chat preview' },
      { title: 'Finance sign-in investigation', meta: 'Assistant · Yesterday', summary: 'Review what changed and which Finance users are affected.', icon: 'assistants', href: assistant + '?id=1', destination: 'Identity & Access' },
      { title: 'Device inventory follow-up', meta: 'Workflow draft · Yesterday', summary: 'Continue setting up the device inventory review and its schedule.', icon: 'workflows', href: 'workflow-new.html', destination: 'Workflow builder' }
    ] },
    waiting: { title: 'Your Review Queue', icon: 'clock', items: [
      { title: 'Review privileged account registrations', meta: 'Marked for later · Identity & Access', summary: 'Two privileged accounts are missing MFA registration evidence.', icon: 'assistants', href: assistant + '?id=1', destination: 'Identity & Access', daysAgo: 2 },
      { title: 'Weekly endpoint review completed', meta: 'Ready to review · 35 min ago', summary: 'The latest Endpoint Health check finished with no open findings.', icon: 'assistants', tone: 'success', href: assistant + '?id=2', destination: 'Endpoint Health', daysAgo: 0 },
      { title: 'Confirm the backup verification results', meta: 'Awaiting review · 3 days ago', summary: 'The verification run needs your sign-off on two backup checks before it can close.', icon: 'workflows', href: workflows, destination: 'Workflows', daysAgo: 3 },
      { title: 'Review the help desk device checklist', meta: 'Awaiting review · 5 days ago', summary: 'Confirm the steps for identifying stale devices before the checklist is shared with the help desk.', icon: 'folder', href: collections, destination: 'Collections', daysAgo: 5 }
    ] },
    shared: { title: 'Shared With Me', icon: 'folder', items: [
      { title: 'Endpoint Operations Playbook', meta: 'Collection · Shared by Maya yesterday', summary: 'A collection of device health prompts and triage steps for recurring endpoint issues.', icon: 'folder', href: collections, destination: 'Collections', daysAgo: 1 },
      { title: 'Finance access investigation', meta: 'Chat · Shared by Jamie today', summary: 'The investigation summarizes the access issue, affected users, and what still needs verification.', icon: 'chat', href: chat, destination: 'Chat preview', daysAgo: 0 },
      { title: 'Backup verification results', meta: 'Workflow · Shared by Alex yesterday', summary: 'The run summary records which backup checks completed and which need another look.', icon: 'workflows', href: workflows, destination: 'Workflows', daysAgo: 1 }
    ] },
    team: { title: 'Team Updates', icon: 'workflows', items: [
      { title: 'Maya updated the endpoint playbook', meta: 'Today · Collection', summary: 'The playbook now includes instructions for checking stale device records.', avatar: 'M', href: collections, destination: 'Collections', daysAgo: 0 },
      { title: 'Alex published a device review workflow', meta: 'Yesterday · Workflow', summary: 'The team can now use the workflow for recurring endpoint coverage reviews.', avatar: 'A', href: workflows, destination: 'Workflows', daysAgo: 1 }
    ] },
    outgoing: { title: 'Shared by You', icon: 'folder', items: [
      { title: 'Teams access troubleshooting', meta: 'Chat · Shared with Jamie today', summary: 'You shared your troubleshooting chat with Jamie so they could review the sign-in evidence.', icon: 'chat', href: chat, destination: 'Chat preview', daysAgo: 0 },
      { title: 'Device inventory checklist', meta: 'Collection · Shared with Alex 2 days ago', summary: 'You shared the collection of prompts and checks for reviewing device inventory.', icon: 'folder', href: collections, destination: 'Collections', daysAgo: 2 }
    ] },
  };

  const devicePrompt = { title: 'Find unhealthy devices', meta: 'Prompt · 2 minutes ago', summary: 'Review devices with stale check-ins and repeated update failures.', icon: 'prompt', href: chat, destination: 'Chat preview' };
  const fullActivity = {
    recent: [fullCards.resume.items[0], devicePrompt, fullCards.resume.items[1]],
    favorites: [devicePrompt, fullCards.shared.items[0]],
    completed: [fullCards.waiting.items[1], fullCards.shared.items[2]],
    scheduled: [{ title: 'Weekly device health review', meta: 'Workflow · Every Monday', summary: 'A recurring review of device health and management coverage.', icon: 'workflows', href: workflows, destination: 'Workflows' }],
    recommended: [{ title: 'Review changes to privileged accounts', meta: 'Suggested prompt · Identity', summary: 'Compare role assignments and recent sign-in activity across privileged accounts.', icon: 'prompt', href: chat, destination: 'Chat preview' }]
  };

  const fullTeamActivity = [
    { key: 'shared', label: 'Shared with you', items: [...fullCards.shared.items,
      { title: 'Patch readiness notes', meta: 'Shared by Maya · Collection', summary: 'Maya shared preparation notes for the next patch window, including a list of devices to follow up with.', href: collections, destination: 'Collections', daysAgo: 4 },
      { title: 'New starter access checklist', meta: 'Shared by Jamie · Collection', summary: 'Jamie shared the checklist used to verify access after new accounts are provisioned.', href: collections, destination: 'Collections', daysAgo: 6 }
    ] },
    { key: 'outgoing', label: 'Shared by you', items: fullCards.outgoing.items },
    { key: 'published', label: 'Published updates', items: [...fullCards.team.items,
      { title: 'Jamie updated the access review checklist', meta: 'Collection', summary: 'The checklist now includes a step to confirm who owns each privileged group.', href: collections, destination: 'Collections', daysAgo: 3 }
    ] }
  ];

  const dashboardDateFormat = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  const dashboardWeekdayFormat = new Intl.DateTimeFormat('en-US', { weekday: 'short' });
  const dashboardDays = Array.from({ length: 7 }, (_, index) => {
    const daysAgo = 6 - index;
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return { date, daysAgo };
  });
  const fullCoverage = [
    { name: 'Identity & Access', id: 1, passed: 3, findings: 2 },
    { name: 'Endpoint Health', id: 2, passed: 5, findings: 0 }
  ];
  const fullSharedAssistants = [
    ...fullCoverage.map(({ id, name, passed, findings }) => ({
      id, title: name, state: findings ? 'findings' : 'clear', meta: 'Enabled',
      summary: findings
        ? `${findings} of ${passed + findings} capabilities reported findings in the latest completed check.`
        : 'No findings are waiting for review.'
    })),
    { id: 4, title: fullCards.running.items[1].title, state: 'pending', meta: 'Enabled', summary: fullCards.running.items[1].summary },
    { id: 3, title: 'Endpoint Security', state: 'off', summary: 'Previous findings and run history are still available.' },
    { id: 5, title: 'Application & Licensing', state: 'off', summary: 'This assistant has yet to run its first check.' }
  ];
  const assistantHealthStates = [
    { key: 'clear', label: 'No open findings', legend: 'Clear' },
    { key: 'findings', label: 'Open findings', legend: 'Findings' },
    { key: 'pending', label: 'First check pending', legend: 'Pending' },
    { key: 'off', label: 'Off', legend: 'Off' }
  ];

  // The demo uses days ago so the history stays aligned with the rest of the mock.
  const findingAssistantNames = { 1: 'Identity & Access', 2: 'Endpoint Health' };
  const fullFindingHistory = [
    { title: 'Privileged account added to an unrestricted access group', summary: 'Review whether this account still needs unrestricted access.', assistantId: 1, opened: 9, critical: true },
    { title: 'Inactive accounts retain application access', summary: 'Nine inactive accounts still have application assignments.', assistantId: 1, opened: 6 },
    { title: 'Managed devices missed their scheduled inventory', summary: 'The affected devices have reported fresh inventories.', assistantId: 2, opened: 6, resolved: 4 },
    { title: 'Security update stalled on managed laptops', summary: 'The devices confirmed installation after the next update window.', assistantId: 2, opened: 5, resolved: 2 },
    { title: 'Help desk role still assigned after a rotation', summary: 'The expired role assignments were removed.', assistantId: 1, opened: 5, resolved: 3 },
    { title: 'Sign-in failures are affecting more Finance users', summary: fullCards.changes.items[0].summary, assistantId: 1, opened: 3 },
    { title: 'Three managed devices stopped checking in', summary: 'All three devices reported fresh management check-ins.', assistantId: 2, opened: 3, resolved: 0 },
    { title: 'An unfamiliar application received broad consent', summary: 'The unauthorized consent grant was revoked.', assistantId: 1, opened: 2, resolved: 1, critical: true },
    { title: 'Elevated access remained after a support session', summary: 'Temporary role membership was removed.', assistantId: 1, opened: 2, resolved: 1 },
    { title: 'Workstations missed their patch deadline', summary: 'The affected workstations are now on the required patch version.', assistantId: 2, opened: 2, resolved: 0 },
    { title: 'New hires are missing an application assignment', summary: 'Three provisioned accounts still need their application assignment reviewed.', assistantId: 1, opened: 2 },
    { title: 'Application access remains on a disabled account', summary: 'Confirm the remaining assignment can be removed.', assistantId: 1, opened: 1 },
    { title: fullCards.attention.items[0].title, summary: fullCards.attention.items[0].summary, assistantId: 1, opened: 0, critical: true },
    { title: 'MFA registration evidence is missing for two privileged accounts', summary: fullCards.waiting.items[0].summary, assistantId: 1, opened: 0 }
  ];

  const earlyFinding = fullFindingHistory.at(-1);
  const partialItems = {
    attention: [{ ...fullCards.waiting.items[0], title: earlyFinding.title, meta: 'Open finding · Identity & Access' }],
    running: [],
    changes: [{
      title: 'Microsoft 365 connected',
      meta: 'Today · Sources',
      summary: 'The first sync completed and Microsoft 365 data is available to Ivy.',
      icon: 'check', tone: 'success', href: 'home-dashboard.html?data=partial#your-sources', destination: 'Your Sources'
    }],
    resume: [fullCards.resume.items[0]],
    waiting: [fullCards.waiting.items[0]],
    shared: [fullCards.shared.items[1]],
    team: [],
    outgoing: []
  };
  const scheduledEmptyState = {
    icon: 'clock', title: 'No scheduled runs yet', description: 'Set up a recurring workflow to see its next run here.',
    action: 'Create a workflow', href: 'workflow-new.html'
  };
  const partialEmptyStates = {
    running: { icon: 'workflows', title: 'No runs in progress', description: 'Start a workflow to track its progress here.', action: 'Browse workflows', href: workflows },
    favorites: { icon: 'folder', title: 'No favorites yet', description: 'Save a prompt or collection to keep it within reach.', action: 'Browse collections', href: collections },
    completed: { icon: 'check', title: 'No completed work yet', description: 'Finished workflow runs and reviewed findings will appear here.' },
    scheduled: scheduledEmptyState,
    upcoming: scheduledEmptyState,
    outgoing: { icon: 'folder', title: 'Nothing shared yet', description: 'Share a collection to keep teammates up to date.', action: 'Browse collections', href: collections },
    team: { icon: 'workflows', title: 'No team updates yet', description: 'Workflow and collection updates from your team will appear here.' },
    findings: { icon: 'chart-bars', title: 'Finding history is building', description: 'Trends will appear as assistants complete more checks.' },
    assistants: { icon: 'assistants', title: 'No shared assistants yet', description: 'Shared assistants will appear here with their latest status.' }
  };

  function getDashboardData(partial) {
    const cards = { ...fullCards };
    const activity = { ...fullActivity };
    if (partial) {
      for (const [key, items] of Object.entries(partialItems)) cards[key] = { ...cards[key], items };
      Object.assign(activity, { recent: cards.resume.items, favorites: [], completed: [], scheduled: [] });
    }
    cards.favorites = { title: 'Saved Work', icon: 'folder', items: activity.favorites };
    cards.upcoming = { title: 'Coming Up', icon: 'clock', items: activity.scheduled };
    const queuedReviews = cards.waiting.items;
    const reviewAgeGroups = [
      { label: 'Today', items: queuedReviews.filter(item => item.daysAgo === 0) },
      { label: '1–2 days', items: queuedReviews.filter(item => item.daysAgo >= 1 && item.daysAgo <= 2) },
      { label: '3+ days', items: queuedReviews.filter(item => item.daysAgo >= 3), oldest: true }
    ];
    const teamActivity = partial ? fullTeamActivity.map(lane => ({
      ...lane, items: lane.key === 'shared' ? cards.shared.items : []
    })) : fullTeamActivity;
    const teamDays = dashboardDays.map(({ date, daysAgo }) => ({
      date,
      lanes: teamActivity.map(({ key, label, items }) => ({ key, label, items: items.filter(item => item.daysAgo === daysAgo) }))
    }));
    const coverage = partial ? fullCoverage.slice(0, 1) : fullCoverage;
    const sharedAssistants = partial ? [] : fullSharedAssistants;
    const assistantHealth = assistantHealthStates.map(group => ({
      ...group, entries: sharedAssistants.filter(item => item.state === group.key)
    }));
    const findingHistory = partial ? [earlyFinding] : fullFindingHistory;
    const findingDays = dashboardDays.map(({ date, daysAgo }) => ({
      date,
      opened: findingHistory.filter(finding => finding.opened === daysAgo),
      resolved: findingHistory.filter(finding => finding.resolved === daysAgo)
    }));
    const criticalOpen = findingHistory.filter(finding => finding.critical && finding.resolved === undefined);
    return { partial, cards, activity, queuedReviews, reviewAgeGroups, teamActivity, teamDays, coverage, sharedAssistants, assistantHealth, findingDays, criticalOpen };
  }

  let dashboardData = getDashboardData(new URLSearchParams(location.search).get('data') === 'partial');
  const question = document.querySelector('#home-question');
  const prompts = document.querySelector('#home-prompts');
  const web = document.querySelector('#home-web');
  const dialog = document.querySelector('#home-dialog');
  const dialogLink = document.querySelector('#home-dialog-link');
  const dialogDetails = dialog.querySelector('[data-home-dialog-details]');

  function icon(name) {
    return `<svg${name === 'assistants' ? ' class="home-assistant-icon"' : ''} aria-hidden="true"><use href="#home-${name}"/></svg>`;
  }

  function renderEmptyState({ icon: iconName, title, description, action, href }) {
    return `<div class="home-empty">
      <span class="home-empty-icon">${icon(iconName)}</span>
      <div>
        <p class="home-empty-title">${title}</p>
        <p>${description}</p>
        ${action ? `<a class="home-empty-action" href="${href}">${action}${icon('arrow')}</a>` : ''}
      </div>
    </div>`;
  }

  function renderEmptyChart(state, preview) {
    return `<div class="home-chart-empty">
      <div class="home-chart-preview" aria-hidden="true">${preview}</div>
      ${renderEmptyState(state)}
    </div>`;
  }

  const findingsPreview = `<div class="home-findings-days home-findings-preview">
    ${[[42, 20], [56, 32], [48, 28], [80, 42], [62, 36], [88, 50], [70, 36]].map(pair => `
      <span class="home-findings-pair">${pair.map(height =>
        `<span class="home-findings-bar" style="height: ${height}%"></span>`).join('')}</span>`).join('')}
  </div>`;
  const assistantHealthPreview = `<div class="home-assistant-health-bar home-health-preview">
    ${[3, 2, 1, 2].map(weight => `<span class="home-assistant-health-segment" style="--assistant-count: ${weight}"></span>`).join('')}
  </div>`;

  function spacedMetadata(text) {
    return text.split(/( · )/).flatMap(part => {
      if (part !== ' · ') return [part];
      const separator = document.createElement('span');
      separator.className = 'home-meta-separator';
      separator.textContent = '·';
      return [' ', separator, ' '];
    });
  }

  function showDetails(title, summary, item, details = null) {
    dialog.querySelector('h2').replaceChildren(...spacedMetadata(title));
    dialog.querySelector('p').replaceChildren(...spacedMetadata(summary));
    dialogDetails.replaceChildren(...(details ? [details] : []));
    dialogDetails.hidden = !details;
    dialogLink.hidden = !item;
    if (item) {
      dialogLink.href = item.href;
      dialogLink.textContent = `Open ${item.destination} in new tab`;
    } else {
      dialogLink.removeAttribute('href');
    }
    dialog.showModal();
  }

  function showListDetails(title, summary, groups) {
    const details = document.createDocumentFragment();
    for (const [label, entries] of groups) {
      if (!entries.length) continue;
      const heading = document.createElement('h3');
      heading.textContent = `${label} (${entries.length})`;
      const list = document.createElement('ul');
      for (const entry of entries) {
        const item = document.createElement('li');
        const name = document.createElement('strong');
        name.textContent = entry.title;
        const link = document.createElement('a');
        link.textContent = entry.destination;
        link.href = entry.href;
        link.target = '_blank';
        link.rel = 'noopener';
        link.title = `Open ${entry.destination} in new tab`;
        const context = document.createElement('span');
        context.className = 'home-dialog-detail-context';
        if (entry.meta) context.append(...spacedMetadata(`${entry.meta} · `));
        context.append(link);
        const description = document.createElement('p');
        description.textContent = entry.summary;
        item.append(name, context, description);
        list.append(item);
      }
      details.append(heading, list);
    }
    showDetails(title, summary, null, details.hasChildNodes() ? details : null);
  }

  function showFindingDetails(title, summary, groups) {
    showListDetails(title, summary, groups.map(([label, findings]) => [label, findings.map(finding => ({
      title: finding.title,
      summary: finding.summary,
      href: `${assistant}?id=${finding.assistantId}`,
      destination: findingAssistantNames[finding.assistantId],
      meta: finding.critical ? 'Critical' : ''
    }))]));
  }

  function selectTab(tab) {
    for (const button of tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]')) {
      const selected = button === tab;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
    }
  }

  function renderRows(items, key, showLeadSummary = false) {
    const titleOnly = key === 'attention';
    return `<ul class="home-board-list">${items.map((item, index) => `
        <li class="home-board-row"${item.tone ? ` data-tone="${item.tone}"` : ''}>
          <button class="home-board-item" type="button" data-summary="${key}" data-index="${index}">
            ${item.avatar
              ? `<span class="home-avatar home-team-avatar" aria-hidden="true">${item.avatar}</span>`
              : `<span class="home-tile" data-kind="${item.icon}">${icon(item.icon)}</span>`}
            <span class="home-board-copy">
              <strong>${item.title}</strong>
              ${titleOnly ? `<span class="sr-only">${item.meta}</span>` : item.runStep ? `
                <span class="home-run-progress my-1" aria-hidden="true">
                  <span class="home-run-fill" style="--run-step: ${item.runStep.number}; --run-step-total: ${item.runStep.total}"></span>
                </span>
                <span class="home-board-meta home-run-meta">
                  <span>Step ${item.runStep.number} of ${item.runStep.total}: ${item.runStep.label}…</span>
                  <span class="home-run-elapsed">${item.meta}</span>
                </span>
              ` : `<span class="home-board-meta">${item.tone === 'pending' ? icon('clock') : ''}<span data-home-meta>${item.meta}</span></span>`}
              ${!titleOnly && index === 0 && showLeadSummary ? `<span class="home-board-summary">${item.summary}</span>` : ''}
            </span>
          </button>
          <a class="home-board-open" href="${item.href}" target="_blank" rel="noopener" aria-label="Open ${item.destination} in new tab" title="Open ${item.destination} in new tab">${icon('external')}</a>
        </li>`).join('')}</ul>`;
  }

  const dashboardPreview = document.querySelector('.home-dashboard-preview');
  const homeSurface = dashboardPreview.closest('.home-surface');
  const homeLanding = document.getElementById('ask-ivy');
  const dashboardBody = document.querySelector('.home-dashboard-body');
  const upArrow = dashboardPreview.querySelector('.home-dashboard-arrow[href="#ask-ivy"]');
  const downArrow = dashboardPreview.querySelector('.home-dashboard-arrow[href="#home-dashboard-views"]');

  let activeDashboardTooltip;

  function hideDashboardTooltip() {
    if (!activeDashboardTooltip) return;
    activeDashboardTooltip.hidden = true;
    activeDashboardTooltip = null;
  }

  for (const trigger of document.querySelectorAll('[data-home-tab], .home-dashboard-arrow')) {
    const tooltip = document.getElementById(trigger.getAttribute('aria-describedby'));
    const show = () => {
      hideDashboardTooltip();
      tooltip.hidden = false;
      const anchor = trigger.getBoundingClientRect();
      const { clientWidth, clientHeight } = document.documentElement;
      const { offsetWidth, offsetHeight } = tooltip;
      const above = anchor.bottom + offsetHeight + 12 > clientHeight;
      const left = Math.min(Math.max(8, anchor.left + (anchor.width - offsetWidth) / 2), clientWidth - offsetWidth - 8);
      tooltip.toggleAttribute('data-above', above);
      tooltip.style.left = `${left}px`;
      tooltip.style.top = `${above ? anchor.top - offsetHeight - 4 : anchor.bottom + 4}px`;
      activeDashboardTooltip = tooltip;
    };
    const hide = () => {
      if (activeDashboardTooltip === tooltip) hideDashboardTooltip();
    };
    const leave = ({ relatedTarget }) => {
      if (trigger.matches(':focus-visible') || trigger.contains(relatedTarget) || tooltip.contains(relatedTarget)) return;
      hide();
    };
    trigger.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') show();
    });
    trigger.addEventListener('focus', () => {
      if (trigger.matches(':focus-visible')) show();
    });
    trigger.addEventListener('blur', hide);
    trigger.addEventListener('click', hide);
    trigger.addEventListener('pointerleave', leave);
    tooltip.addEventListener('pointerleave', leave);
  }
  document.addEventListener('scroll', hideDashboardTooltip, { capture: true, passive: true });
  window.addEventListener('resize', hideDashboardTooltip);

  if (window === window.top) {
    const switcher = document.querySelector('.home-review-switcher');
    const picker = switcher.querySelector('[data-review-layout]');
    const dataPicker = switcher.querySelector('[data-review-data]');
    const { dataset } = document.documentElement;
    picker.value = dataset.dashboardLayout ?? '';
    dataPicker.value = dashboardData.partial ? 'partial' : 'full';
    switcher.hidden = false;
    picker.addEventListener('change', () => {
      if (picker.value) dataset.dashboardLayout = picker.value;
      else delete dataset.dashboardLayout;
      homeSurface.scrollTo({ top: 0, behavior: 'instant' });
    });
    dataPicker.addEventListener('change', () => {
      dashboardData = getDashboardData(dataPicker.value === 'partial');
      renderDashboard();
      applyBoardSizes(document.querySelector('.home-dashboard-panel:not([hidden]) > .home-board'));
    });
  }

  function updateDashboardArrows() {
    const { scrollTop, scrollHeight, clientHeight } = homeSurface;
    // The down link aligns the start of the dashboard with the top of the scroll area.
    const dashboardStart = Math.min(homeLanding.offsetHeight, scrollHeight - clientHeight);
    upArrow.toggleAttribute('inert', scrollTop <= 0);
    downArrow.toggleAttribute('inert', scrollTop > 0 && scrollTop >= dashboardStart - 1);
  }

  homeSurface.addEventListener('scroll', updateDashboardArrows, { passive: true });
  // Leave room for the preview above the fold and keep linked cards clear of it when pinned.
  const dashboardLayoutObserver = new ResizeObserver(() => {
    homeSurface.style.setProperty('--home-dashboard-preview-height', `${dashboardPreview.getBoundingClientRect().height}px`);
    updateDashboardArrows();
  });
  for (const section of [homeLanding, dashboardPreview, dashboardBody]) dashboardLayoutObserver.observe(section);
  const workspace = document.querySelector('.home-content');
  const editLayout = document.querySelector('[data-edit-layout]');
  const resetLayout = document.querySelector('[data-reset-layout]');
  const layoutHelp = document.querySelector('#home-layout-help');
  const layoutStatus = document.querySelector('[data-layout-status]');
  const nowTab = document.getElementById('home-tab-happening');
  const nowBoard = document.querySelector('#home-panel-happening > .home-board');
  const teamUpdatesCard = document.querySelector('[data-home-card="team"]');
  const sourcesCard = document.getElementById('your-sources');
  const sourceList = sourcesCard.querySelector('.home-source-list');
  const allSourceTiles = [...sourceList.querySelectorAll('[data-source]')];
  let sourceTiles = allSourceTiles;
  const moreSources = sourceList.querySelector('[data-more-sources]');
  const moreSourceCount = moreSources.querySelector('[data-more-source-count]');
  const defaultLayouts = new Map();
  const widgetSizes = new Map();
  let drag;
  let resize;

  for (const card of document.querySelectorAll('[data-home-card]')) {
    const key = card.dataset.homeCard;
    const { title, icon: cardIcon } = dashboardData.cards[key];
    const headingId = `home-card-${key}`;
    card.setAttribute('aria-labelledby', headingId);
    card.innerHTML = `<h2 class="home-card-heading" id="${headingId}">${icon(cardIcon)}${title}</h2><div data-home-items></div>`;
  }


  function renderDashboard() {
    const { partial, cards, activity, coverage, findingDays, criticalOpen, queuedReviews,
      reviewAgeGroups, teamActivity, teamDays, assistantHealth, sharedAssistants } = dashboardData;
    sourceTiles = partial ? allSourceTiles.filter(source => source.dataset.source === 'Microsoft 365') : allSourceTiles;
    for (const source of allSourceTiles) source.parentElement.hidden = !sourceTiles.includes(source);
    const syncedSources = sourceTiles.filter(source => source.dataset.status === 'Synced').length;
    const sourcesNeedingAttention = sourceTiles.length - syncedSources;
    const sourceSummary = [`${syncedSources} synced`];
    if (sourcesNeedingAttention) sourceSummary.push(`${sourcesNeedingAttention} ${sourcesNeedingAttention === 1 ? 'needs' : 'need'} attention`);
    sourcesCard.querySelector('[data-source-summary]').replaceChildren(...spacedMetadata(sourceSummary.join(' · ')));
    sourcesCard.querySelector('[data-source-guidance]').hidden = !partial;
    sourceList.querySelector('[data-add-source]').parentElement.hidden = partial;
    for (const card of document.querySelectorAll('[data-home-card]')) {
      const key = card.dataset.homeCard;
      const { items } = cards[key];
      card.querySelector('[data-home-items]').innerHTML = items.length
        ? renderRows(items, key, card.classList.contains('home-board-primary'))
        : renderEmptyState(partialEmptyStates[key]);
    }
    for (const panel of document.querySelectorAll('[data-home-activity]')) {
      const key = panel.dataset.homeActivity;
      panel.innerHTML = activity[key].length ? renderRows(activity[key], key) : renderEmptyState(partialEmptyStates[key]);
    }
    for (const meta of document.querySelectorAll('[data-home-meta]')) {
      meta.replaceChildren(...spacedMetadata(meta.textContent));
    }
    document.querySelector('[data-coverage]').innerHTML = coverage.map(({ name, id, passed, findings }) => `
      <a class="home-coverage-row" href="${assistant}?id=${id}" target="_blank" rel="noopener"
         aria-label="${name}: ${passed} passed, ${findings} with findings. Open in new tab">
        <strong>${name}</strong>
        <span class="home-coverage-result" data-result="${findings ? 'findings' : 'passed'}">${passed}/${passed + findings} passed</span>
      </a>`).join('');

    const findingsHistoryPending = partial || findingDays.every(day => !day.opened.length && !day.resolved.length);
    document.querySelector('[data-findings-chart]').hidden = findingsHistoryPending;
    const findingsPlaceholder = document.querySelector('[data-findings-placeholder]');
    findingsPlaceholder.hidden = !findingsHistoryPending;
    findingsPlaceholder.innerHTML = findingsHistoryPending ? renderEmptyChart(partialEmptyStates.findings, findingsPreview) : '';

    const findingsNet = findingDays.reduce((net, day) => net + day.opened.length - day.resolved.length, 0);
    const findingsPeak = Math.max(2, ...findingDays.flatMap(day => [day.opened.length, day.resolved.length]));
    const findingsScale = 2 * Math.ceil(findingsPeak / 2);
    document.querySelector('[data-findings-net]').textContent = `${findingsNet > 0 ? '+' : ''}${findingsNet}`;
    document.querySelector('[data-findings-critical]').innerHTML = `${icon('alert')}${criticalOpen.length} critical open${icon('chevron')}`;
    const previewCritical = document.querySelector('[data-preview-critical]');
    previewCritical.textContent = `${criticalOpen.length} critical ${criticalOpen.length === 1 ? 'finding' : 'findings'}`;
    previewCritical.parentElement.hidden = criticalOpen.length === 0;
    const runningCount = cards.running.items.filter(item => item.runStep).length;
    const previewRunning = document.querySelector('[data-preview-running]');
    previewRunning.textContent = `${runningCount} ${runningCount === 1 ? 'run' : 'runs'} in progress`;
    previewRunning.parentElement.hidden = runningCount === 0;
    const previewSources = document.querySelector('[data-preview-sources]');
    previewSources.textContent = `${syncedSources} ${syncedSources === 1 ? 'source' : 'sources'} synced`;
    previewSources.parentElement.hidden = !partial;

    document.querySelector('[data-findings-axis]').innerHTML = [findingsScale, findingsScale / 2, 0].map(tick => `<span>${tick}</span>`).join('');
    document.querySelector('[data-findings-days]').innerHTML = findingDays.map(({ date, opened, resolved }, index) => {
      const critical = opened.filter(finding => finding.critical).length;
      const label = `${dashboardDateFormat.format(date)}: ${opened.length} opened, ${critical} critical, ${resolved.length} resolved`;
      return `<button type="button" class="home-findings-day" data-findings-day="${index}" aria-label="${label}" title="${label}">
        <span class="home-findings-pair" aria-hidden="true">
          <span class="home-findings-bar" data-findings-series="opened" style="height: ${opened.length / findingsScale * 100}%">
            ${critical ? `<span data-findings-series="critical" style="height: ${critical / opened.length * 100}%"></span>` : ''}
          </span>
          <span class="home-findings-bar" data-findings-series="resolved" style="height: ${resolved.length / findingsScale * 100}%"></span>
        </span>
        <span class="home-findings-weekday" aria-hidden="true">${dashboardWeekdayFormat.format(date)}</span>
        <span class="home-findings-date-number" aria-hidden="true">${date.getDate()}</span>
      </button>`;
    }).join('');

    const reviewPeak = Math.max(1, ...reviewAgeGroups.map(({ items }) => items.length));
    document.querySelector('[data-review-total]').textContent = queuedReviews.length;
    const reviewAges = document.querySelector('[data-review-ages]');
    reviewAges.toggleAttribute('data-sparse', partial);
    reviewAges.innerHTML = reviewAgeGroups.map(({ label, items, oldest }, index) => {
      const count = items.length;
      return `<button type="button" class="home-review-age" data-review-age="${index}"${oldest ? ' data-oldest' : ''}
        aria-label="${label}: ${count} ${count === 1 ? 'item' : 'items'} waiting for review">
        <span>${label}</span>
        <span class="home-review-track" aria-hidden="true"><span style="width: ${count / reviewPeak * 100}%"></span></span>
        <strong>${count}</strong>
      </button>`;
    }).join('');

    document.querySelector('[data-team-lanes]').innerHTML = `<span></span>${teamActivity.map(({ key, label, items }) =>
      `<span class="home-team-lane" data-team-kind="${key}"${!items.length ? ' data-sparse' : ''}>${label}</span>`).join('')}`;
    document.querySelector('[data-team-days]').innerHTML = teamDays.map(({ date, lanes }, index) => {
      const totals = lanes.map(({ label, items }) => `${label}: ${items.length}`).join(', ');
      const label = `${dashboardDateFormat.format(date)}. ${totals}`;
      return `<button type="button" class="home-team-day" data-team-day="${index}" aria-label="${label}" title="${label}">
        <span class="home-team-weekday" aria-hidden="true">${dashboardWeekdayFormat.format(date)}</span>
        <span class="home-team-date-number" aria-hidden="true">${date.getDate()}</span>
        ${lanes.map(({ key, items }) => `<span class="home-team-cell" data-team-kind="${key}"${items.length ? ' data-active' : ''}
          aria-hidden="true">${items.length || '–'}</span>`).join('')}
      </button>`;
    }).join('');

    document.querySelector('[data-assistant-health-chart]').hidden = sharedAssistants.length === 0;
    const assistantHealthPlaceholder = document.querySelector('[data-assistant-health-placeholder]');
    assistantHealthPlaceholder.hidden = sharedAssistants.length > 0;
    assistantHealthPlaceholder.innerHTML = sharedAssistants.length ? '' : renderEmptyChart(partialEmptyStates.assistants, assistantHealthPreview);
    document.querySelector('[data-assistant-health-bar]').innerHTML = assistantHealth.filter(({ entries }) => entries.length)
      .map(({ label, key, entries }) => {
        const count = entries.length;
        const description = `${label}: ${count} ${count === 1 ? 'assistant' : 'assistants'}`;
        return `<button type="button" class="home-assistant-health-segment" data-assistant-health-state="${key}"
          style="--assistant-count: ${count}" aria-label="${description}" title="${description}"></button>`;
      }).join('');
    document.querySelector('[data-assistant-health-legend]').innerHTML = assistantHealth.map(({ legend, key, entries }) =>
      `<li data-assistant-health-state="${key}"><span><strong>${entries.length}</strong> ${legend}</span></li>`).join('');

    const pendingChecks = cards.running.items.filter(item => item.tone === 'pending').length;
    const resolvedByDay = findingDays.map(({ resolved }) => resolved.length);
    const oldestReviews = reviewAgeGroups.find(group => group.oldest).items.length;
    const enabledAssistants = sharedAssistants.filter(item => item.state !== 'off').length;
    const metricsByTab = {
      happening: [
        { label: 'Critical findings', value: criticalOpen.length, context: 'Open now', icon: 'alert', tone: criticalOpen.length ? 'critical' : '' },
        { label: 'Runs in progress', value: runningCount, context: pendingChecks ? `${pendingChecks} assistant ${pendingChecks === 1 ? 'check' : 'checks'} pending` : '', icon: 'workflows' },
        { label: 'Sources synced', value: `${syncedSources}/${sourceTiles.length}`, context: sourcesNeedingAttention ? `${sourcesNeedingAttention} ${sourcesNeedingAttention === 1 ? 'needs' : 'need'} attention` : '', icon: 'sources', tone: sourcesNeedingAttention ? 'attention' : '' },
        { label: 'Findings resolved', value: resolvedByDay.reduce((total, count) => total + count, 0), context: partial ? 'History is building' : 'Last 7 days', trend: resolvedByDay, tone: 'resolved' }
      ],
      resume: [
        { label: 'Work to resume', value: cards.resume.items.length, icon: 'chat' },
        { label: 'Awaiting review', value: queuedReviews.length, context: oldestReviews ? `${oldestReviews} waiting 3+ days` : '', icon: 'clock', tone: oldestReviews ? 'attention' : '' },
        { label: 'Saved work', value: activity.favorites.length, icon: 'folder' },
        { label: 'Scheduled runs', value: activity.scheduled.length, context: activity.scheduled.length === 1 ? activity.scheduled[0].meta.split(' · ')[1] : '', icon: 'workflows' }
      ],
      team: [
        ...teamActivity.map(({ key, label }, index) => {
          const trend = teamDays.map(({ lanes }) => lanes[index].items.length);
          const value = trend.reduce((total, count) => total + count, 0);
          return { label, value, context: 'Last 7 days', trend, tone: key };
        }),
        { label: 'Shared assistants', value: sharedAssistants.length, context: sharedAssistants.length ? `${enabledAssistants} enabled` : '', icon: 'assistants' }
      ]
    };

    for (const list of document.querySelectorAll('[data-home-metrics]')) {
      list.innerHTML = metricsByTab[list.dataset.homeMetrics].map(metric => {
        const { label, value, context, trend, tone } = metric;
        const trendMax = trend ? Math.max(...trend) : 0;
        const visual = trend
          ? `<span class="home-metric-trend"${trendMax ? '' : ' data-preview'} aria-hidden="true">${trend.map(count =>
              trendMax ? `<span style="--metric-bar-height: ${count / trendMax * 100}%"></span>` : '<span></span>').join('')}</span>`
          : `<span class="home-metric-icon" aria-hidden="true">${icon(metric.icon)}</span>`;
        return `<div class="home-metric"${tone ? ` data-tone="${tone}"` : ''}>
          <dt>${label}</dt>
          <dd>
            <span><strong class="home-metric-value">${value}</strong>${context ? `<span class="home-metric-context">${context}</span>` : ''}</span>
            ${visual}
          </dd>
        </div>`;
      }).join('');
    }
  }

  renderDashboard();

  for (const board of document.querySelectorAll('.home-board')) {
    const widgets = [...board.children];
    defaultLayouts.set(board, widgets);
    for (const widget of widgets) {
      widget.dataset.widget ??= widget.dataset.homeCard;
      const title = widget.querySelector('h2').textContent.trim();
      if (board === nowBoard) widget.style.setProperty('--widget-width', widget.dataset.boardWidth);
      const content = document.createElement('div');
      content.className = 'home-widget-content';
      content.append(...widget.children);
      widget.append(content);
      for (const action of ['Move', 'Resize']) {
        const handle = document.createElement('button');
        handle.type = 'button';
        handle.className = action === 'Move' ? 'home-widget-handle' : 'home-widget-handle home-widget-resize';
        handle.setAttribute('aria-label', `${action} ${title}`);
        handle.setAttribute('aria-describedby', layoutHelp.id);
        handle.innerHTML = icon(action === 'Move' ? 'grip' : 'resize');
        if (action === 'Move') widget.prepend(handle);
        else widget.insertBefore(handle, board === nowBoard ? content : null);
      }
    }
  }

  function boardGrid(board) {
    const style = getComputedStyle(board);
    const columns = Number(style.getPropertyValue('--board-column-count'));
    const packed = Boolean(Number(style.getPropertyValue('--board-columns')));
    return {
      columns,
      minSpan: packed ? 3 : 1,
      packed,
      columnStep: (board.clientWidth + parseFloat(style.columnGap)) / columns,
      heightStep: parseFloat(style.getPropertyValue('--board-height-step'))
    };
  }

  function applyWidgetSize(widget, grid) {
    const size = widgetSizes.get(widget);
    if (size?.width) {
      const span = Math.max(grid.minSpan, Math.round(size.width * grid.columns));
      widget.style.setProperty('--widget-span', span);
    } else {
      widget.style.removeProperty('--widget-span');
    }
    if (grid.packed) {
      const span = Number(widget.style.getPropertyValue('--widget-span')) || Number(widget.dataset.boardWidth);
      const start = Number(widget.style.getPropertyValue('--widget-column')) || 1;
      if (start + span - 1 > grid.columns) widget.style.setProperty('--widget-column', grid.columns - span + 1);
    }
  }

  function fitSources(height) {
    let visibleCount = sourceTiles.length;
    if (height) {
      const listStyle = getComputedStyle(sourceList);
      const columns = listStyle.gridTemplateColumns.split(' ');
      const tileSize = Math.min(parseFloat(columns[0]), parseFloat(listStyle.getPropertyValue('--source-tile-size')));
      const rowGap = parseFloat(listStyle.rowGap);
      const cardStyle = getComputedStyle(sourcesCard);
      const insetTop = sourceList.getBoundingClientRect().top - sourcesCard.getBoundingClientRect().top;
      const insetBottom = parseFloat(cardStyle.paddingBottom) + parseFloat(cardStyle.borderBottomWidth);
      const rows = Math.max(1, Math.floor((height - insetTop - insetBottom + rowGap) / (tileSize + rowGap)));
      const slots = Math.max(2, columns.length * rows);

      // Reserve one slot for Add and a second for the overflow tile as needed.
      if (slots <= sourceTiles.length) visibleCount = slots - 2;
    }

    const hiddenCount = sourceTiles.length - visibleCount;
    for (const [index, source] of sourceTiles.entries()) {
      source.parentElement.hidden = index >= visibleCount;
    }
    moreSources.parentElement.hidden = hiddenCount === 0;
    if (hiddenCount) {
      moreSourceCount.textContent = `+${hiddenCount}`;
      moreSources.setAttribute('aria-label', `${hiddenCount} more sources`);
    }
  }

  function arrangeBoard(board) {
    if (board.parentElement.hidden) return;
    if (board === nowBoard) fitSources(widgetSizes.get(sourcesCard)?.height);
    const grid = boardGrid(board);
    const { columns, heightStep } = grid;
    if (board === teamUpdatesCard.parentElement) {
      teamUpdatesCard.toggleAttribute('data-stack-updates', widgetSpan(teamUpdatesCard, grid) * 2 <= columns);
    }
    const order = drag?.board === board ? drag.order : [...board.children];
    const widgets = order.map(widget => {
      const content = widget.querySelector('.home-widget-content');
      const frame = getComputedStyle(widget);
      const insets = parseFloat(frame.paddingTop) + parseFloat(frame.paddingBottom)
        + parseFloat(frame.borderTopWidth) + parseFloat(frame.borderBottomWidth);
      const minimumHeight = Math.max(content.getBoundingClientRect().height + insets, widgetSizes.get(widget)?.height ?? 0);
      return { widget, height: Math.ceil(minimumHeight / heightStep) };
    });
    for (const { widget, height } of widgets) {
      widget.style.setProperty('--widget-min-height', `${height * heightStep}px`);
    }

    if (!grid.packed) {
      const rows = order.map(widget => widget.offsetTop);
      const lastRow = Math.max(...rows);
      order.forEach((widget, index) => widget.toggleAttribute('data-fill-board-row', rows[index] < lastRow));
      return;
    }

    const gutter = 1;
    const heights = Array(columns).fill(0);
    let previousRow = 0;

    // Pack each card into the earliest available group of columns in reading order.
    for (const item of widgets) {
      const { widget, height } = item;
      const width = widgetSpan(widget, grid);
      let start = 0;
      let row = Infinity;
      for (let column = 0; column <= columns - width; column++) {
        const available = Math.max(previousRow, ...heights.slice(column, column + width));
        if (available < row) {
          start = column;
          row = available;
        }
      }
      heights.fill(row + height + gutter, start, start + width);
      previousRow = row;
      item.start = start;
      item.row = row;
      item.width = width;
    }

    // Only rows with content below them have a gap to fill.
    const rowEnds = new Map();
    for (const [index, item] of widgets.entries()) {
      const { start, row, width } = item;
      const next = widgets.slice(index + 1).find(item => item.start < start + width && item.start + item.width > start);
      if (next) {
        item.end = next.row - gutter;
        rowEnds.set(row, Math.max(rowEnds.get(row) ?? 0, item.end));
      }
    }
    for (const { widget, start, row, height, end: nextCardEnd } of widgets) {
      const end = nextCardEnd ?? Math.max(row + height, rowEnds.get(row) ?? 0);
      widget.style.setProperty('--widget-column', start + 1);
      widget.style.setProperty('--widget-row', row + 1);
      widget.style.setProperty('--widget-height', end - row);
    }
  }

  const boardWidths = new WeakMap();
  function applyBoardSizes(board) {
    if (board.parentElement.hidden) return;
    const grid = boardGrid(board);
    for (const widget of board.children) applyWidgetSize(widget, grid);
    arrangeBoard(board);
  }
  const boardObserver = new ResizeObserver(entries => {
    for (const { target, contentRect } of entries) {
      if (boardWidths.get(target) === contentRect.width) continue;
      boardWidths.set(target, contentRect.width);
      applyBoardSizes(target);
    }
  });
  for (const board of defaultLayouts.keys()) boardObserver.observe(board);
  applyBoardSizes(nowBoard);
  const cardSizeObserver = new ResizeObserver(entries => {
    const boards = new Set(entries.map(({ target }) => target.closest('.home-board')));
    for (const board of boards) arrangeBoard(board);
  });
  for (const content of workspace.querySelectorAll('.home-widget-content')) cardSizeObserver.observe(content);

  function commitWidgetPosition(widget, before) {
    if (widget.nextElementSibling === before) return;
    const board = widget.parentElement;
    board.insertBefore(widget, before);
    arrangeBoard(board);
    const position = [...board.children].indexOf(widget) + 1;
    layoutStatus.textContent = `${widget.querySelector('h2').textContent.trim()} moved to position ${position} of ${board.children.length}.`;
  }

  function moveWidget(widget, target) {
    if (!target || target === widget || target.parentElement !== widget.parentElement) return;
    const afterTarget = Boolean(widget.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING);
    commitWidgetPosition(widget, afterTarget ? target.nextElementSibling : target);
  }

  const cardSlides = new WeakMap();

  function slideOtherCards(board, draggedCard, updateLayout) {
    const positions = [...board.children]
      .filter(card => card !== draggedCard)
      .map(card => [card, card.getBoundingClientRect()]);
    for (const [card] of positions) cardSlides.get(card)?.cancel();
    updateLayout();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (const [card, before] of positions) {
      const after = card.getBoundingClientRect();
      const x = before.left - after.left;
      const y = before.top - after.top;
      if (Math.abs(x) < 1 && Math.abs(y) < 1) continue;
      cardSlides.set(card, card.animate(
        [{ translate: `${x}px ${y}px` }, { translate: '0 0' }],
        { duration: 180, easing: 'ease-out' }
      ));
    }
  }

  function liftCard({ widget }) {
    const rect = widget.getBoundingClientRect();
    const preview = widget.cloneNode(true);
    preview.removeAttribute('id');
    for (const child of preview.querySelectorAll('[id]')) child.removeAttribute('id');
    for (const handle of preview.querySelectorAll('.home-widget-handle')) handle.remove();
    preview.classList.add('home-widget-lifted');
    preview.inert = true;
    preview.setAttribute('aria-hidden', 'true');
    Object.assign(preview.style, {
      left: `${rect.left}px`,
      top: `${rect.top}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
      padding: getComputedStyle(widget).padding
    });
    document.body.append(preview);
    widget.classList.add('home-widget-placeholder');
    return preview;
  }

  workspace.addEventListener('pointerdown', event => {
    const handle = event.target.closest('.home-widget-handle');
    if (drag || resize || !handle || !event.isPrimary || event.button !== 0) return;
    const widget = handle.parentElement;
    const board = widget.parentElement;
    const pointer = { handle, widget, board, id: event.pointerId, x: event.clientX, y: event.clientY };
    if (handle.matches('.home-widget-resize')) {
      const grid = boardGrid(board);
      resize = { ...pointer, grid, initial: widgetSizes.get(widget), span: widgetSpan(widget, grid), height: widget.getBoundingClientRect().height };
      widget.classList.add('home-widget-resizing');
    } else {
      drag = { ...pointer, order: [...board.children] };
    }
    handle.setPointerCapture(event.pointerId);
  });

  function widgetSpan(widget, grid) {
    const customized = Number(widget.style.getPropertyValue('--widget-span'));
    if (customized) return customized;
    if (grid.packed) return Number(widget.dataset.boardWidth);
    return Number(getComputedStyle(widget).getPropertyValue('--widget-default-span')) || 1;
  }

  function snappedWidgetSize(grid, initial, span, height, columns, rows) {
    const nextSpan = Math.min(grid.columns, Math.max(grid.minSpan, span + columns));
    return {
      width: nextSpan === span ? initial?.width : nextSpan / grid.columns,
      height: rows ? Math.max(grid.heightStep, (Math.ceil(height / grid.heightStep) + rows) * grid.heightStep) : initial?.height
    };
  }

  function resizeWidget(widget, grid, size) {
    const current = widgetSizes.get(widget);
    if (current?.width === size?.width && (current?.height || 0) === (size?.height || 0)) return;
    const board = widget.parentElement;
    slideOtherCards(board, widget, () => {
      if (size?.width || size?.height) widgetSizes.set(widget, size);
      else widgetSizes.delete(widget);
      applyWidgetSize(widget, grid);
      arrangeBoard(board);
    });
  }

  function announceSize(widget, grid) {
    const title = widget.querySelector('h2').textContent.trim();
    const height = Math.round(widget.getBoundingClientRect().height);
    layoutStatus.textContent = `${title} is ${widgetSpan(widget, grid)} of ${grid.columns} columns wide and ${height} pixels tall.`;
  }

  function finishResize(commit) {
    const { handle, id, widget, grid, initial } = resize;
    resize = null;
    widget.classList.remove('home-widget-resizing');
    if (handle.hasPointerCapture(id)) handle.releasePointerCapture(id);
    if (commit) announceSize(widget, grid);
    else resizeWidget(widget, grid, initial);
  }

  function containsPoint(box, x, y) {
    return x >= box.left && x < box.right && y >= box.top && y < box.bottom;
  }

  workspace.addEventListener('pointermove', event => {
    if (resize?.id === event.pointerId) {
      const { grid, initial, span, height, x, y, widget } = resize;
      const columns = Math.round((event.clientX - x) / grid.columnStep);
      const rows = Math.round((event.clientY - y) / grid.heightStep);
      resizeWidget(widget, grid, snappedWidgetSize(grid, initial, span, height, columns, rows));
      return;
    }
    if (!drag || event.pointerId !== drag.id) return;
    const x = event.clientX - drag.x;
    const y = event.clientY - drag.y;
    if (!drag.lifted && Math.hypot(x, y) < 5) return;
    drag.lifted ??= liftCard(drag);
    drag.lifted.style.translate = `${x}px ${y}px`;

    const { board, order, widget } = drag;
    const boardRect = board.getBoundingClientRect();
    const localX = event.clientX - boardRect.left;
    const localY = event.clientY - boardRect.top;
    // Use the settled grid positions, independent of the cards still sliding.
    if (drag.hoverSlot && containsPoint(drag.hoverSlot, localX, localY)) return;
    drag.hoverSlot = null;
    for (const target of order) {
      if (target === widget) continue;
      const slot = { left: target.offsetLeft, right: target.offsetLeft + target.offsetWidth,
        top: target.offsetTop, bottom: target.offsetTop + target.offsetHeight };
      if (!containsPoint(slot, localX, localY)) continue;
      const targetIndex = order.indexOf(target);
      drag.hoverSlot = slot;
      slideOtherCards(board, widget, () => {
        order.splice(order.indexOf(widget), 1);
        order.splice(targetIndex, 0, widget);
        order.forEach((card, index) => { card.style.order = index; });
        arrangeBoard(board);
      });
      break;
    }
  });

  function finishDrag(commit) {
    const { board, handle, id, widget, order, lifted } = drag;
    drag = null;
    if (handle.hasPointerCapture(id)) handle.releasePointerCapture(id);
    if (!lifted) return;
    lifted.remove();
    widget.classList.remove('home-widget-placeholder');
    slideOtherCards(board, widget, () => {
      for (const card of order) card.style.removeProperty('order');
      if (commit) commitWidgetPosition(widget, order[order.indexOf(widget) + 1] ?? null);
      arrangeBoard(board);
    });
  }

  function endDrag(event) {
    if (resize?.id === event.pointerId) {
      finishResize(event.type === 'pointerup');
      return;
    }
    if (!drag || event.pointerId !== drag.id) return;
    const boardRect = drag.board.getBoundingClientRect();
    finishDrag(event.type === 'pointerup' && containsPoint(boardRect, event.clientX, event.clientY));
  }

  workspace.addEventListener('pointerup', endDrag);
  workspace.addEventListener('pointercancel', endDrag);
  workspace.addEventListener('lostpointercapture', endDrag);

  document.addEventListener('click', event => {
    if (event.target.closest('[data-show-now], a[href="#your-sources"]:not([target])')) {
      selectTab(nowTab);
    }
    const trigger = event.target.closest('button');
    if (!trigger) return;
    if (trigger === editLayout) {
      const editing = workspace.toggleAttribute('data-editing-layout');
      trigger.setAttribute('aria-pressed', String(editing));
      trigger.querySelector('span').textContent = editing ? 'Done' : 'Edit layout';
      resetLayout.hidden = !editing;
      layoutHelp.hidden = !editing;
    }
    if (trigger === resetLayout) {
      const board = workspace.querySelector('.home-dashboard-panel:not([hidden]) > .home-board');
      board.append(...defaultLayouts.get(board));
      for (const widget of board.children) widgetSizes.delete(widget);
      applyBoardSizes(board);
      layoutStatus.textContent = 'Layout reset for this tab.';
    }
    if (trigger.matches('.home-tabs [role="tab"]')) selectTab(trigger);
    if (trigger.matches('[data-show-attention]')) {
      selectTab(nowTab);
      nowTab.focus();
    }
    if (trigger.matches('[data-open-prompts]')) {
      prompts.open = true;
      prompts.querySelector('summary').focus();
    }
    if (trigger.matches('[data-prompt]')) {
      question.value = trigger.dataset.prompt;
      prompts.open = false;
      question.focus();
    }
    if (trigger === web) web.setAttribute('aria-pressed', String(web.getAttribute('aria-pressed') === 'false'));
    if (trigger.matches('[data-summary]')) {
      const key = trigger.dataset.summary;
      const item = (dashboardData.cards[key]?.items ?? dashboardData.activity[key])[Number(trigger.dataset.index)];
      showDetails(item.title, item.summary, item);
    }
    if (trigger.matches('[data-findings-day]')) {
      const { date, opened, resolved } = dashboardData.findingDays[Number(trigger.dataset.findingsDay)];
      const summary = opened.length || resolved.length
        ? `${opened.length} opened · ${resolved.length} resolved`
        : 'No findings opened or resolved on this day.';
      showFindingDetails(`Findings on ${dashboardDateFormat.format(date)}`, summary, [['Opened', opened], ['Resolved', resolved]]);
    }
    if (trigger.matches('[data-findings-critical]')) {
      showFindingDetails('Critical open findings', dashboardData.criticalOpen.length
        ? 'All open critical findings, including those opened before the last 7 days.'
        : 'There are no critical findings open.', [['Open', dashboardData.criticalOpen]]);
    }
    if (trigger.matches('[data-review-age]')) {
      const { label, items } = dashboardData.reviewAgeGroups[Number(trigger.dataset.reviewAge)];
      showListDetails(`Review queue · ${label}`, items.length
        ? 'Open an item to continue its review.'
        : 'No items are waiting for review in this age group.', [['Waiting for review', items]]);
    }
    if (trigger.matches('[data-team-day]')) {
      const { date, lanes } = dashboardData.teamDays[Number(trigger.dataset.teamDay)];
      showListDetails(`Team activity on ${dashboardDateFormat.format(date)}`, lanes.some(({ items }) => items.length)
        ? 'Open a shared item or update in a new tab.'
        : 'No team activity was recorded that day.', lanes.map(({ label, items }) => [label, items]));
    }
    if (trigger.matches('[data-assistant-health-state]')) {
      const { label, entries } = dashboardData.assistantHealth.find(group => group.key === trigger.dataset.assistantHealthState);
      const results = entries.map(entry => ({ ...entry, href: `${assistant}?id=${entry.id}`, destination: 'Assistant details' }));
      showListDetails(`Shared assistants · ${label}`, 'Open an assistant to see its findings, sources, or run history.', [[label, results]]);
    }
    if (trigger.matches('[data-source]')) showDetails(trigger.dataset.source, trigger.dataset.status);
    if (trigger === moreSources) {
      const hiddenSources = sourceTiles.filter(source => source.parentElement.hidden);
      showDetails(`${hiddenSources.length} more sources`, hiddenSources.map(source => `${source.dataset.source} (${source.dataset.status})`).join(' · '));
    }
    if (trigger.matches('[data-add-source]')) showDetails('Browse sources', 'This offline preview shows where additional sources would be added.');
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') hideDashboardTooltip();
    if (resize && event.key === 'Escape') {
      event.preventDefault();
      finishResize(false);
      return;
    }
    if (drag && event.key === 'Escape') {
      event.preventDefault();
      finishDrag(false);
      return;
    }
    const handle = event.target.closest('.home-widget-handle');
    if (handle && ['ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown'].includes(event.key)) {
      event.preventDefault();
      const widget = handle.parentElement;
      if (handle.matches('.home-widget-resize')) {
        const board = widget.parentElement;
        const grid = boardGrid(board);
        const columns = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
        const rows = event.key === 'ArrowUp' ? -1 : event.key === 'ArrowDown' ? 1 : 0;
        const initial = widgetSizes.get(widget);
        const height = initial?.height ?? widget.getBoundingClientRect().height;
        const size = snappedWidgetSize(grid, initial, widgetSpan(widget, grid), height, columns, rows);
        resizeWidget(widget, grid, size);
        announceSize(widget, grid);
        return;
      }
      const previous = event.key === 'ArrowLeft' || event.key === 'ArrowUp';
      moveWidget(widget, previous ? widget.previousElementSibling : widget.nextElementSibling);
      handle.focus();
      return;
    }
    const tablist = event.target.closest('.home-tabs');
    if (!tablist) return;
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const index = tabs.indexOf(event.target);
    const next = {
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    }[event.key];
    if (index < 0 || next === undefined) return;
    event.preventDefault();
    selectTab(tabs[next]);
    tabs[next].focus();
  });

  question.form.addEventListener('submit', event => {
    event.preventDefault();
    const message = question.value.trim();
    if (message) showDetails(message, 'This is an offline preview of the Ask Ivy composer.');
  });
})();
