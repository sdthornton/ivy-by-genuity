/* Shared sample workflows for the offline dashboard and Workflows index. */
window.IvyWorkflowDemo = (() => {
  const workflows = [];
  function add(title, description, category, labels, owner, family, glyph, visibility, runs, hours, schedule = 'Every week', status = 'active', recommended = false) {
    const id = workflows.length + 1;
    workflows.push({id, title, description, category, tags: labels, owner, family, glyph, visibility, runs, hours, schedule, status, recommended, saved: false, added: 100-id, created: status === 'draft' ? 'Oct 20, 2026' : 'Oct 12, 2026'});
  }
  add('Review privileged account activity', 'Gather privileged accounts, recent sign-ins, and administrative changes into a summary for an access review.', 'Endpoint Security', ['Agents','Access','Review','Security'], 'Jackson Fox', 'success', 'lock', 'Private', 264, 2);
  add('Gather context on recent access issues', 'Collect sign-in failures, device compliance details, and recent access changes to help the team investigate reported login problems.', 'Identity', ['Authentication','Access'], 'Brooklyn', 'indigo', 'user', 'Shared', 264, 2);
  add('Compile endpoint security evidence', 'Gather protection status, encryption coverage, and recent detections into an evidence summary for a security review.', 'Endpoint Security', ['Compliance','Security'], 'Wade Warren', 'orange', 'monitor', 'Public', 288, 1);
  add('Collect information for a new office opening', 'Bring together network configuration, connectivity details, device readiness, and outstanding setup tickets for the office launch.', 'Network', ['Connectivity','Review'], 'Dianne Russell', 'bluegray', 'users', 'Private', 196, 6);
  add('Summarize mailbox security activity', 'Collect phishing reports, quarantine events, and delivery issues into a summary for the support team.', 'Email Security', ['Coverage','Security'], 'Jenny Wilson', 'warning', 'mail', 'Shared', 159, 12);
  add('Summarize changes since last week', 'Gather recent account, device, and sharing changes across connected systems into a team update.', 'Collaboration', ['Delivery','Access'], 'Jerome Bell', 'stone', 'shield', 'Shared', 132, .5);
  add('Prepare a backup readiness summary', 'Gather backup results, failed jobs, retention settings, and recovery coverage for an operations review.', 'Backup & Recovery', ['Discovery','Coverage'], 'Cameron', 'cyan', 'backup', 'Private', 125, 2, 'Every day');
  add('Prepare for our quarterly IT review', 'Gather account activity, device health, licensing usage, and recent system changes into a briefing for the IT team.', 'Governance & Policy', ['Executive','Compliance'], 'Leslie Alexander', 'purple', 'file', 'Public', 94, 2, 'Every month');
  add('Summarize phishing and training results', 'Collect training completion, phishing simulation results, and relevant support activity for a team briefing.', 'Human Risk', ['Evidence','Coverage'], 'Esther Howard', 'pink', 'users', 'Private', 58, 5);
  add('New hire access check', 'Review account setup, group memberships, and application access before a new teammate’s first day.', 'Identity', ['Onboarding','Access'], 'Samuel Thornton', 'teal', 'user', 'Shared', 42, 24, null);
  add('License optimization review', 'Find unassigned licenses and underused subscriptions to prepare your next Microsoft 365 renewal.', 'Application Management', ['Licensing','Reporting'], 'Sarah Chen', 'cyan', 'file', 'Shared', 37, 48, null);
  add('Service desk triage', 'Summarize incoming tickets, spot recurring issues, and suggest the next step for your support team.', 'Ticketing / ITSM', ['Review','Delivery'], 'Samuel Thornton', 'brown', 'users', 'Private', 86, 3, null);
  add('External sharing review', 'Find externally shared files and guest access that may need an owner’s review across Microsoft 365.', 'Collaboration', ['Access','Review'], 'Ivy', 'bluegray', 'globe', 'Public', 73, 8, null, 'active', true);
  add('Recovery readiness review', 'Bring backup failures, recovery coverage, and outstanding follow-ups into one practical readiness report.', 'Backup & Recovery', ['Coverage','Reporting'], 'Ivy', 'orange', 'backup', 'Public', 61, 24, null, 'active', true);
  add('Monthly security briefing', 'Turn signals from your connected systems into an executive summary with prioritized security actions.', 'Governance & Policy', ['Executive','Evidence'], 'Steve Jackson', 'violet', 'shield', 'Shared', 48, 48, null, 'active', true);
  add("Alert What's New", 'This just alerts me that something is new.', 'Governance & Policy', ['Alerts'], 'Samuel Thornton', 'purple', 'lock', 'Private', 0, null, null, 'draft');
  workflows.at(-1).created = 'Jul 22, 2026';
  add('Quarterly access review', 'Prepare a review of privileged access, inactive accounts, and owners who still need to sign off.', 'Identity', ['Access','Review'], 'Samuel Thornton', 'indigo', 'user', 'Private', 0, null, null, 'draft');
  add('Endpoint health digest', 'Collect device health, patch coverage, and unresolved alerts into a weekly team digest.', 'Endpoint Management', ['Alerts','Coverage'], 'Samuel Thornton', 'orange', 'monitor', 'Private', 0, null, null, 'draft');
  // Sample latest-run states, separate from the workflow's active/draft lifecycle.
  const latestRunStatuses = { 4: 'Failed', 6: 'Incomplete', 10: 'Failed', 12: 'Running', 15: 'Running' };
  for (const workflow of workflows) {
    const status = latestRunStatuses[workflow.id];
    if (status) workflow.latestRunStatus = status;
  }
  return workflows;
})();
