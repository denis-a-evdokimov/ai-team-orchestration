// License: the MIT notice in LICENSE and in the skill NOTICE.
import { PLUGIN_ROOT_PATH, SKILL_NOTICE, payloadLabel } from './layout.mjs';
import { readPayloadText } from './payload.mjs';
import { addError } from './report.mjs';
import { contentHash, entryText } from './repository.mjs';
const UPSTREAM_COPYRIGHT = 'Copyright GitHub, Inc.';
const LICENSE_NOTICE_LINE = `${UPSTREAM_COPYRIGHT} (portions; see ${PLUGIN_ROOT_PATH}/${SKILL_NOTICE})`;
const PERMISSION_START = /^[ \t]*Permission\s+is\s+hereby\s+granted/m;
// SHA-256 of the MIT permission notice and disclaimer, from "Permission is hereby granted" to the end,
// with white space collapsed. It equals the SPDX MIT template and the LICENSE of github/awesome-copilot.
const MIT_PERMISSION_SHA256 = 'fe2a9817987f862eaced948f0468c7f51d2fedfc48c5c505b246a49a3870e9a5';

// License: LICENSE and the skill NOTICE both end with the complete MIT permission notice. LICENSE has a
// GitHub copyright line that points to the notice, and the notice has the GitHub copyright line.

function collapseWhitespace(text) {
  return text.replace(/\s+/g, ' ').trim();
}

// Returns the non-empty lines above the permission notice, or null after an error.
function licenseHeaderLines(label, text) {
  const normalized = text.replace(/\r\n?/g, '\n');
  const start = normalized.search(PERMISSION_START);
  if (start === -1 || contentHash(collapseWhitespace(normalized.slice(start))) !== MIT_PERMISSION_SHA256) {
    addError(`${label} must end with the complete MIT permission notice.`);
    return null;
  }
  return normalized.slice(0, start).split('\n').map((line) => line.trim()).filter(Boolean);
}

// GitHub reported "Other" instead of MIT for a LICENSE line above the permission notice that did not
// start with a copyright symbol. Thus the pointer to the notice is part of a copyright line.
function validateLicenseHeader(lines) {
  for (const line of lines.filter((candidate) => candidate !== 'MIT License' && !candidate.startsWith('Copyright '))) {
    addError(`LICENSE line "${line}" must be the title or start with "Copyright". GitHub can then report "Other" instead of MIT.`);
  }
  if (!lines.includes(LICENSE_NOTICE_LINE)) {
    addError(`LICENSE must have the line "${LICENSE_NOTICE_LINE}".`);
  }
}

export function validateLicenseNotice(inventory, payload) {
  const licenseEntry = inventory.entries.find((entry) => entry.relativePath === 'LICENSE');
  const license = licenseEntry ? entryText(licenseEntry, payload) : null;
  if (license === null) {
    addError('LICENSE is missing or is not a regular file.');
  }
  const licenseLines = license === null ? null : licenseHeaderLines('LICENSE', license);
  if (licenseLines !== null) {
    validateLicenseHeader(licenseLines);
  }
  const notice = readPayloadText(payload, SKILL_NOTICE);
  const noticeLines = notice === null ? null : licenseHeaderLines(payloadLabel(SKILL_NOTICE), notice);
  if (noticeLines !== null && !noticeLines.includes(UPSTREAM_COPYRIGHT)) {
    addError(`${payloadLabel(SKILL_NOTICE)} must have the line "${UPSTREAM_COPYRIGHT}".`);
  }
}
