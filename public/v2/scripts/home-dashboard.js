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
      { title: 'Device health review', meta: '4 min elapsed', summary: 'The run connected to its endpoint sources and is collecting evidence before evaluating device health.', icon: 'workflows', favorite: true, runStep: { number: 2, total: 3, label: 'Collecting evidence' }, href: workflows, destination: 'Workflows' },
      { title: 'Network Health', meta: 'First check pending', summary: 'Connectivity and DNS checks will run when the first investigation starts.', icon: 'assistants', tone: 'pending', href: assistant + '?id=4', destination: 'Network Health' }
    ] },
    changes: { title: 'Since Your Last Visit', icon: 'sparkles', items: [
      { title: 'Finance sign-in failures worsened', meta: 'Today · Identity & Access', summary: 'Repeated sign-in failures now affect seven Finance users.', icon: 'assistants', href: assistant + '?id=1', destination: 'Identity & Access' },
      { title: 'Microsoft 365 sync recovered', meta: 'Today · Sources', summary: 'The latest sync completed and mailbox data is current again.', icon: 'check', tone: 'success', href: '#your-sources', destination: 'Your Sources' }
    ] },
    resume: { title: 'Resume Work', icon: 'chat', items: [
      { title: "Greg can’t access Microsoft Teams", meta: 'Chat · Just now', summary: 'Conditional access looks like the likely cause. The next step is to review the policy and sign-in evidence.', icon: 'chat', href: chat, destination: 'Chat preview', priority: 'high' },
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

  const partialItems = {
    attention: [{ ...fullCards.waiting.items[0], title: 'MFA registration evidence is missing for two privileged accounts', meta: 'Open finding · Identity & Access' }],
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
    favorites: { icon: 'folder', title: 'No favorites yet', description: 'Save a prompt or collection to keep it within reach.', action: 'Browse collections', href: collections },
    completed: { icon: 'check', title: 'No completed work yet', description: 'Finished workflow runs and reviewed findings will appear here.' },
    scheduled: scheduledEmptyState,
    upcoming: scheduledEmptyState,
    outgoing: { icon: 'folder', title: 'Nothing shared yet', description: 'Share a collection to keep teammates up to date.', action: 'Browse collections', href: collections },
    team: { icon: 'workflows', title: 'No team updates yet', description: 'Workflow and collection updates from your team will appear here.' },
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
    const runs = cards.running.items;
    activity.recent = [...runs, ...activity.recent];
    activity.favorites = [...runs.filter(item => item.favorite), ...activity.favorites];
    const queuedReviews = cards.waiting.items;
    const reviewAgeGroups = [
      { label: 'Today', items: queuedReviews.filter(item => item.daysAgo === 0) },
      { label: '1–2 days', items: queuedReviews.filter(item => item.daysAgo >= 1 && item.daysAgo <= 2) },
      { label: '3+ days', items: queuedReviews.filter(item => item.daysAgo >= 3), oldest: true }
    ];
    const teamActivity = partial ? fullTeamActivity.map(lane => ({
      ...lane, items: lane.items.filter(item => item.partial)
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
    return { partial, cards, activity, queuedReviews, reviewAgeGroups, teamActivity, teamDays, coverage, sharedAssistants, assistantHealth };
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

  const assistantHealthPreview = `<div class="home-assistant-health-bar home-health-preview">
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
    if (board) applyBoardSizes(board);
  }

  function renderRows(items, key, showLeadSummary = false, indexes = items.keys()) {
    const titleOnly = key === 'attention';
    return `<ul class="home-board-list">${Array.from(indexes, index => {
      const item = items[index];
      return `
        <li class="home-board-row"${item.tone ? ` data-tone="${item.tone}"` : ''}${item.runStep ? ' data-running' : ''}>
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
        ? renderRows(items, key, false, indexes)
        : items.length
          ? '<p class="home-empty" role="status">No activity matches this filter.</p>'
          : renderEmptyState(partialEmptyStates[key]);
    }
    formatBoardMetadata(card);
  }

  const dashboardBody = document.querySelector('.home-dashboard-body');
  const continueCard = document.querySelector('.home-continue');
  const continueContent = continueCard.querySelector('.home-continue-item');

  function renderContinueCard(items) {
    const item = items.find(item => item.priority === 'high') ?? items[0];
    continueCard.hidden = !item;
    continueContent.innerHTML = item ? `
      <span class="home-tile" data-kind="${item.icon}">${icon(item.icon)}</span>
      <div class="home-continue-copy">
        <h3 id="home-continue-title">${item.title}</h3>
        <p>${item.summary}</p>
      </div>
      <a class="home-continue-action" href="${item.href}" target="_blank" rel="noopener" aria-describedby="home-continue-title">
        ${item.icon === 'chat' ? 'Resume chat' : 'Resume work'}${icon('arrow')}
        <span class="sr-only">(opens in a new tab)</span>
      </a>` : '';
  }

  let activeDashboardTooltip;

  function hideDashboardTooltip() {
    if (!activeDashboardTooltip) return;
    activeDashboardTooltip.hidden = true;
    activeDashboardTooltip = null;
  }

  for (const trigger of document.querySelectorAll('[data-home-view], .home-manage-views, [data-dashboard-width], [data-edit-layout]')) {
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
  const dashboardWidthTooltip = document.getElementById('home-tip-width');
  const dashboardPage = document.documentElement;
  const dashboardToolbar = document.getElementById('home-dashboard-views');
  const dashboardToolbarShell = dashboardToolbar.closest('.home-board-toolbar-shell');
  const homeSurface = dashboardToolbar.closest('.home-surface');
  const homeIntro = document.getElementById('home-intro');
  const homeIntroContent = homeIntro.querySelector('.home-intro-content');
  const homeModeBar = document.querySelector('.home-mode-bar');
  const homeModeButtons = homeModeBar.querySelectorAll('[data-home-mode-option]');
  const dashboardScroll = dashboardToolbar.querySelector('.home-preview-scroll');
  const previewUp = dashboardToolbar.querySelector('.home-preview-up');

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

  function dashboardScrollTop() {
    const top = homeSurface.scrollTop + dashboardBody.getBoundingClientRect().top
      + dashboardBody.clientTop - homeSurface.getBoundingClientRect().top;
    return Math.ceil(top);
  }

  function updateScrollControl() {
    if (dashboardPage.dataset.dashboardPosition !== 'below') return;
    const sticky = dashboardToolbarShell.getBoundingClientRect().top <= homeSurface.getBoundingClientRect().top + .5;
    const state = homeSurface.scrollTop <= 0 ? 'start' : sticky ? 'sticky' : 'between';
    if (dashboardToolbar.dataset.scrollState === state) return;
    dashboardToolbar.dataset.scrollState = state;
    dashboardScroll.setAttribute('aria-label', state === 'sticky' ? 'Back to chat' : 'Scroll to dashboard');
  }

  function updateDashboardInsets() {
    if (dashboardPage.dataset.dashboardPosition === 'above') {
      homeIntro.style.setProperty('--home-intro-content-height', `${homeIntroContent.getBoundingClientRect().height}px`);
      return;
    }
    if (dashboardPage.dataset.dashboardPosition === 'switcher') {
      homeSurface.style.setProperty('--home-mode-bar-height', `${homeModeBar.offsetHeight}px`);
      return;
    }
    if (!usesDashboardDropdown()) return;
    const border = parseFloat(getComputedStyle(dashboardBody).borderTopWidth);
    const height = dashboardToolbarShell.getBoundingClientRect().height + border;
    homeSurface.style.setProperty('--home-dashboard-preview-height', `${height}px`);
    updateScrollControl();
  }

  homeSurface.addEventListener('scroll', updateScrollControl, { passive: true });
  for (const button of [dashboardScroll, previewUp]) {
    button.addEventListener('click', () => {
      closeDashboardViewMenu();
      const returnToChat = button === previewUp || dashboardToolbar.dataset.scrollState === 'sticky';
      homeSurface.scrollTo({ top: returnToChat ? 0 : dashboardScrollTop() });
    });
  }
  const previewObserver = new ResizeObserver(updateDashboardInsets);
  for (const element of [homeIntroContent, dashboardToolbarShell, dashboardBody, homeModeBar]) {
    previewObserver.observe(element, { box: 'border-box' });
  }

  function setDashboardWidth(layout) {
    const fullWidth = layout === 'standard-wide';
    dashboardPage.dataset.dashboardLayout = layout;
    dashboardWidthButton.querySelector('use').setAttribute('href', fullWidth ? '#home-collapse' : '#home-expand');
    dashboardWidthButton.setAttribute('aria-label', fullWidth ? 'Collapse dashboard' : 'Expand dashboard');
    dashboardWidthTooltip.textContent = fullWidth ? 'Match the chat input width.' : 'Use the full available width.';
  }

  setDashboardWidth(dashboardPage.dataset.dashboardLayout);
  dashboardWidthButton.addEventListener('click', () => {
    const layout = dashboardPage.dataset.dashboardLayout === 'standard-wide' ? 'standard-chat' : 'standard-wide';
    setDashboardWidth(layout);
    if (window !== window.top) {
      window.parent.postMessage({ dashboardLayout: layout }, location.origin === 'null' ? '*' : location.origin);
    }
  });

  if (window === window.top) {
    const switcher = document.querySelector('.home-review-switcher');
    const positionPicker = switcher.querySelector('[data-review-position]');
    const dataPicker = switcher.querySelector('[data-review-data]');
    positionPicker.value = dashboardPage.dataset.dashboardPosition;
    dataPicker.value = dashboardData.partial ? 'partial' : 'full';
    switcher.hidden = false;
    positionPicker.addEventListener('change', () => {
      dashboardPage.dataset.dashboardPosition = positionPicker.value;
      closeDashboardViewMenu();
      updateDashboardNavigation();
      homeSurface.scrollTo({ top: 0, behavior: 'instant' });
      updateDashboardInsets();
    });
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

  for (const card of document.querySelectorAll('[data-home-card]')) {
    const key = card.dataset.homeCard;
    const { title, icon: cardIcon } = dashboardData.cards[key];
    const headingId = `home-card-${key}`;
    card.setAttribute('aria-labelledby', headingId);
    card.innerHTML = `<h2 class="home-card-heading flex items-center font-medium" id="${headingId}">${icon(cardIcon)}${title}</h2><div data-home-items></div>`;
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
    const { partial, cards, coverage, queuedReviews,
      reviewAgeGroups, teamActivity, teamDays, assistantHealth, sharedAssistants } = dashboardData;
    renderContinueCard(cards.resume.items);
    renderTeamMetrics(teamActivity, teamDays);
    const sourceTiles = availableSources(allSourceTiles);
    for (const source of allSourceTiles) source.parentElement.hidden = !sourceTiles.includes(source);
    const syncedSources = sourceTiles.filter(source => source.dataset.status === 'Synced').length;
    const sourcesNeedingAttention = sourceTiles.length - syncedSources;
    const sourceSummary = [`${syncedSources} synced`];
    if (sourcesNeedingAttention) sourceSummary.push(`${sourcesNeedingAttention} ${sourcesNeedingAttention === 1 ? 'needs' : 'need'} attention`);
    sourcesCard.querySelector('[data-source-summary]').replaceChildren(...spacedMetadata(sourceSummary.join(' · ')));
    sourcesCard.querySelector('[data-source-guidance]').hidden = !partial;
    sourceList.querySelector('[data-add-source]').parentElement.hidden = partial;
    for (const card of cardLibrary.values()) {
      const key = card.dataset.homeCard;
      if (!key) continue;
      const { items } = cards[key];
      card.querySelector('[data-home-items]').innerHTML = items.length
        ? renderRows(items, key, card.classList.contains('home-board-primary'))
        : renderEmptyState(partialEmptyStates[key]);
      formatBoardMetadata(card);
    }
    renderActivity(cardLibrary.get('activity'));
    document.querySelector('[data-coverage]').innerHTML = coverage.map(({ name, id, passed, findings }) => `
      <a class="home-coverage-row" href="${assistant}?id=${id}" target="_blank" rel="noopener"
         aria-label="${name}: ${passed} passed, ${findings} with findings. Open in new tab">
        <strong>${name}</strong>
        <span class="home-coverage-result" data-result="${findings ? 'findings' : 'passed'}">${passed}/${passed + findings} passed</span>
      </a>`).join('');

    document.querySelector('[data-review-total]').textContent = queuedReviews.length;
    const reviewPeak = Math.max(1, ...reviewAgeGroups.map(({ items }) => items.length));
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
      const frame = getComputedStyle(widget);
      const bottomInset = parseFloat(frame.paddingBottom) + parseFloat(frame.borderBottomWidth);
      const insets = parseFloat(frame.paddingTop) + parseFloat(frame.borderTopWidth) + bottomInset;
      const list = preferredHeight && content.querySelector('[data-home-items] .home-board-list, [data-home-activity]:not([hidden]) .home-board-list');
      widget.toggleAttribute('data-limited-list', Boolean(list));
      if (list) {
        const listTop = list.getBoundingClientRect().top - widget.getBoundingClientRect().top;
        widget.style.setProperty('--widget-list-limit', `${Math.max(80, preferredHeight - listTop - bottomInset)}px`);
      } else {
        widget.style.removeProperty('--widget-list-limit');
      }
      const defaultHeight = useReferenceHeights && widgetSpan(widget, grid) === Number(widget.dataset.boardWidth)
        ? Number(widget.dataset.boardHeight) || 0 : 0;
      const minimumHeight = Math.max(content.getBoundingClientRect().height + insets, preferredHeight ?? defaultHeight);
      const snappedHeight = Math.ceil(minimumHeight / heightStep) * heightStep;
      const naturalSummary = widget === teamSummary && !editing && preferredHeight === undefined;
      return { widget, height: snappedHeight / rowHeight, minHeight: naturalSummary ? minimumHeight : snappedHeight };
    });
    for (const { widget, minHeight } of widgets) {
      widget.style.setProperty('--widget-min-height', `${minHeight}px`);
    }

    if (!grid.packed) {
      const rows = order.map(widget => widget.offsetTop);
      const lastRow = Math.max(...rows);
      order.forEach((widget, index) => widget.toggleAttribute('data-fill-board-row', rows[index] < lastRow));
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
      row.dataset.viewButton = button.id;
      row.innerHTML = '<span></span><div class="home-view-controls"><label><input type="checkbox">Show</label></div>';
      const grip = document.createElement('button');
      grip.type = 'button';
      grip.className = 'home-view-grip';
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
    group.className = 'home-view-card-group';
    const legend = document.createElement('legend');
    legend.textContent = builtInViews[index].querySelector('span').textContent;
    group.append(legend);
    for (const widget of defaultLayouts.get(board)) {
      if (!cardLibrary.has(widget.dataset.widget)) continue;
      const option = document.createElement('label');
      option.className = 'home-view-option';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.name = 'card';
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
        }
      }
    }
  }

  function usesDashboardDropdown() {
    return ['below', 'inline-dropdown'].includes(dashboardPage.dataset.dashboardPosition);
  }

  function updateDashboardNavigation() {
    dashboardViews.setAttribute('aria-orientation', usesDashboardDropdown() ? 'vertical' : 'horizontal');
    if (['inline-dropdown', 'inline-tabs'].includes(dashboardPage.dataset.dashboardPosition)) {
      dashboardToolbarShell.after(continueCard);
    } else {
      homeIntroContent.append(continueCard);
    }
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

  document.addEventListener('change', event => {
    if (event.target.matches(activityControlSelector)) renderActivity(event.target.closest('.home-activity'));
  });

  document.addEventListener('click', event => {
    if (!dashboardNav.contains(event.target)) closeDashboardViewMenu();
    if (event.target.closest('a[href="#ask-ivy"]')) setHomeMode('chat');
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
      const label = editing ? 'Done' : 'Edit layout';
      trigger.setAttribute('aria-pressed', String(editing));
      trigger.setAttribute('aria-label', label);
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
    if (trigger.matches('[data-review-age]')) {
      const { label, items } = dashboardData.reviewAgeGroups[Number(trigger.dataset.reviewAge)];
      showListDetails(`Review queue · ${label}`, items.length
        ? 'Open an item to continue its review.'
        : 'No items are waiting for review in this age group.', [['Waiting for review', items]]);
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
