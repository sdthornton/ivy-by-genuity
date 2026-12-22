(() => {
  const assistant = 'assistant-show.html';
  const workflows = 'workflows.html';
  const collections = '../collections-index.html';
  const chat = '../collection-show-chat-version.html';

  const criticalFinding = { title: 'Unexpected sign-in followed by an admin role grant', description: 'Entra ID flagged an unfamiliar sign-in.', issueStatus: 'Critical', reference: 'Identity & Access', meta: 'Assistant · Just now', summary: 'Entra ID recorded a privileged role assignment shortly after an unfamiliar sign-in.', icon: 'assistants', tone: 'critical', href: assistant + '?id=1', destination: 'Identity & Access' };
  const recentFinding = { title: '9 inactive accounts retain application access', description: 'Updated during the latest identity check.', issueStatus: 'Recent finding', reference: 'Identity & Access', meta: 'Assistant · 15 minutes ago', summary: 'Nine enabled accounts still have application assignments. The latest Microsoft 365 evidence shows no recent activity for those accounts.', icon: 'assistants', tone: 'update', href: assistant + '?id=1', destination: 'Identity & Access' };
  const registrationFinding = { title: 'MFA registration evidence is missing for two privileged accounts', description: 'Two admin accounts need review.', issueStatus: 'Open finding', reference: 'Identity & Access', meta: 'Assistant · Today', summary: 'Two privileged accounts are missing MFA registration evidence.', icon: 'assistants', tone: 'attention', href: assistant + '?id=1', destination: 'Identity & Access' };

  const fullCards = {
    attention: { title: 'Needs Attention', icon: 'warning', items: [
      criticalFinding,
      recentFinding,
      { title: 'The weekly changes roundup is ready', description: '53 account, device, and sharing changes summarized.', issueStatus: 'Workflow result', reference: 'Summarize changes since last week', summary: 'The run gathered 18 account changes, 26 device changes, and 9 sharing changes for the weekly team update.', icon: 'workflows', tone: 'update', href: workflows, destination: 'Workflows' },
      { title: 'Which devices should be in the next patch window?', description: 'Ivy asked a follow-up and is waiting for your reply.', issueStatus: 'Chat follow-up', reference: 'Patch readiness follow-up', summary: 'Ivy asked which devices to include in the next patch window. Your reply will help narrow the review.', icon: 'chat', tone: 'update', href: chat, destination: 'Chat preview' },
      { title: 'Three backup jobs failed in the last 24 hours', description: 'Your daily failure threshold was reached.', issueStatus: 'Workflow alert', reference: 'Prepare a backup readiness summary', summary: 'Your workflow triggered the alert you set for three or more failed backup jobs in a day. Open Workflows to review the run.', icon: 'workflows', tone: 'attention', href: workflows, destination: 'Workflows' }
    ] },
    running: { title: 'Running Now', icon: 'clock', items: [
      { title: 'Device health review', meta: '4 min elapsed', summary: 'The run connected to its endpoint sources and is collecting evidence before evaluating device health.', icon: 'workflows', runStep: { number: 2, total: 3, label: 'Collecting evidence' }, href: workflows, destination: 'Workflows' },
      { title: 'Network Health', meta: 'First check pending', summary: 'Connectivity and DNS checks will run when the first investigation starts.', icon: 'assistants', tone: 'pending', href: assistant + '?id=4', destination: 'Network Health' }
    ] },
    resume: { title: 'Resume Work', icon: 'chat', items: [
      { id: 'teams-access-chat', title: 'Greg can’t access Microsoft Teams', meta: 'Chat · Just now', summary: 'Conditional access looks like the likely cause. The next step is to review the policy and sign-in evidence.', icon: 'chat', href: chat, destination: 'Chat preview', priority: 'high' },
      { id: 'finance-sign-in', title: 'Finance sign-in investigation', meta: 'Assistant · Yesterday', summary: 'Review what changed and which Finance users are affected.', icon: 'assistants', href: assistant + '?id=1', destination: 'Identity & Access' },
      { id: 'device-inventory-draft', title: 'Device inventory follow-up', meta: 'Workflow draft · Yesterday', summary: 'Continue setting up the device inventory review and its schedule.', icon: 'workflows', href: 'workflow-new.html', destination: 'Workflow builder' }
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
  };

  const devicePrompt = { title: 'Find unhealthy devices', meta: 'Prompt · 2 minutes ago', summary: 'Review devices with stale check-ins and repeated update failures.', icon: 'prompt', href: chat, destination: 'Chat preview' };
  const weeklyDeviceReview = { title: 'Weekly device health review', meta: 'Workflow · Every Monday', summary: 'A recurring review of device health and management coverage.', icon: 'workflows', href: workflows, destination: 'Workflows' };
  const recommendedPrompt = { title: 'Review changes to privileged accounts', summary: 'Compare role assignments and recent sign-in activity across privileged accounts.', icon: 'prompt', href: chat };
  const completedEndpointReview = { title: 'Weekly endpoint review completed', meta: 'Ready to review · 35 min ago', reviewReady: true, summary: 'The latest Endpoint Health check finished with no open findings.', icon: 'assistants', tone: 'success', href: assistant + '?id=2', destination: 'Endpoint Health' };
  const fullActivity = {
    recent: [fullCards.resume.items[0], devicePrompt, fullCards.resume.items[1]],
    completed: [completedEndpointReview, fullCards.shared.items[2]],
    scheduled: [weeklyDeviceReview],
    findings: [criticalFinding, recentFinding, registrationFinding]
  };
  const favoriteItems = [devicePrompt, weeklyDeviceReview].map(item => ({ ...item, favorite: true }));
  const frequentItems = [
    ...favoriteItems,
    fullCards.shared.items[0],
    { title: 'Identity & Access', icon: 'assistants', href: assistant + '?id=1' },
    recommendedPrompt,
    { title: 'Device inventory checklist', icon: 'folder', href: collections }
  ];

  const fullTeamActivity = [
    { key: 'workflow-runs', label: 'Workflow runs', items: [
      { teammate: 'Alex', title: 'Alex ran backup verification', meta: 'Workflow · Completed', summary: 'The run verified the latest backup for managed workstations.', href: workflows, destination: 'Workflows', daysAgo: 0 },
      { teammate: 'Maya', title: 'Maya ran a device inventory review', meta: 'Workflow · Completed', summary: 'The run identified four devices that need a fresh inventory.', href: workflows, destination: 'Workflows', daysAgo: 0 },
      { teammate: 'Alex', title: 'Alex ran the device health review', meta: 'Workflow · Completed', summary: 'The run grouped devices by check-in and update status.', href: workflows, destination: 'Workflows', daysAgo: 1 },
      { teammate: 'Priya', title: 'Priya ran an application inventory review', meta: 'Workflow · Completed', summary: 'The run compared installed applications against the approved inventory.', href: workflows, destination: 'Workflows', daysAgo: 4 },
      { teammate: 'Maya', title: 'Maya ran a patch readiness review', meta: 'Workflow · Completed', summary: 'The run flagged devices with pending restarts ahead of the patch window.', href: workflows, destination: 'Workflows', daysAgo: 6 }
    ] },
    { key: 'finding-reviews', label: 'Findings reviewed', items: [
      { teammate: 'Jamie', title: 'Jamie reviewed a stale access finding', meta: 'Assistant · Identity & Access', summary: 'Jamie confirmed that a departed user’s application access had been removed.', href: assistant + '?id=1', destination: 'Identity & Access', daysAgo: 0, partial: true },
      { teammate: 'Maya', title: 'Maya reviewed a missed device check-in', meta: 'Assistant · Endpoint Health', summary: 'The laptop checked in again after it reconnected to the network.', href: assistant + '?id=2', destination: 'Endpoint Health', daysAgo: 1 },
      { teammate: 'Jamie', title: 'Jamie reviewed a privileged group membership', meta: 'Assistant · Identity & Access', summary: 'Jamie confirmed the group owner and recorded why the membership was still needed.', href: assistant + '?id=1', destination: 'Identity & Access', daysAgo: 3 },
      { teammate: 'Priya', title: 'Priya reviewed an unused application assignment', meta: 'Assistant · Identity & Access', summary: 'Priya confirmed the account no longer needed access and recorded the follow-up.', href: assistant + '?id=1', destination: 'Identity & Access', daysAgo: 3 }
    ] },
    { key: 'collection-updates', label: 'Collection updates', items: [
      { ...fullCards.team.items[0], teammate: 'Maya' },
      { teammate: 'Jamie', title: 'Jamie updated the access review checklist', meta: 'Collection', summary: 'The checklist now includes a step to confirm who owns each privileged group.', href: collections, destination: 'Collections', daysAgo: 3 },
      { teammate: 'Priya', title: 'Priya updated the patch readiness guide', meta: 'Collection', summary: 'The guide now includes a preflight checklist for devices with pending restarts.', href: collections, destination: 'Collections', daysAgo: 5 }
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
  const completedAssistantChecks = [
    { title: 'Identity & Access', id: 1, passed: 3, findings: 2 },
    { title: 'Endpoint Health', id: 2, passed: 5, findings: 0 }
  ];
  const fullCoverage = [
    ...completedAssistantChecks.map(check => ({
      ...check, state: check.findings ? 'findings' : 'clear', meta: 'Enabled',
      summary: check.findings
        ? `${check.findings} of ${check.passed + check.findings} capabilities reported findings in the latest completed check.`
        : 'No findings are waiting for review.'
    })),
    { id: 4, title: fullCards.running.items[1].title, state: 'pending', coverageLabel: 'First check pending', meta: 'Enabled', summary: fullCards.running.items[1].summary },
    { id: 3, title: 'Endpoint Security', state: 'off', coverageLabel: 'Off', summary: 'Previous findings and run history are still available.' },
    { id: 5, title: 'Application & Licensing', state: 'off', coverageLabel: 'Off · Never run', summary: 'This assistant has yet to run its first check.' }
  ];
  const assistantHealthStates = [
    { key: 'clear', label: 'No open findings', legend: 'Clear' },
    { key: 'findings', label: 'Open findings', legend: 'Findings' },
    { key: 'pending', label: 'First check pending', legend: 'Pending' },
    { key: 'off', label: 'Off', legend: 'Off' }
  ];

  const partialItems = {
    attention: [registrationFinding],
    running: [],
    resume: [fullCards.resume.items[0]],
    shared: [fullCards.shared.items[1]],
    team: []
  };
  const scheduledEmptyState = {
    icon: 'clock', title: 'No scheduled runs yet', description: 'Set up a recurring workflow to see its next run here.',
    action: 'Create a workflow', href: 'workflow-new.html'
  };
  const partialEmptyStates = {
    completed: { icon: 'check', title: 'No completed work yet', description: 'Finished workflow runs and reviewed findings will appear here.' },
    scheduled: scheduledEmptyState,
    team: { icon: 'workflows', title: 'No team updates yet', description: 'Workflow and collection updates from your team will appear here.' },
    assistants: { icon: 'assistants', title: 'No shared assistants yet', description: 'Shared assistants will appear here with their latest status.' }
  };

  function getDashboardData(partial) {
    const cards = { ...fullCards };
    const activity = { ...fullActivity };
    if (partial) {
      for (const [key, items] of Object.entries(partialItems)) cards[key] = { ...cards[key], items };
      Object.assign(activity, { recent: cards.resume.items, completed: [], scheduled: [], findings: [registrationFinding] });
    }
    cards.frequent = { title: 'Favorites & Frequently Used', icon: 'star', items: partial ? favoriteItems.slice(0, 1) : frequentItems };
    const runs = cards.running.items;
    activity.recent = [...runs, ...activity.recent];
    const teamActivity = partial ? fullTeamActivity.map(lane => ({
      ...lane, items: lane.items.filter(item => item.partial)
    })) : fullTeamActivity;
    const teamDays = dashboardDays.map(({ date, daysAgo }) => ({
      date,
      lanes: teamActivity.map(({ key, label, items }) => ({ key, label, items: items.filter(item => item.daysAgo === daysAgo) }))
    }));
    const coverage = partial
      ? fullCoverage.map(entry => entry.id === 2 ? { ...entry, state: 'no-data', coverageLabel: 'No check data' } : entry)
      : fullCoverage;
    const sharedAssistants = partial ? [] : fullCoverage;
    const assistantHealth = assistantHealthStates.map(group => ({
      ...group, entries: sharedAssistants.filter(item => item.state === group.key)
    }));
    return { partial, cards, activity, teamActivity, teamDays, coverage, sharedAssistants, assistantHealth };
  }

  const dashboardParams = new URLSearchParams(location.search);
  let dashboardData = getDashboardData(dashboardParams.get('data') === 'partial');
  const question = document.querySelector('#home-question');
  const prompts = document.querySelector('#home-prompts');
  const web = document.querySelector('#home-web');
  const quickActions = document.querySelectorAll('.home-shortcuts details[name="home-quick-actions"]');
  const dialog = document.querySelector('#home-dialog');
  const dialogLink = document.querySelector('#home-dialog-link');
  const dialogDetails = dialog.querySelector('[data-home-dialog-details]');

  function icon(name) {
    const iconClass = name === 'assistants' ? 'home-assistant-icon' : name.startsWith('tab-') ? 'home-tab-icon' : '';
    return `<svg${iconClass ? ` class="${iconClass}"` : ''} aria-hidden="true"><use href="#home-${name}"/></svg>`;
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

  const assistantHealthPreview = `<div class="home-assistant-health-bar home-health-preview flex gap-1">
    ${[3, 2, 1, 2].map(weight => `<span class="home-assistant-health-segment" style="--assistant-count: ${weight}"></span>`).join('')}
  </div>`;

  const metadataKinds = new Map([
    ['Chat', 'chat'],
    ['Prompt', 'prompt'],
    ['Suggested prompt', 'prompt'],
    ['Assistant', 'assistant'],
    ['Workflow', 'workflow'],
    ['Workflow draft', 'workflow'],
    ['Collection', 'collection'],
    ['Sources', 'sources']
  ]);

  function spacedMetadata(text, colorTypes = false) {
    return text.split(/( · )/).flatMap(part => {
      if (part === ' · ') {
        const separator = document.createElement('span');
        separator.className = 'home-meta-separator';
        separator.textContent = '·';
        return [' ', separator, ' '];
      }
      const kind = colorTypes && metadataKinds.get(part);
      if (!kind) return [part];
      const label = document.createElement('span');
      label.dataset.metaKind = kind;
      label.textContent = part;
      return [label];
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

  function selectTab(tab, tablist = tab.closest('[role="tablist"]')) {
    for (const button of tablist.querySelectorAll('[role="tab"]')) {
      const selected = button === tab;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
    }
  }

  function selectDashboardView(view) {
    selectTab(view, dashboardViews);
    const board = view && document.getElementById(view.getAttribute('aria-controls')).querySelector('.home-board');
    const editing = workspace.hasAttribute('data-editing-layout');
    viewNameLabel.textContent = view?.querySelector('span').textContent ?? 'Choose a view';
    if (view) viewIcon.replaceChildren(view.querySelector('svg').cloneNode(true));
    else viewIcon.innerHTML = icon('layout');
    dashboardViews.hidden = !view;
    viewsEmpty.hidden = Boolean(view);
    editLayout.hidden = !board;
    resetLayout.hidden = !board || !editing;
    layoutHelp.hidden = !board || !editing;
    if (startRow) startRow.hidden = view?.dataset.homeView === 'team';
    renderHeadsUp();
    if (board) applyBoardSizes(board);
  }

  function renderActivityMeta(item) {
    const bullet = '<span aria-hidden="true">·</span>';
    if (item.runStep) {
      const { number, total, label } = item.runStep;
      return `
        <span class="home-run-progress my-1" aria-hidden="true">
          <span class="home-run-fill" style="--run-step: ${number}; --run-step-total: ${total}"></span>
        </span>
        <span class="home-board-meta home-activity-meta flex flex-wrap items-center gap-x-2">
          <span class="home-run-state">In-progress</span>
          ${bullet}
          <span>Step ${number} of ${total}: ${label}…</span>
          <span class="home-run-elapsed ml-auto whitespace-nowrap">${item.meta}</span>
        </span>`;
    }
    const [label, time] = item.meta.split(' · ');
    const kind = item.reviewReady || item.tone === 'pending' ? 'Assistant' : label;
    const when = item.tone === 'pending' ? label : time;
    return `<span class="home-board-meta home-activity-meta flex flex-wrap items-center gap-x-2">
      ${when ? `<span>${when}</span>${bullet}` : ''}
      <span data-home-meta>${kind}</span>
    </span>`;
  }

  function renderShortcut(title, kind, href, favorite = false) {
    const label = document.createElement('span');
    label.className = 'home-board-shortcut-title truncate';
    label.textContent = title;
    label.title = title;
    return `<a class="home-board-shortcut flex items-center gap-2 min-w-0 p-1 rounded-lg font-medium" href="${href}" target="_blank" rel="noopener">
      <span class="home-tile" data-kind="${kind}">${icon(kind)}</span>
      ${favorite ? `<span class="home-shortcut-favorite">${icon('star')}<span class="sr-only">Favorite</span></span>` : ''}
      ${label.outerHTML}
      <span class="sr-only">(opens in a new tab)</span>
    </a>`;
  }

  function renderFrequentLinks(items) {
    return `<ul class="home-board-list grid gap-2 mt-4 p-0 list-none">${items.map(({ title, icon: kind, href, favorite }) =>
      `<li>${renderShortcut(title, kind, href, favorite)}</li>`
    ).join('')}</ul>`;
  }

  function renderAttention(card) {
    const { items } = dashboardData.cards.attention;
    const filter = card.querySelector('[data-attention-filter]').value;
    const content = card.querySelector('[data-home-items]');
    const indexes = Array.from(items.keys()).filter(index => filter === 'all' || items[index].icon === filter);
    if (!indexes.length) {
      const message = filter === 'all' ? 'No items need attention.' : 'No items match this filter.';
      content.innerHTML = `<p class="home-empty" role="status">${message}</p>`;
      return;
    }
    content.innerHTML = `
      <ul class="home-board-list home-issue-list grid gap-2 mt-4 p-0 list-none">${indexes.map(index => {
        const item = items[index];
        return `
        <li class="home-issue-row" data-tone="${item.tone}">
          <span class="home-issue-status">${item.issueStatus}</span>
          <button class="home-issue-copy" type="button" data-summary="attention" data-index="${index}" title="${item.title}">
            <strong class="home-issue-title font-medium">${item.title}</strong>
            <span class="home-issue-description">${item.description}</span>
          </button>
          <div class="home-issue-reference">${renderShortcut(item.reference, item.icon, item.href)}</div>
        </li>`;
      }).join('')}</ul>`;
  }

  function renderRows(items, key, { indexes = items.keys(), activity = false } = {}) {
    return `<ul class="home-board-list grid gap-2 mt-4 p-0 list-none">${Array.from(indexes, index => {
      const item = items[index];
      return `
        <li class="home-board-row flex items-start gap-2 min-w-0 py-3 px-2 border rounded-lg"${item.tone ? ` data-tone="${item.tone}"` : ''}${item.runStep ? ' data-running' : ''}>
          <button class="home-board-item flex flex-1 items-start gap-2 min-w-0 text-left" type="button" data-summary="${key}" data-index="${index}">
            ${item.avatar
              ? `<span class="home-avatar home-team-avatar" aria-hidden="true">${item.avatar}</span>`
              : `<span class="home-tile" data-kind="${item.icon}">${icon(item.icon)}</span>`}
            <span class="home-board-copy grid gap-1 min-w-0">
              <strong>${item.title}</strong>
              ${activity ? renderActivityMeta(item) : `
                <span class="home-board-meta">${item.tone === 'pending' ? icon('clock') : ''}<span data-home-meta>${item.meta}</span></span>
              `}
            </span>
          </button>
          ${activity && item.reviewReady ? '<span class="home-activity-review">Ready to review</span>' : ''}
          <a class="home-board-open" href="${item.href}" target="_blank" rel="noopener" aria-label="Open ${item.destination} in new tab" title="Open ${item.destination} in new tab">${icon(activity ? 'arrow' : 'external')}</a>
        </li>`;
    }).join('')}</ul>`;
  }

  const activityControlSelector = '[data-activity-sort], [data-activity-filter]';

  function formatBoardMetadata(card) {
    for (const meta of card.querySelectorAll('[data-home-meta]')) {
      meta.replaceChildren(...spacedMetadata(meta.textContent, true));
    }
  }

  function renderActivity(card) {
    const sort = card.querySelector('[data-activity-sort]').value;
    const filter = card.querySelector('[data-activity-filter]').value;
    for (const panel of card.querySelectorAll('[data-home-activity]')) {
      const key = panel.dataset.homeActivity;
      const items = dashboardData.activity[key];
      // The Activity fixtures are ordered newest first, with current runs at the front.
      const indexes = Array.from(items.keys()).filter(index => {
        const item = items[index];
        if (filter === 'runs') return Boolean(item.runStep) || item.tone === 'pending';
        return filter === 'all' || item.icon === filter;
      });
      if (sort === 'oldest') indexes.reverse();
      if (sort === 'title') indexes.sort((a, b) => items[a].title.localeCompare(items[b].title));
      panel.innerHTML = indexes.length
        ? renderRows(items, key, { indexes, activity: true })
        : items.length
          ? '<p class="home-empty" role="status">No activity matches this filter.</p>'
          : renderEmptyState(partialEmptyStates[key]);
    }
    formatBoardMetadata(card);
  }

  const dashboardBody = document.querySelector('.home-dashboard-body');
  const startRow = dashboardBody.querySelector('.home-start-row');
  const headsUp = document.querySelector('.home-heads-up');
  const headsUpCard = headsUp.querySelector('.home-heads-up-card');
  const headsUpHeading = headsUp.querySelector('[data-heads-up-heading]');
  const headsUpContent = headsUp.querySelector('.home-heads-up-item');
  const headsUpDismiss = headsUp.querySelector('.home-heads-up-dismiss');
  const headsUpStatus = document.querySelector('[data-heads-up-status]');
  const dismissedHeadsUp = new Set();
  let currentHeadsUp;

  function renderHeadsUp() {
    const { resume, shared } = dashboardData.cards;
    const activeView = dashboardViews.querySelector('[aria-selected="true"]');
    const showContinue = activeView?.dataset.homeView !== 'team' || dashboardPage.dataset.dashboardPosition === 'switcher';
    const entries = [];
    if (showContinue) {
      const resumeItems = [...resume.items].sort((a, b) => Number(b.priority === 'high') - Number(a.priority === 'high'));
      entries.push(...resumeItems.map(item => ({
        item, key: item.id, type: 'continue', heading: 'Continue where you left off', icon: 'clock',
        action: item.icon === 'chat' ? 'Resume chat' : 'Resume work'
      })));
    }
    const sharedItem = shared.items[0];
    if (sharedItem) entries.push({
      item: sharedItem, key: `shared-${sharedItem.title}`, type: 'shared', heading: 'Shared with You',
      icon: 'tab-team-activity', action: 'Open shared item', description: sharedItem.meta
    });
    entries.push({
      item: recommendedPrompt, key: 'ivy-recommendation', type: 'recommendation',
      heading: 'Ivy Recommendations', icon: 'sparkles', action: 'Open prompt'
    });

    const remaining = entries.filter(entry => !dismissedHeadsUp.has(entry.key));
    currentHeadsUp = remaining[0];
    headsUp.hidden = !currentHeadsUp;
    headsUp.dataset.stackSize = Math.min(remaining.length, 3);
    if (!currentHeadsUp) return;

    const { item, type, heading, icon: headingIcon, action, description = item.summary } = currentHeadsUp;
    headsUpCard.dataset.headsUpType = type;
    headsUpHeading.innerHTML = `${icon(headingIcon)}${heading}`;
    headsUpDismiss.setAttribute('aria-label', `Dismiss ${item.title}`);
    headsUpContent.innerHTML = `
      <span class="home-tile" data-kind="${item.icon}">${icon(item.icon)}</span>
      <div class="home-heads-up-copy">
        <h3 id="home-heads-up-title">${item.title}</h3>
        <p>${description}</p>
      </div>
      <a class="home-heads-up-action inline-flex items-center self-end gap-2 py-2 px-3 border rounded-lg text-[13px] font-medium whitespace-nowrap" href="${item.href}" target="_blank" rel="noopener" aria-describedby="home-heads-up-title">
        ${action}${icon('arrow')}
        <span class="sr-only">(opens in a new tab)</span>
      </a>`;
  }

  headsUpDismiss.addEventListener('click', () => {
    const dismissed = currentHeadsUp;
    if (!dismissed) return;
    dismissedHeadsUp.add(dismissed.key);
    renderHeadsUp();
    headsUpStatus.textContent = currentHeadsUp
      ? `Dismissed ${dismissed.item.title}. ${currentHeadsUp.item.title} is next.`
      : `Dismissed ${dismissed.item.title}. No more heads-up items.`;
    if (!currentHeadsUp) {
      if (dashboardBody.contains(headsUp)) {
        const activeView = dashboardViews.querySelector('[aria-selected="true"]');
        focusDashboardView(activeView ?? manageViews);
      } else {
        question.focus({ preventScroll: true });
      }
    }
  });

  let activeDashboardTooltip;

  function hideDashboardTooltip() {
    if (!activeDashboardTooltip) return;
    activeDashboardTooltip.hidden = true;
    activeDashboardTooltip = null;
  }

  for (const trigger of document.querySelectorAll('[data-dashboard-width], [data-edit-layout]')) {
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

  const dashboardWidthButton = document.querySelector('[data-dashboard-width]');
  const dashboardPage = document.documentElement;
  const dashboardToolbar = document.getElementById('home-dashboard-views');
  const dashboardToolbarShell = dashboardToolbar.closest('.home-board-toolbar-shell');
  const homeSurface = dashboardToolbar.closest('.home-surface');
  const homeIntroContent = document.querySelector('.home-intro-content');
  const homeModeBar = document.querySelector('.home-mode-bar');
  const homeModeButtons = homeModeBar?.querySelectorAll('[data-home-mode-option]') ?? [];
  function setHomeMode(mode) {
    if (dashboardPage.dataset.dashboardPosition !== 'switcher' || dashboardPage.dataset.homeMode === mode) return;
    dashboardPage.dataset.homeMode = mode;
    for (const button of homeModeButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.homeModeOption === mode));
    }
    hideDashboardTooltip();
    homeSurface.scrollTo({ top: 0, behavior: 'instant' });
  }

  for (const button of homeModeButtons) {
    button.addEventListener('click', () => setHomeMode(button.dataset.homeModeOption));
  }
  if (dashboardBody.contains(document.getElementById(location.hash.slice(1)))) setHomeMode('overview');

  function updateDashboardInsets() {
    if (dashboardPage.dataset.dashboardPosition === 'switcher') {
      homeSurface.style.setProperty('--home-mode-bar-height', `${homeModeBar.offsetHeight}px`);
      return;
    }
    if (!dashboardToolbarShell || !usesDashboardDropdown()) return;
    const border = parseFloat(getComputedStyle(dashboardBody).borderTopWidth);
    const height = dashboardToolbarShell.getBoundingClientRect().height + border;
    homeSurface.style.setProperty('--home-dashboard-toolbar-height', `${height}px`);
  }

  if (dashboardToolbarShell) {
    const toolbarObserver = new ResizeObserver(updateDashboardInsets);
    toolbarObserver.observe(dashboardToolbarShell, { box: 'border-box' });
    toolbarObserver.observe(dashboardBody, { box: 'border-box' });
    if (homeModeBar) toolbarObserver.observe(homeModeBar, { box: 'border-box' });
  }

  if (dashboardWidthButton) {
    const widthTooltip = document.getElementById(dashboardWidthButton.getAttribute('aria-describedby'));
    const setDashboardWidth = layout => {
      const fullWidth = layout === 'standard-wide';
      dashboardPage.dataset.dashboardLayout = layout;
      dashboardWidthButton.querySelector('use').setAttribute('href', fullWidth ? '#home-collapse' : '#home-expand');
      dashboardWidthButton.setAttribute('aria-label', fullWidth ? 'Collapse dashboard' : 'Expand dashboard');
      widthTooltip.textContent = fullWidth ? 'Match the chat input width.' : 'Use the full available width.';
    };

    setDashboardWidth(dashboardPage.dataset.dashboardLayout);
    dashboardWidthButton.addEventListener('click', () => {
      const layout = dashboardPage.dataset.dashboardLayout === 'standard-wide' ? 'standard-chat' : 'standard-wide';
      setDashboardWidth(layout);
      if (window !== window.top) {
        window.parent.postMessage({ dashboardLayout: layout }, location.origin === 'null' ? '*' : location.origin);
      }
    });
  }

  if (window === window.top) {
    const switcher = document.querySelector('.home-review-switcher, .home-data-switcher');
    const positionPicker = switcher.querySelector('[data-review-position]');
    const dataPicker = switcher.querySelector('[data-review-data]');
    dataPicker.value = dashboardData.partial ? 'partial' : 'full';
    switcher.hidden = false;
    if (positionPicker) {
      positionPicker.value = dashboardPage.dataset.dashboardPosition;
      positionPicker.addEventListener('change', () => {
        dashboardPage.dataset.dashboardPosition = positionPicker.value;
        closeDashboardViewMenu();
        updateDashboardNavigation();
        homeSurface.scrollTo({ top: 0, behavior: 'instant' });
        updateDashboardInsets();
      });
    }
    dataPicker.addEventListener('change', () => {
      dashboardData = getDashboardData(dataPicker.value === 'partial');
      renderDashboard();
      refreshCustomCards();
      const board = workspace.querySelector('.home-dashboard-panel:not([hidden]) > .home-board');
      if (board) applyBoardSizes(board);
    });
  }

  const workspace = document.querySelector('.home-content');
  const dashboardNav = dashboardToolbar.querySelector('.home-dashboard-nav');
  const dashboardViews = workspace.querySelector('.home-view-options');
  const viewToggle = dashboardNav.querySelector('.home-view-toggle');
  const viewMenu = dashboardNav.querySelector('.home-view-menu');
  const viewNameLabel = viewToggle.querySelector('[data-view-name]');
  const viewIcon = viewToggle.querySelector('[data-view-icon]');
  const manageViews = workspace.querySelector('.home-manage-views');
  const viewsEmpty = workspace.querySelector('[data-views-empty]');
  const editLayout = document.querySelector('[data-edit-layout]');
  const editTooltip = document.getElementById('home-tip-edit-layout');
  const resetLayout = document.querySelector('[data-reset-layout]');
  const layoutHelp = document.querySelector('#home-layout-help');
  const layoutStatus = document.querySelector('[data-layout-status]');
  const nowView = document.getElementById('home-tab-happening');
  const nowBoard = document.querySelector('#home-panel-happening > .home-board');
  const teamSummary = document.querySelector('[data-widget="team-summary"]');
  const teamMetrics = teamSummary.querySelector('.home-metrics');
  const builtInViews = [...dashboardViews.querySelectorAll('[data-home-view]')];
  const builtInBoards = builtInViews.map(view => document.getElementById(view.getAttribute('aria-controls')).querySelector('.home-board'));
  const cardLibrary = new Map();
  const sourcesCard = document.getElementById('your-sources');
  const sourceList = sourcesCard.querySelector('.home-source-list');
  const allSourceTiles = [...sourceList.querySelectorAll('[data-source]')];
  const defaultLayouts = new Map();
  const widgetSizes = new WeakMap();
  let drag;
  let resize;

  for (const card of document.querySelectorAll('[data-home-card]:empty')) {
    const key = card.dataset.homeCard;
    const { title, icon: cardIcon } = dashboardData.cards[key];
    const headingId = `home-card-${key}`;
    card.setAttribute('aria-labelledby', headingId);
    card.innerHTML = `<h2 class="home-card-heading flex items-center font-medium -mt-1 mb-4 gap-2 text-xs leading-5" id="${headingId}">${icon(cardIcon)}${title}</h2><div data-home-items></div>`;
  }


  function availableSources(tiles) {
    return dashboardData.partial ? tiles.filter(source => source.dataset.source === 'Microsoft 365') : tiles;
  }

  function renderTeamMetrics(teamActivity, teamDays) {
    const metrics = teamActivity.map(({ key, label }, index) => {
      const trend = teamDays.map(({ lanes }) => lanes[index].items.length);
      const value = trend.reduce((total, count) => total + count, 0);
      return { label, value, key, trend };
    });
    const weeklyItems = teamDays.flatMap(({ lanes }) => lanes.flatMap(({ items }) => items));
    const activeTeammates = new Set(weeklyItems.map(item => item.teammate));
    metrics.push({ label: 'Active teammates', value: activeTeammates.size });

    const order = teamMetrics.children.length
      ? Array.from(teamMetrics.children, tile => Number(tile.dataset.metric))
      : [...metrics.keys()];
    teamMetrics.innerHTML = order.map(index => {
      const { label, value, trend, key } = metrics[index];
      const trendMax = trend ? Math.max(...trend) : 0;
      const visual = trend
        ? `<span class="home-metric-trend"${trendMax ? '' : ' data-preview'} aria-hidden="true">${trend.map(count =>
            trendMax ? `<span style="--metric-bar-height: ${count / trendMax * 100}%"></span>` : '<span></span>').join('')}</span>`
        : '<span class="home-metric-icon" aria-hidden="true"><svg class="home-tab-icon"><use href="#home-tab-team-activity"/></svg></span>';
      return `<div class="home-metric" data-metric="${index}"${key ? ` data-team-kind="${key}"` : ''}>
        <dt class="font-medium">${label}</dt>
        <dd>
          <span><strong class="home-metric-value">${value}</strong><span class="home-metric-context">Last 7 days</span></span>
          ${visual}
          <button type="button" class="home-widget-handle home-metric-handle" aria-label="Move ${label}" aria-describedby="${layoutHelp.id}">${icon('grip')}</button>
        </dd>
      </div>`;
    }).join('');
  }

  function renderDashboard() {
    const { partial, cards, coverage, teamActivity, teamDays, assistantHealth, sharedAssistants } = dashboardData;
    renderHeadsUp();
    renderTeamMetrics(teamActivity, teamDays);
    const sourceTiles = availableSources(allSourceTiles);
    for (const source of allSourceTiles) source.parentElement.hidden = !sourceTiles.includes(source);
    const syncedSources = sourceTiles.filter(source => source.dataset.status === 'Synced').length;
    const unsyncedSources = sourceTiles.filter(source => source.dataset.status !== 'Synced');
    const sourcesNeedingAttention = unsyncedSources.length;
    const sourceSummary = [`${syncedSources} synced`];
    if (sourcesNeedingAttention) sourceSummary.push(`${sourcesNeedingAttention} ${sourcesNeedingAttention === 1 ? 'needs' : 'need'} attention`);
    sourcesCard.querySelector('[data-source-summary]').replaceChildren(...spacedMetadata(sourceSummary.join(' · ')));
    sourcesCard.querySelector('[data-source-guidance]').hidden = !partial;
    sourceList.querySelector('[data-add-source]').parentElement.hidden = partial;
    const issues = partial ? partialItems.attention : fullCards.attention.items;
    const attentionItems = [
      ...issues.filter(item => item.tone === 'critical'),
      ...unsyncedSources.map(source => ({
        title: 'Source is not synced', description: 'Ivy can’t refresh this source’s data.', issueStatus: 'Sync issue', reference: source.dataset.source,
        summary: `Ivy can’t refresh data from ${source.dataset.source} until the sync issue is resolved.`,
        icon: 'sources', tone: 'attention', href: '#your-sources', destination: 'Your Sources'
      })),
      ...issues.filter(item => item.tone !== 'critical')
    ];
    cards.attention = { ...cards.attention, items: attentionItems };
    for (const card of cardLibrary.values()) {
      const key = card.dataset.homeCard;
      if (!key) continue;
      const { items } = cards[key];
      const content = card.querySelector('[data-home-items]');
      if (key === 'attention') renderAttention(card);
      else if (key === 'frequent') content.innerHTML = renderFrequentLinks(items);
      else content.innerHTML = items.length
        ? renderRows(items, key)
        : renderEmptyState(partialEmptyStates[key]);
      formatBoardMetadata(card);
    }
    renderActivity(cardLibrary.get('activity'));
    document.querySelector('[data-coverage]').innerHTML = coverage.map(({ title, id, passed, findings, state, coverageLabel }) => {
      const result = coverageLabel ?? `${passed}/${passed + findings} passed`;
      const detail = coverageLabel ?? `${passed} passed, ${findings} with findings`;
      return `<a class="home-coverage-row" href="${assistant}?id=${id}" target="_blank" rel="noopener"
         aria-label="${title}: ${detail}. Opens in a new tab">
        <strong>${title}</strong>
        <span class="home-coverage-result" data-result="${state}">${result}</span>
      </a>`;
    }).join('');

    document.querySelector('[data-team-lanes]').innerHTML = `<span></span>${teamActivity.map(({ key, label, items }) =>
      `<span class="home-team-lane flex items-center gap-1" data-team-kind="${key}"${!items.length ? ' data-sparse' : ''}>${label}</span>`).join('')}`;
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
  }

  for (const board of builtInBoards) {
    const widgets = [...board.children];
    defaultLayouts.set(board, widgets);
    for (const widget of widgets) {
      widget.dataset.widget ??= widget.dataset.homeCard;
      if (widget !== teamSummary) cardLibrary.set(widget.dataset.widget, widget);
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
  renderDashboard();

  function boardGrid(board) {
    const style = getComputedStyle(board);
    const columns = Number(style.getPropertyValue('--board-column-count'));
    const resizeStep = Number(style.getPropertyValue('--board-resize-step'));
    const packed = Boolean(Number(style.getPropertyValue('--board-columns')));
    const columnGap = parseFloat(style.columnGap);
    const heightStep = parseFloat(style.getPropertyValue('--board-height-step'));
    return {
      columns,
      resizeStep,
      minSpan: packed ? 3 : resizeStep,
      packed,
      columnGap,
      columnStep: (board.clientWidth + columnGap) / columns,
      heightStep,
      rowHeight: packed ? parseFloat(style.gridAutoRows) : heightStep
    };
  }

  function widgetResizeGrid(widget, grid) {
    if (widget === teamSummary && grid.resizeStep < grid.columns) return { ...grid, resizeStep: 1, minSpan: 3 };
    return grid;
  }

  function applyWidgetSize(widget, grid) {
    const size = widgetSizes.get(widget);
    if (size?.width) {
      const { resizeStep, minSpan } = widgetResizeGrid(widget, grid);
      const span = Math.max(minSpan, Math.round(size.width * grid.columns / resizeStep) * resizeStep);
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

  function fitSources(card, height) {
    const list = card.querySelector('.home-source-list');
    const sourceTiles = availableSources([...list.querySelectorAll('[data-source]')]);
    const moreSources = list.querySelector('[data-more-sources]');
    let visibleCount = sourceTiles.length;
    if (height) {
      const listStyle = getComputedStyle(list);
      const columns = listStyle.gridTemplateColumns.split(' ');
      const tileSize = Math.min(parseFloat(columns[0]), parseFloat(listStyle.getPropertyValue('--source-tile-size')));
      const rowGap = parseFloat(listStyle.rowGap);
      const cardStyle = getComputedStyle(card);
      const insetTop = list.getBoundingClientRect().top - card.getBoundingClientRect().top;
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
      moreSources.querySelector('[data-more-source-count]').textContent = `+${hiddenCount}`;
      moreSources.setAttribute('aria-label', `${hiddenCount} more sources`);
    }
  }

  function arrangeBoard(board) {
    if (!board.matches('.home-board') || !board.clientWidth) return;
    const grid = boardGrid(board);
    const { columns, heightStep, rowHeight } = grid;
    const teamUpdatesCard = board.querySelector('[data-widget="team"]');
    if (teamUpdatesCard) {
      teamUpdatesCard.toggleAttribute('data-stack-updates', widgetSpan(teamUpdatesCard, grid) * 2 <= columns);
    }
    const order = drag?.board === board ? drag.order : [...board.children];
    const useReferenceLayout = grid.packed && board === nowBoard &&
      order.every((widget, index) => widget === defaultLayouts.get(board)[index] && widgetSpan(widget, grid) === Number(widget.dataset.boardWidth));
    const useReferenceHeights = grid.packed && board === nowBoard && !dashboardData.partial && board.clientWidth >= 1024;
    const editing = workspace.hasAttribute('data-editing-layout');
    const widgets = order.map(widget => {
      const content = widget.querySelector('.home-widget-content');
      if (widget === teamSummary) {
        const width = widgetSpan(widget, grid) / columns;
        const count = teamMetrics.children.length;
        const visible = width >= .75 ? count : Math.ceil(width * count);
        teamMetrics.style.setProperty('--visible-metrics', visible);
        for (const [index, tile] of [...teamMetrics.children].entries()) tile.hidden = index >= visible;
      }
      const preferredHeight = widgetSizes.get(widget)?.height;
      const compactHeight = preferredHeight !== undefined && preferredHeight <= 192;
      widget.toggleAttribute('data-compact-height', compactHeight);
      if (widget.dataset.widget === 'sources') fitSources(widget, preferredHeight);
      const defaultHeight = useReferenceHeights && widgetSpan(widget, grid) === Number(widget.dataset.boardWidth)
        ? Number(widget.dataset.boardHeight) || 0 : 0;
      const attentionHeight = grid.packed && widget.id === 'home-attention' && !dashboardData.partial
        ? Number(widget.dataset.boardHeight) : 0;
      const targetHeight = preferredHeight ?? Math.max(defaultHeight, attentionHeight);
      const list = (preferredHeight || attentionHeight) &&
        content.querySelector('[data-home-items] .home-board-list, [data-home-activity]:not([hidden]) .home-board-list');
      widget.toggleAttribute('data-limited-list', Boolean(list));
      const frame = getComputedStyle(widget);
      const bottomBorder = parseFloat(frame.borderBottomWidth);
      const insets = parseFloat(frame.paddingTop) + parseFloat(frame.borderTopWidth) + parseFloat(frame.paddingBottom) + bottomBorder;
      let listInset = null;
      if (list) {
        const listTop = list.getBoundingClientRect().top - widget.getBoundingClientRect().top;
        listInset = listTop + bottomBorder;
        widget.style.setProperty('--widget-list-limit', `${Math.max(80, targetHeight - listInset)}px`);
      } else {
        widget.style.removeProperty('--widget-list-limit');
      }
      const minimumHeight = Math.max(content.getBoundingClientRect().height + insets, targetHeight);
      const snappedHeight = Math.ceil(minimumHeight / heightStep) * heightStep;
      const naturalSummary = widget === teamSummary && !editing && preferredHeight === undefined;
      return { widget, height: snappedHeight / rowHeight, minHeight: naturalSummary ? minimumHeight : snappedHeight, listInset };
    });
    for (const { widget, minHeight } of widgets) {
      widget.style.setProperty('--widget-min-height', `${minHeight}px`);
    }

    if (!grid.packed) {
      const rows = order.map(widget => widget.offsetTop);
      const lastRow = Math.max(...rows);
      order.forEach((widget, index) => widget.toggleAttribute('data-fill-board-row', rows[index] < lastRow));
      fitBoardLists(widgets);
      return;
    }

    const gutter = Math.ceil(grid.columnGap / rowHeight);
    const heights = Array(columns).fill(0);
    let previousRow = 0;

    // Pack each card into the earliest available group of columns in reading order.
    for (const item of widgets) {
      const { widget, height } = item;
      const width = widgetSpan(widget, grid);
      const firstColumn = useReferenceLayout ? Number(widget.dataset.boardColumn) - 1 : 0;
      const lastColumn = useReferenceLayout ? firstColumn : columns - width;
      let start = 0;
      let row = Infinity;
      for (let column = firstColumn; column <= lastColumn; column++) {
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
    fitBoardLists(widgets);
  }

  function fitBoardLists(widgets) {
    // A card can stretch after packing. Let its list reach the final bottom edge.
    const limits = widgets.filter(({ listInset }) => listInset !== null)
      .map(({ widget, listInset }) => ({ widget, height: widget.getBoundingClientRect().height - listInset }));
    for (const { widget, height } of limits) {
      widget.style.setProperty('--widget-list-limit', `${height}px`);
    }
  }

  const boardWidths = new WeakMap();
  function applyBoardSizes(board) {
    if (!board.clientWidth) return;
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
    const boards = new Set(entries.map(({ target }) => target.closest('.home-board')).filter(Boolean));
    for (const board of boards) arrangeBoard(board);
  });
  for (const content of workspace.querySelectorAll('.home-widget-content')) cardSizeObserver.observe(content);

  const customViews = new Map();
  let nextViewId = 1;
  const viewManager = document.getElementById('home-view-manager');
  const newView = viewManager.querySelector('[data-new-view]');
  const viewList = viewManager.querySelector('[data-view-list]');
  const viewOrderStatus = viewManager.querySelector('[data-view-order-status]');
  const viewDrawer = document.getElementById('home-view-drawer');
  const viewForm = viewDrawer.querySelector('form');
  const viewName = document.getElementById('home-view-name');
  const cardOptions = viewForm.querySelector('[data-view-card-options]');
  const selectionStatus = viewForm.querySelector('[data-view-selection]');
  const saveView = viewForm.querySelector('[data-save-view]');
  let editingView;
  let editorTrigger;
  let viewDrag;

  function renderViewList() {
    const buttons = [...dashboardViews.querySelectorAll('[data-home-view]')];
    viewList.replaceChildren(...buttons.map(button => {
      const name = button.querySelector('span').textContent;
      const row = document.createElement('li');
      row.className = 'flex items-center justify-between gap-x-3 gap-y-2 min-h-12 py-2';
      row.dataset.viewButton = button.id;
      row.innerHTML = '<span class="flex items-center gap-2 font-medium"></span><div class="home-view-controls flex items-center gap-x-4 gap-y-2"><label class="items-center cursor-pointer"><input type="checkbox">Show</label></div>';
      const grip = document.createElement('button');
      grip.type = 'button';
      grip.className = 'home-view-grip grid flex-none place-items-center size-8 rounded-lg cursor-grab select-none';
      grip.setAttribute('aria-label', `Move ${name}`);
      grip.setAttribute('aria-describedby', 'home-view-reorder-help');
      grip.innerHTML = icon('grip');
      row.firstElementChild.append(grip, button.querySelector('svg').cloneNode(true), name);
      const visibility = row.querySelector('input');
      visibility.checked = !button.hidden;
      visibility.dataset.viewVisibility = button.id;
      visibility.setAttribute('aria-label', `Show ${name}`);
      if (button.hasAttribute('data-custom-view')) {
        const edit = document.createElement('button');
        edit.type = 'button';
        edit.className = 'home-layout-button';
        edit.dataset.editView = button.id;
        edit.textContent = 'Edit cards';
        edit.setAttribute('aria-label', `Edit ${name}`);
        edit.setAttribute('aria-haspopup', 'dialog');
        row.querySelector('.home-view-controls').prepend(edit);
      }
      return row;
    }));
  }

  for (const [index, board] of builtInBoards.entries()) {
    const group = document.createElement('fieldset');
    group.className = 'home-view-card-group grid gap-1 min-w-0 mt-3 p-0 border-0';
    const legend = document.createElement('legend');
    legend.textContent = builtInViews[index].querySelector('span').textContent;
    group.append(legend);
    for (const widget of defaultLayouts.get(board)) {
      if (!cardLibrary.has(widget.dataset.widget)) continue;
      const option = document.createElement('label');
      option.className = 'home-view-option items-center px-3 py-2 border rounded-lg cursor-pointer';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.name = 'card';
      checkbox.className = 'ml-auto';
      checkbox.value = widget.dataset.widget;
      const title = widget.querySelector('h2').textContent.trim();
      option.append(widget.querySelector('h2 svg, .home-source-heading svg').cloneNode(true), title, checkbox);
      group.append(option);
    }
    cardOptions.append(group);
  }
  renderViewList();

  function commitViewOrder(row) {
    const button = document.getElementById(row.dataset.viewButton);
    const nextRow = row.nextElementSibling;
    const nextButton = nextRow && document.getElementById(nextRow.dataset.viewButton);
    dashboardViews.insertBefore(button, nextButton);
    const position = [...viewList.children].indexOf(row) + 1;
    viewOrderStatus.textContent = `${button.querySelector('span').textContent} moved to position ${position} of ${viewList.children.length}.`;
  }

  function updateViewDrag() {
    const { row, y, offset, frame } = viewDrag;
    cancelAnimationFrame(frame);
    const listBounds = viewList.getBoundingClientRect();
    const scrollBefore = viewList.scrollTop;
    if (y < listBounds.top + 24) viewList.scrollTop -= 8;
    else if (y > listBounds.bottom - 24) viewList.scrollTop += 8;

    const top = y - offset;
    const center = top + row.offsetHeight / 2;
    const before = [...viewList.children].find(sibling => {
      if (sibling === row) return false;
      const bounds = sibling.getBoundingClientRect();
      return center < bounds.top + bounds.height / 2;
    }) ?? null;
    if (row.nextElementSibling !== before) viewList.insertBefore(row, before);
    row.style.removeProperty('translate');
    const visibleTop = Math.max(listBounds.top, Math.min(top, listBounds.bottom - row.offsetHeight));
    row.style.translate = `0 ${visibleTop - row.getBoundingClientRect().top}px`;
    if (viewList.scrollTop !== scrollBefore) viewDrag.frame = requestAnimationFrame(updateViewDrag);
  }

  function finishViewDrag(commit) {
    const { row, before, pointerId, frame } = viewDrag;
    viewDrag = null;
    cancelAnimationFrame(frame);
    row.removeAttribute('data-view-dragging');
    row.style.removeProperty('translate');
    if (viewList.hasPointerCapture(pointerId)) viewList.releasePointerCapture(pointerId);
    if (row.nextElementSibling === before) return;
    if (commit) commitViewOrder(row);
    else viewList.insertBefore(row, before);
  }

  viewList.addEventListener('pointerdown', event => {
    const grip = event.target.closest('.home-view-grip');
    if (!grip || viewDrag || !event.isPrimary || event.button !== 0) return;
    const row = grip.closest('[data-view-button]');
    viewDrag = {
      row, before: row.nextElementSibling, pointerId: event.pointerId, startY: event.clientY,
      offset: event.clientY - row.getBoundingClientRect().top, frame: 0
    };
    viewList.setPointerCapture(event.pointerId);
  });
  viewList.addEventListener('pointermove', event => {
    if (viewDrag?.pointerId !== event.pointerId) return;
    const { row, startY } = viewDrag;
    if (!row.hasAttribute('data-view-dragging') && Math.abs(event.clientY - startY) < 4) return;
    row.setAttribute('data-view-dragging', '');
    viewDrag.y = event.clientY;
    updateViewDrag();
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    viewList.addEventListener(type, event => {
      if (viewDrag?.pointerId !== event.pointerId) return;
      const dropped = type === 'pointerup' && containsPoint(viewManager.getBoundingClientRect(), event.clientX, event.clientY);
      finishViewDrag(dropped);
    });
  }
  viewManager.addEventListener('close', () => {
    if (viewDrag) finishViewDrag(false);
  });
  viewList.addEventListener('keydown', event => {
    const grip = event.target.closest('.home-view-grip');
    if (!grip || viewDrag || !['ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    const row = grip.closest('[data-view-button]');
    const up = event.key === 'ArrowUp';
    const sibling = up ? row.previousElementSibling : row.nextElementSibling;
    if (!sibling) return;
    viewList.insertBefore(row, up ? sibling : sibling.nextElementSibling);
    commitViewOrder(row);
    grip.focus();
  });

  function updateViewSelection() {
    const count = cardOptions.querySelectorAll(':checked').length;
    const status = `${count} ${count === 1 ? 'card' : 'cards'} selected`;
    if (selectionStatus.textContent !== status) selectionStatus.textContent = status;
    saveView.disabled = !count || !viewName.value.trim();
  }

  function openViewEditor(view, trigger) {
    editingView = view;
    editorTrigger = trigger;
    const selected = new Set(view ? [...view.board.children].map(widget => widget.dataset.widget) : []);
    viewName.value = view?.button.querySelector('span').textContent ?? '';
    for (const checkbox of cardOptions.querySelectorAll('input')) checkbox.checked = selected.has(checkbox.value);
    viewDrawer.querySelector('h2').textContent = view ? 'Edit view' : 'New view';
    saveView.textContent = view ? 'Save view' : 'Create view';
    viewForm.querySelector('.home-view-fields').scrollTop = 0;
    updateViewSelection();
    viewManager.close();
    viewDrawer.returnValue = '';
    viewDrawer.showModal();
  }

  function createView() {
    const id = `home-custom-${nextViewId++}`;
    const button = document.createElement('button');
    button.type = 'button';
    button.id = `${id}-button`;
    button.dataset.homeView = id;
    button.dataset.customView = '';
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', id);
    button.innerHTML = `${icon('layout')}<span></span>`;
    dashboardViews.append(button);

    const panel = document.createElement('div');
    panel.id = id;
    panel.className = 'home-dashboard-panel';
    panel.dataset.customPanel = '';
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', button.id);
    panel.tabIndex = 0;
    panel.hidden = true;
    const board = document.createElement('div');
    board.className = 'home-board home-board-packed';
    panel.append(board);
    dashboardBody.append(panel);
    boardObserver.observe(board);

    const view = { id, button, board };
    customViews.set(button.id, view);
    return view;
  }

  function copyDashboardCard(key, viewId) {
    const widget = cardLibrary.get(key).cloneNode(true);
    const nodes = [widget, ...widget.querySelectorAll('*')];
    const ids = new Map(nodes.filter(node => node.id).map(node => [node.id, `${viewId}-${node.id}`]));
    for (const node of nodes) {
      if (node.id) node.id = ids.get(node.id);
      for (const attribute of ['aria-controls', 'aria-labelledby', 'aria-describedby']) {
        if (!node.hasAttribute(attribute)) continue;
        const references = node.getAttribute(attribute).split(' ').map(id => ids.get(id) ?? id);
        node.setAttribute(attribute, references.join(' '));
      }
    }
    widget.removeAttribute('style');
    widget.removeAttribute('data-fill-board-row');
    widget.removeAttribute('data-compact-height');
    widget.removeAttribute('data-limited-list');
    widget.dataset.boardWidth ??= `${4 * Number(widget.dataset.span ?? 1)}`;
    widget.style.setProperty('--widget-width', widget.dataset.boardWidth);
    return widget;
  }

  function setViewCards(view, keys) {
    const widgets = new Map();
    for (const widget of view.board.children) {
      const key = widget.dataset.widget;
      if (keys.includes(key)) widgets.set(key, widget);
    }
    for (const widget of [...view.board.children]) {
      if (widgets.has(widget.dataset.widget)) continue;
      cardSizeObserver.unobserve(widget.querySelector('.home-widget-content'));
      widget.remove();
    }
    for (const key of keys) {
      if (widgets.has(key)) continue;
      const widget = copyDashboardCard(key, view.id);
      widgets.set(key, widget);
      view.board.append(widget);
      cardSizeObserver.observe(widget.querySelector('.home-widget-content'));
      const firstTab = widget.querySelector('[role="tab"]');
      if (firstTab) selectTab(firstTab);
      if (key === 'activity') {
        for (const control of widget.querySelectorAll(activityControlSelector)) control.selectedIndex = 0;
        renderActivity(widget);
      } else if (key === 'attention') {
        widget.querySelector('[data-attention-filter]').value = 'all';
        renderAttention(widget);
      }
    }
    defaultLayouts.set(view.board, keys.map(key => widgets.get(key)));
  }

  function refreshCustomCards() {
    for (const view of customViews.values()) {
      for (const widget of view.board.children) {
        const content = widget.querySelector('.home-widget-content');
        const selectedTab = content.querySelector('[role="tab"][aria-selected="true"]')?.id;
        const replacement = copyDashboardCard(widget.dataset.widget, view.id).querySelector('.home-widget-content');
        cardSizeObserver.unobserve(content);
        content.replaceWith(replacement);
        cardSizeObserver.observe(replacement);
        if (selectedTab) selectTab(document.getElementById(selectedTab));
        if (widget.dataset.widget === 'activity') {
          const previousOptions = content.querySelectorAll(activityControlSelector);
          replacement.querySelectorAll(activityControlSelector).forEach((control, index) => {
            control.value = previousOptions[index].value;
          });
          renderActivity(widget);
        } else if (widget.dataset.widget === 'attention') {
          replacement.querySelector('[data-attention-filter]').value = content.querySelector('[data-attention-filter]').value;
          renderAttention(widget);
        }
      }
    }
  }

  function usesDashboardDropdown() {
    return dashboardPage.dataset.dashboardPosition === 'inline-dropdown';
  }

  function updateDashboardNavigation() {
    dashboardViews.setAttribute('aria-orientation', usesDashboardDropdown() ? 'vertical' : 'horizontal');
    if (homeIntroContent) {
      if (dashboardPage.dataset.dashboardPosition === 'switcher') {
        homeIntroContent.append(headsUp);
      } else {
        dashboardToolbarShell.after(headsUp);
      }
    }
    renderHeadsUp();
  }

  function focusDashboardView(view) {
    const target = usesDashboardDropdown() ? viewToggle : view;
    target?.focus({ preventScroll: true });
  }

  function closeDashboardViewMenu(restoreFocus = false) {
    if (viewToggle.getAttribute('aria-expanded') !== 'true') return;
    viewToggle.setAttribute('aria-expanded', 'false');
    hideDashboardTooltip();
    if (restoreFocus) viewToggle.focus({ preventScroll: true });
  }

  updateDashboardNavigation();
  viewToggle.addEventListener('click', () => {
    if (viewToggle.getAttribute('aria-expanded') === 'true') {
      closeDashboardViewMenu();
      return;
    }
    const toolbarBounds = dashboardToolbar.getBoundingClientRect();
    const surfaceBounds = homeSurface.getBoundingClientRect();
    const spaceAbove = toolbarBounds.top - surfaceBounds.top;
    const spaceBelow = surfaceBounds.bottom - toolbarBounds.bottom;
    viewMenu.toggleAttribute('data-opens-up', spaceAbove > spaceBelow);
    viewMenu.style.setProperty('--home-view-menu-space', `${Math.max(0, Math.max(spaceAbove, spaceBelow) - 8)}px`);
    viewToggle.setAttribute('aria-expanded', 'true');
    const activeView = dashboardViews.querySelector('[aria-selected="true"]:not([hidden])') ?? manageViews;
    activeView.focus({ preventScroll: true });
  });
  dashboardNav.addEventListener('focusout', event => {
    if (!dashboardNav.contains(event.relatedTarget)) closeDashboardViewMenu();
  });
  dashboardNav.addEventListener('keydown', event => {
    if (event.key === 'Escape' && viewToggle.getAttribute('aria-expanded') === 'true') {
      closeDashboardViewMenu(true);
      event.preventDefault();
    }
  });
  dashboardViews.addEventListener('click', event => {
    const view = event.target.closest('[data-home-view]');
    if (!view) return;
    selectDashboardView(view);
    closeDashboardViewMenu(true);
  });
  manageViews.addEventListener('click', () => {
    closeDashboardViewMenu(true);
    viewManager.showModal();
  });
  newView.addEventListener('click', () => openViewEditor(null, newView));
  viewList.addEventListener('click', event => {
    const edit = event.target.closest('[data-edit-view]');
    if (edit) openViewEditor(customViews.get(edit.dataset.editView), edit);
  });
  viewList.addEventListener('change', ({ target }) => {
    const button = document.getElementById(target.dataset.viewVisibility);
    button.hidden = !target.checked;
    if (!dashboardViews.querySelector('[aria-selected="true"]:not([hidden])')) {
      selectDashboardView(dashboardViews.querySelector('[data-home-view]:not([hidden])'));
    }
  });
  viewForm.addEventListener('input', updateViewSelection);
  viewForm.addEventListener('submit', event => {
    event.preventDefault();
    const form = new FormData(viewForm);
    const name = form.get('view-name').trim();
    const keys = form.getAll('card');
    if (!name || !keys.length) return;
    const view = editingView ?? createView();
    view.button.querySelector('span').textContent = name;
    view.button.title = name;
    setViewCards(view, keys);
    viewDrawer.close('saved');
    renderViewList();
    if (view.button.hidden) {
      viewManager.showModal();
      viewList.querySelector(`[data-edit-view="${view.button.id}"]`).focus();
    } else {
      selectDashboardView(view.button);
      focusDashboardView(view.button);
    }
  });
  for (const modal of [viewManager, viewDrawer]) {
    modal.addEventListener('click', event => {
      const backdrop = event.target === modal && !containsPoint(modal.getBoundingClientRect(), event.clientX, event.clientY);
      if (backdrop || event.target.closest('[data-close-view-drawer]')) modal.close();
    });
  }
  viewDrawer.addEventListener('close', () => {
    if (viewDrawer.returnValue === 'saved') return;
    viewManager.showModal();
    editorTrigger.focus();
  });

  function commitWidgetPosition(widget, before) {
    if (widget.nextElementSibling === before) return;
    const board = widget.parentElement;
    board.insertBefore(widget, before);
    arrangeBoard(board);
    const position = [...board.children].indexOf(widget) + 1;
    layoutStatus.textContent = `${widget.querySelector('h2, dt').textContent.trim()} moved to position ${position} of ${board.children.length}.`;
  }

  function moveWidget(widget, target) {
    if (!target || target === widget || target.parentElement !== widget.parentElement) return;
    const afterTarget = Boolean(widget.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING);
    commitWidgetPosition(widget, afterTarget ? target.nextElementSibling : target);
  }

  const cardSlides = new WeakMap();

  function slideOtherCards(board, draggedCard, updateLayout) {
    const positions = [...board.children]
      .filter(card => card !== draggedCard && !card.hidden)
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
    const widget = handle.closest('.home-metric, .home-card');
    const board = widget.parentElement;
    const pointer = { handle, widget, board, id: event.pointerId, x: event.clientX, y: event.clientY };
    if (handle.matches('.home-widget-resize')) {
      const grid = widgetResizeGrid(widget, boardGrid(board));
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
    const nextSpan = Math.min(grid.columns, Math.max(grid.minSpan, span + columns * grid.resizeStep));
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
      const columns = Math.round((event.clientX - x) / (grid.columnStep * grid.resizeStep));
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
      if (target === widget || target.hidden) continue;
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

  function showDashboardCard(key) {
    if (!nowView.hidden) {
      setHomeMode('overview');
      selectDashboardView(nowView);
      return cardLibrary.get(key);
    }
    for (const view of customViews.values()) {
      if (view.button.hidden) continue;
      const card = view.board.querySelector(`[data-widget="${key}"]`);
      if (card) {
        setHomeMode('overview');
        selectDashboardView(view.button);
        return card;
      }
    }
    if (key === 'sources') {
      const statuses = availableSources(allSourceTiles).map(source => `${source.dataset.source}: ${source.dataset.status}`);
      showDetails('Your Sources', statuses.join(' · '));
    } else {
      const { title, items } = dashboardData.cards[key];
      showListDetails(title, items.length ? 'Open an item to see more.' : partialEmptyStates[key].description, [['Items', items]]);
    }
    return null;
  }

  function showChatComposer() {
    if (startRow?.hidden) {
      const view = dashboardViews.querySelector('[data-home-view]:not([data-home-view="team"]):not([hidden])');
      selectDashboardView(view ?? nowView);
    }
    setHomeMode('chat');
  }

  document.addEventListener('change', event => {
    if (event.target.matches(activityControlSelector)) renderActivity(event.target.closest('.home-activity'));
    if (event.target.matches('[data-attention-filter]')) renderAttention(event.target.closest('[data-home-card="attention"]'));
  });

  document.addEventListener('click', event => {
    if (!dashboardNav.contains(event.target)) closeDashboardViewMenu();
    for (const menu of quickActions) {
      if (!menu.contains(event.target) || event.target.closest('.home-menu a')) menu.open = false;
    }
    if (event.target.closest('a[href="#ask-ivy"]')) showChatComposer();
    const jump = event.target.closest('a[href="#your-sources"]:not([target])');
    if (jump) {
      const card = showDashboardCard('sources');
      if (card !== sourcesCard) {
        event.preventDefault();
        card?.scrollIntoView({ block: 'start' });
      }
    }
    const trigger = event.target.closest('button');
    if (!trigger) return;
    if (trigger === editLayout) {
      const editing = workspace.toggleAttribute('data-editing-layout');
      const label = editing ? 'Save edits' : 'Edit layout';
      trigger.setAttribute('aria-pressed', String(editing));
      trigger.setAttribute('aria-label', label);
      trigger.querySelector('use').setAttribute('href', editing ? '#home-check' : '#home-layout');
      trigger.querySelector('span').textContent = label;
      editTooltip.textContent = editing ? 'Finish editing the layout.' : 'Move or resize dashboard cards.';
      resetLayout.hidden = !editing;
      layoutHelp.hidden = !editing;
    }
    if (trigger === resetLayout) {
      const board = workspace.querySelector('.home-dashboard-panel:not([hidden]) > .home-board');
      board.append(...defaultLayouts.get(board));
      for (const widget of board.children) widgetSizes.delete(widget);
      if (teamSummary.parentElement === board) {
        teamMetrics.append(...[...teamMetrics.children].sort((a, b) => Number(a.dataset.metric) - Number(b.dataset.metric)));
      }
      applyBoardSizes(board);
      layoutStatus.textContent = 'Layout reset for this tab.';
    }
    if (trigger.matches('.home-activity-tabs [role="tab"]')) selectTab(trigger);
    if (trigger.matches('[data-show-attention]')) {
      const card = showDashboardCard('attention');
      if (card) focusDashboardView(dashboardViews.querySelector('[aria-selected="true"]'));
    }
    if (trigger.matches('[data-open-prompts]')) {
      if (startRow?.hidden) showChatComposer();
      prompts.open = true;
      prompts.querySelector('summary').focus();
    }
    if (trigger.matches('[data-prompt]')) {
      question.value = trigger.dataset.prompt;
      prompts.open = false;
      question.focus();
    }
    if (trigger === web) {
      web.setAttribute('aria-pressed', String(web.getAttribute('aria-pressed') === 'false'));
      const menu = web.closest('details');
      if (menu) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    }
    if (trigger.matches('[data-summary]')) {
      const key = trigger.dataset.summary;
      const items = trigger.closest('[data-home-activity]') ? dashboardData.activity[key] : dashboardData.cards[key].items;
      const item = items[Number(trigger.dataset.index)];
      showDetails(item.title, item.summary, item);
    }
    if (trigger.matches('[data-team-day]')) {
      const { date, lanes } = dashboardData.teamDays[Number(trigger.dataset.teamDay)];
      showListDetails(`Team activity on ${dashboardDateFormat.format(date)}`, lanes.some(({ items }) => items.length)
        ? 'See what teammates ran, reviewed, or updated.'
        : 'No teammate activity was recorded that day.', lanes.map(({ label, items }) => [label, items]));
    }
    if (trigger.matches('[data-assistant-health-state]')) {
      const { label, entries } = dashboardData.assistantHealth.find(group => group.key === trigger.dataset.assistantHealthState);
      const results = entries.map(entry => ({ ...entry, href: `${assistant}?id=${entry.id}`, destination: 'Assistant details' }));
      showListDetails(`Shared assistants · ${label}`, 'Open an assistant to see its findings, sources, or run history.', [[label, results]]);
    }
    if (trigger.matches('[data-source]')) showDetails(trigger.dataset.source, trigger.dataset.status);
    if (trigger.matches('[data-more-sources]')) {
      const card = trigger.closest('.home-sources');
      const hiddenSources = availableSources([...card.querySelectorAll('li[hidden] [data-source]')]);
      showDetails(`${hiddenSources.length} more sources`, hiddenSources.map(source => `${source.dataset.source} (${source.dataset.status})`).join(' · '));
    }
    if (trigger.matches('[data-add-source]')) showDetails('Browse sources', 'This offline preview shows where additional sources would be added.');
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      const menu = event.target.closest('details[name="home-quick-actions"][open]');
      if (menu) {
        event.preventDefault();
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    }
    if (event.key === 'Escape') hideDashboardTooltip();
    if (viewDrag && event.key === 'Escape') {
      event.preventDefault();
      finishViewDrag(false);
      return;
    }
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
      const widget = handle.closest('.home-metric, .home-card');
      if (handle.matches('.home-widget-resize')) {
        const board = widget.parentElement;
        const grid = widgetResizeGrid(widget, boardGrid(board));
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
      const target = previous ? widget.previousElementSibling : widget.nextElementSibling;
      if (target && !target.hidden) moveWidget(widget, target);
      handle.focus();
      return;
    }
    const tablist = event.target.closest('.home-tabs');
    if (!tablist) return;
    const tabs = [...tablist.querySelectorAll('[role="tab"]:not([hidden])')];
    const index = tabs.indexOf(event.target);
    const vertical = tablist.getAttribute('aria-orientation') === 'vertical';
    const next = {
      [vertical ? 'ArrowUp' : 'ArrowLeft']: (index - 1 + tabs.length) % tabs.length,
      [vertical ? 'ArrowDown' : 'ArrowRight']: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    }[event.key];
    if (index < 0 || next === undefined) return;
    event.preventDefault();
    if (tablist === dashboardViews) selectDashboardView(tabs[next]);
    else selectTab(tabs[next]);
    tabs[next].focus();
  });

  question.form.addEventListener('submit', event => {
    event.preventDefault();
    const message = question.value.trim();
    if (message) showDetails(message, 'This is an offline preview of the Ask Ivy composer.');
  });
})();
