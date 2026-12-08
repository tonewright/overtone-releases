// Hides a comment, or closes an issue, from someone outside the project that tells a reader to run a
// downloaded script, and warns the thread in English and Chinese.

const RULES = [
  ['runs text as code', /\b(iex|invoke-expression)\b|\[scriptblock\]::create/],
  ['downloads a script', /\b(downloadstring|downloadfile|downloaddata|start-bitstransfer)\b/],
  ['decodes hidden code', /frombase64string|\s-e(c|nc|ncodedcommand)?\s+[a-z0-9+/=]{16,}/],
  ['pipes a download into a shell', /\b(curl|wget)\b[^\n|]*\|\s*(sudo\s+)?(ba|z)?sh\b/],
  ['runs a program from the web', /\b(mshta|regsvr32|rundll32|msiexec|bitsadmin|certutil)\b[^\n]*(https?:|-urlcache)/],
  ['hides its window', /\s-w(indowstyle)?\s+(h|hidden)\b/],
];

const WARNING = `**Warning:** a reply here was hidden. It asked you to paste a command that downloads a program from the internet and runs it. That is malware. Overtone and Timbre never ask you to run commands in PowerShell or a terminal. If you ran it, run a full scan in Windows Security and change the passwords saved in your browser.

**警告：** 此处一条回复已被隐藏。它让你粘贴一条从网上下载并运行程序的命令。这是恶意软件。Overtone 和 Timbre 从不要求你在 PowerShell 或终端中运行命令。如果你已经运行了，请在 Windows 安全中心进行完整扫描，并更改浏览器中保存的密码。`;

function findDanger(text) {
  const plain = text.toLowerCase().replace(/[​-‍﻿]/g, '');
  const joined = plain.replace(/[`^"'+]/g, '');
  return RULES.filter(([, rule]) => rule.test(plain) || rule.test(joined)).map(([reason]) => reason);
}

async function run({ github, context, core }) {
  const { payload } = context;
  const { owner, repo } = context.repo;
  const issue_number = payload.issue.number;
  const subject = payload.comment ?? payload.issue;
  const text = payload.comment ? subject.body : `${subject.title}\n${subject.body}`;
  const reasons = findDanger(text ?? '');
  if (reasons.length === 0) return;
  if (!payload.comment && payload.issue.locked) return;

  if (payload.comment) {
    await github.graphql(
      'mutation($id: ID!) { minimizeComment(input: {subjectId: $id, classifier: SPAM}) { clientMutationId } }',
      { id: subject.node_id },
    );
    await github.rest.issues.createComment({ owner, repo, issue_number, body: WARNING });
  } else {
    await github.rest.issues.createComment({ owner, repo, issue_number, body: WARNING });
    await github.rest.issues.update({ owner, repo, issue_number, state: 'closed', state_reason: 'not_planned' });
    await github.rest.issues.lock({ owner, repo, issue_number, lock_reason: 'spam' });
  }
  core.warning(`Hid ${subject.html_url} by ${subject.user.login}: ${reasons.join(', ')}. Report the account to GitHub and block it.`);
}

module.exports = { run, findDanger };
