import path from 'node:path';

import { AGENTS_PATH, EXPECTED_AGENT_IDS, EXPECTED_SKILL_NAMES, PLUGIN_ROOT_PATH, REPO_ROOT, SKILL_PATH, payloadLabel } from './layout.mjs';
import { validateLicenseNotice } from './license.mjs';
import { validateMarkdownLinks, validatePayloadPaths } from './links.mjs';
import { validateManifest } from './manifest.mjs';
import { validateMarketplace } from './marketplace.mjs';
import { readCheckedFile, readPayloadText, validatePayload } from './payload.mjs';
import { addError, errors } from './report.mjs';
import { contentHash, entryText, normalizedText, pluginRelativePath, reportUnreadable, walkRepository } from './repository.mjs';
import { sectionCopyErrors } from './section-copy.mjs';
const RESERVED_FILE_NAMES = new Set([
  'plugin.json',
  'SKILL.md',
  ...EXPECTED_AGENT_IDS.map((id) => `${id}.md`),
]);
const AGENT_FRONTMATTER_FIELDS = new Set(['name', 'description', 'include-custom-instructions']);
const SKILL_FRONTMATTER_FIELDS = new Set(['name', 'description']);
const DESCRIPTION_MAX_LENGTH = 1024;
const TEXT_EXTENSIONS = new Set([
  '.cjs',
  '.js',
  '.json',
  '.md',
  '.mjs',
  '.txt',
  '.yaml',
  '.yml',
]);
const TEXT_FILE_NAMES = new Set(['LICENSE', 'NOTICE']);

// Frontmatter: the constrained subset that this repository relies on.

function parseFrontmatter(contents, label, allowedFields) {
  const lines = contents.split('\n');
  if (lines[0] !== '---') {
    addError(`${label} must start with YAML frontmatter.`);
    return null;
  }

  const closingIndex = lines.indexOf('---', 1);
  if (closingIndex === -1) {
    addError(`${label} has unterminated YAML frontmatter.`);
    return null;
  }

  const fields = new Map();
  const fieldLines = lines.slice(1, closingIndex);
  for (const line of fieldLines.filter((candidate) => candidate.trim() !== '')) {
    const match = /^([A-Za-z][A-Za-z0-9-]*):(?:[ \t]+(.*))?$/.exec(line);
    if (!match) {
      addError(`${label} contains unsupported frontmatter syntax: ${line}`);
      continue;
    }

    const [, key, value = ''] = match;
    if (fields.has(key)) {
      addError(`${label} has duplicate frontmatter field "${key}".`);
    } else if (!allowedFields.has(key)) {
      addError(`${label} contains unsupported frontmatter field "${key}".`);
    } else {
      fields.set(key, value.replace(/[ \t]+$/, ''));
    }
  }

  return { fields, fieldLines };
}

