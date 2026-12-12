// Manifest: plugin.json, with Agent Plugins 1.0 fields only.
import { PLUGIN_NAME, payloadLabel } from './layout.mjs';
import { readPayloadText } from './payload.mjs';
import { addError } from './report.mjs';
const AGENT_PLUGIN_SCHEMA_URL = 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json';
const AGENT_PLUGIN_FIELDS = new Set([
  '$schema',
  'name',
  'version',
  'description',
  'author',
  'homepage',
  'repository',
  'license',
  'keywords',
  'extensions',
]);
const AGENT_PLUGIN_AUTHOR_FIELDS = new Set(['name', 'email', 'url']);
const SLUG_PATTERN = /^[a-z0-9-]+$/;
const SEMVER_PATTERN = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-(?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*)(?:\.(?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*))*)?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/;

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim() !== '';
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

// Manifest: Agent Plugins 1.0 fields only.

function loadManifest(payload) {
  const contents = readPayloadText(payload, 'plugin.json');
  if (contents === null) {
    return null;
  }

  let manifest;
  try {
    manifest = JSON.parse(contents);
  } catch (error) {
    addError(`${payloadLabel('plugin.json')} is not valid JSON: ${error.message}`);
    return null;
  }
  if (!isPlainObject(manifest)) {
    addError(`${payloadLabel('plugin.json')} must contain a JSON object.`);
    return null;
  }
  return manifest;
}

function validateManifestIdentity(manifest, label) {
  for (const field of Object.keys(manifest).filter((key) => !AGENT_PLUGIN_FIELDS.has(key))) {
    addError(`${label} top-level field "${field}" is not part of Agent Plugins 1.0.`);
  }
  if (manifest.$schema !== AGENT_PLUGIN_SCHEMA_URL) {
    addError(`${label} field "$schema" must be exactly "${AGENT_PLUGIN_SCHEMA_URL}".`);
  }
  if (manifest.name !== PLUGIN_NAME) {
    addError(`${label} field "name" must be exactly "${PLUGIN_NAME}".`);
  }
}

function validateManifestStrings(manifest, label) {
  for (const field of ['description', 'version', 'repository', 'license']) {
    if (!isNonEmptyString(manifest[field])) {
      addError(`${label} field "${field}" must be a non-empty string.`);
    }
  }
  if (typeof manifest.description === 'string' && manifest.description.length > 500) {
    addError(`${label} field "description" must not exceed 500 characters.`);
  }
  if (typeof manifest.version === 'string' && !SEMVER_PATTERN.test(manifest.version)) {
    addError(`${label} version "${manifest.version}" is not valid SemVer.`);
  }
}

function validateManifestLinks(manifest, label) {
  if (isNonEmptyString(manifest.repository) && !manifest.repository.startsWith('https://github.com/')) {
    addError(`${label} field "repository" must be an https://github.com/ URL.`);
  }
  if (manifest.homepage !== undefined && !isNonEmptyString(manifest.homepage)) {
    addError(`${label} field "homepage" must be a non-empty string when present.`);
  }
  if (manifest.extensions !== undefined
    && (!isPlainObject(manifest.extensions) || !Object.values(manifest.extensions).every(isPlainObject))) {
    addError(`${label} field "extensions" must map namespaces to objects.`);
  }
}

function isValidKeyword(keyword) {
  return typeof keyword === 'string'
    && keyword.length >= 1
    && keyword.length <= 30
    && SLUG_PATTERN.test(keyword);
}

function validateManifestPeople(manifest, label) {
  const { keywords, author } = manifest;
  if (!Array.isArray(keywords) || keywords.length === 0 || keywords.length > 10 || !keywords.every(isValidKeyword)) {
    addError(`${label} field "keywords" must contain 1-10 lowercase slugs no longer than 30 characters.`);
  }

  const validAuthor = isPlainObject(author)
    && isNonEmptyString(author.name)
    && Object.entries(author).every(([field, value]) => AGENT_PLUGIN_AUTHOR_FIELDS.has(field) && typeof value === 'string');
  if (!validAuthor) {
    addError(`${label} field "author" must be an object with a non-empty name and only string name, email, and url fields.`);
  }
}

// Returns the parsed manifest, or null if it could not be read.
export function validateManifest(payload) {
  const manifest = loadManifest(payload);
  if (!manifest) {
    return null;
  }

  const label = payloadLabel('plugin.json');
  validateManifestIdentity(manifest, label);
  validateManifestStrings(manifest, label);
  validateManifestLinks(manifest, label);
  validateManifestPeople(manifest, label);
  return manifest;
}