function scalarValue(value) {
  if (typeof value !== 'string') {
    return null;
  }

  const match = /^(['"])(.*)\1$/.exec(value.trim());
  return match ? match[2] : value.trim();
}

function quotedValue(value) {
  if (typeof value !== 'string') {
    return null;
  }

  const match = /^(['"])(.*)\1$/.exec(value.trim());
  return match ? match[2] : null;
}

// Agents and skills.

function validateAgent(payload, agentId) {
  const relativePath = `${AGENTS_PATH}/${agentId}.md`;
  const contents = readPayloadText(payload, relativePath);
  const label = payloadLabel(relativePath);
  const frontmatter = contents === null ? null : parseFrontmatter(contents, label, AGENT_FRONTMATTER_FIELDS);
  if (!frontmatter) {
    return;
  }

  const { fields } = frontmatter;
  const frontmatterName = quotedValue(fields.get('name'));
  if (frontmatterName === null) {
    addError(`${label} frontmatter name must be quoted.`);
  } else if (frontmatterName !== agentId) {
    addError(`${label} filename ID "${agentId}" does not match frontmatter name "${frontmatterName}".`);
  }

  const description = quotedValue(fields.get('description'));
  if (description === null || description.trim() === '' || description.length > DESCRIPTION_MAX_LENGTH) {
    addError(`${label} frontmatter description must be matching-quoted, non-empty, and no longer than ${DESCRIPTION_MAX_LENGTH} characters.`);
  }

  if (fields.get('include-custom-instructions') !== 'true') {
    addError(`${label} frontmatter must contain exactly "include-custom-instructions: true".`);
  }
}

function validateSkill(payload, skillName) {
  const relativePath = `skills/${skillName}/SKILL.md`;
  const contents = readPayloadText(payload, relativePath);
  const label = payloadLabel(relativePath);
  const frontmatter = contents === null ? null : parseFrontmatter(contents, label, SKILL_FRONTMATTER_FIELDS);
  if (!frontmatter) {
    return;
  }

  const { fields, fieldLines } = frontmatter;
  const frontmatterName = scalarValue(fields.get('name'));
  if (frontmatterName !== skillName) {
    addError(`${label} frontmatter name "${frontmatterName ?? ''}" must match folder name "${skillName}".`);
  }
  const nameLines = fieldLines.filter((line) => /^\s*name\s*:/.test(line));
  if (nameLines.length !== 1 || nameLines[0] !== `name: ${skillName}`) {
    addError(`${label} frontmatter name line must be exactly "name: ${skillName}".`);
  }

  const description = quotedValue(fields.get('description'));
  if (description === null || description.length < 10 || description.length > DESCRIPTION_MAX_LENGTH) {
    addError(`${label} frontmatter description must be matching-quoted and between 10 and ${DESCRIPTION_MAX_LENGTH} characters.`);
  }
}

// Repository: one copy of the plugin, and no legacy references.
// Plugin files are read only through the vetted payload map.

function findCopy(entry, hashes, maxCopyBytes) {
  const { buffer, error } = readCheckedFile(entry.absolutePath, (fileStat) => (
    !fileStat.isFile() || fileStat.size > maxCopyBytes ? 'skipped' : null));
  if (error) {
    reportUnreadable(entry, error);
  }
  return buffer ? hashes.get(contentHash(normalizedText(buffer))) : undefined;
}

function validateSingleCopy(inventory, payload) {
  const hashes = new Map([...payload].map(([relativePath, contents]) => [contentHash(contents), relativePath]));
  // Line-ending normalization at most halves a copy, so a larger file cannot be a copy.
  const maxCopyBytes = 2 * Math.max(0, ...[...payload.values()].map((contents) => Buffer.byteLength(contents)));
  for (const entry of inventory.entries.filter((candidate) => pluginRelativePath(candidate.absolutePath) === null)) {
    const fileName = path.posix.basename(entry.relativePath);
    if (RESERVED_FILE_NAMES.has(fileName) || fileName.endsWith('.agent.md')) {
      addError(`${entry.relativePath} is plugin content outside ${PLUGIN_ROOT_PATH}; keep exactly one copy in the plugin root.`);
      continue;
    }
    const duplicateOf = entry.isFile ? findCopy(entry, hashes, maxCopyBytes) : undefined;
    if (duplicateOf) {
      addError(`${entry.relativePath} duplicates ${payloadLabel(duplicateOf)}; keep exactly one copy in the plugin root.`);
    }
  }
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isTextEntry(entry) {
  return TEXT_EXTENSIONS.has(path.extname(entry.relativePath).toLowerCase())
    || TEXT_FILE_NAMES.has(path.posix.basename(entry.relativePath));
}

function validateLegacyReferences(inventory, payload) {
  const legacyMentions = [
    `@${'producer'}`,
    `@${'dev-team'}`,
    `@${'qa'}`,
  ];
  const oldAgentFileNames = [
    `dev-${'team'}.agent.md`,
    `${'producer'}.agent.md`,
    `${'qa'}.agent.md`,
  ];

  for (const entry of inventory.entries.filter(isTextEntry)) {
    const contents = entryText(entry, payload);
    if (contents === null) {
      continue;
    }
    for (const mention of legacyMentions.filter((candidate) => contents.includes(candidate))) {
      addError(`${entry.relativePath} contains legacy agent mention "${mention}".`);
    }
    for (const fileName of oldAgentFileNames) {
      const pattern = new RegExp(`(^|[^A-Za-z0-9-])${escapeRegExp(fileName)}(?=$|[^A-Za-z0-9.-])`, 'm');
      if (pattern.test(contents)) {
        addError(`${entry.relativePath} contains legacy agent filename "${fileName}".`);
      }
    }
  }
}

const payload = validatePayload();
const manifest = validateManifest(payload);
for (const agentId of EXPECTED_AGENT_IDS) {
  validateAgent(payload, agentId);
}
for (const skillName of EXPECTED_SKILL_NAMES) {
  validateSkill(payload, skillName);
}
const payloadSection = (relativePath) => ({ label: payloadLabel(relativePath), text: readPayloadText(payload, relativePath) });
// SKILL.md repeats these sections of the Producer agent. A file-wide error, such as HTML, is reported once.
const sharedSectionErrors = new Set(['Delivery Rules', 'Blockers'].flatMap((heading) => sectionCopyErrors(
  heading, payloadSection(`${AGENTS_PATH}/ai-team-producer.md`), payloadSection(`${SKILL_PATH}/SKILL.md`))));
sharedSectionErrors.forEach((message) => addError(message));
const inventory = walkRepository(REPO_ROOT, '', { entries: [], files: new Set(), directories: new Set() });
validateSingleCopy(inventory, payload);
validateMarketplace(inventory, payload, manifest);
validateLicenseNotice(inventory, payload);
validateMarkdownLinks(inventory, payload);
validatePayloadPaths(payload);
validateLegacyReferences(inventory, payload);

if (errors.length > 0) {
  console.error(`Validation failed with ${errors.length} error${errors.length === 1 ? '' : 's'}:`);
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exitCode = 1;
} else {
  console.log('Validation passed.');
}
