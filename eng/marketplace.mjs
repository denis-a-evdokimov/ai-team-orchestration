// Marketplace: the catalog in .github/plugin/marketplace.json. Its entry must agree with plugin.json.
import { PLUGIN_ROOT_PATH, payloadLabel } from './layout.mjs';
import { addError } from './report.mjs';
import { entryText } from './repository.mjs';
const MARKETPLACE_PATH = '.github/plugin/marketplace.json';
// The registration key of the catalog. Users install the plugin as ai-team-orchestration@<this name>.
const MARKETPLACE_NAME = 'ai-team-orchestration';
// Copilot CLI and VS Code read the first of these catalogs that exists, in this order.
const CATALOG_PATHS = ['marketplace.json', '.plugin/marketplace.json', MARKETPLACE_PATH, '.claude-plugin/marketplace.json'];
const CATALOG_FIELDS = new Set(['name', 'owner', 'metadata', 'plugins']);
const ENTRY_FIELDS = new Set(['name', 'description', 'version', 'source']);
// A relative source resolves in the registered revision or folder. A "pluginRoot" in the metadata changes that.
const ENTRY_SOURCE = `./${PLUGIN_ROOT_PATH}`;
const ENTRY_LABEL = `${MARKETPLACE_PATH} plugin entry`;

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function loadCatalog(inventory, payload) {
  const entry = inventory.entries.find((candidate) => candidate.relativePath === MARKETPLACE_PATH);
  const text = entry ? entryText(entry, payload) : null;
  if (text === null) {
    addError(`${MARKETPLACE_PATH} is missing or is not a regular file.`);
    return null;
  }
  if (text.startsWith('\uFEFF')) {
    addError(`${MARKETPLACE_PATH} must not start with a UTF-8 byte order mark.`);
    return null;
  }

  let catalog;
  try {
    catalog = JSON.parse(text);
  } catch (error) {
    addError(`${MARKETPLACE_PATH} is not valid JSON: ${error.message}`);
    return null;
  }
  if (!isPlainObject(catalog)) {
    addError(`${MARKETPLACE_PATH} must contain a JSON object.`);
    return null;
  }
  return catalog;
}

function validateOtherCatalogs(inventory) {
  const existing = (relativePath) => inventory.directories.has(relativePath)
    || inventory.entries.some((entry) => entry.relativePath === relativePath);
  for (const relativePath of CATALOG_PATHS.filter((candidate) => candidate !== MARKETPLACE_PATH && existing(candidate))) {
    addError(`${relativePath} is a second marketplace catalog. Keep one catalog, in ${MARKETPLACE_PATH}. Copilot CLI and VS Code read the first catalog in this order: ${CATALOG_PATHS.join(', ')}.`);
  }
}

function validateCatalogFields(catalog) {
  for (const field of Object.keys(catalog).filter((key) => !CATALOG_FIELDS.has(key))) {
    addError(`${MARKETPLACE_PATH} has the unsupported field "${field}".`);
  }
  if (catalog.name !== MARKETPLACE_NAME) {
    addError(`${MARKETPLACE_PATH} field "name" must be exactly "${MARKETPLACE_NAME}". Users install the plugin as ai-team-orchestration@${MARKETPLACE_NAME}.`);
  }
  if (!isPlainObject(catalog.owner) || typeof catalog.owner.name !== 'string' || catalog.owner.name.trim() === '') {
    addError(`${MARKETPLACE_PATH} field "owner" must be an object with a non-empty "name".`);
  }
  const { metadata } = catalog;
  if (metadata !== undefined && (!isPlainObject(metadata)
    || Object.keys(metadata).some((key) => key !== 'description') || typeof metadata.description !== 'string')) {
    addError(`${MARKETPLACE_PATH} field "metadata" must be an object with only a "description" string.`);
  }
}

function validateEntry(catalog, manifest) {
  const { plugins } = catalog;
  if (!Array.isArray(plugins) || plugins.length !== 1 || !isPlainObject(plugins[0])) {
    addError(`${MARKETPLACE_PATH} field "plugins" must contain exactly one plugin entry, an object.`);
    return;
  }

  const [entry] = plugins;
  for (const field of Object.keys(entry).filter((key) => !ENTRY_FIELDS.has(key))) {
    addError(`${ENTRY_LABEL} has the unsupported field "${field}". The entry has only ${[...ENTRY_FIELDS].join(', ')}.`);
  }
  if (entry.source !== ENTRY_SOURCE) {
    addError(`${ENTRY_LABEL} field "source" must be exactly "${ENTRY_SOURCE}", so that it serves the plugin root of the registered branch or folder.`);
  }
  // An invalid plugin.json has its own error. Then there is nothing to compare with.
  if (manifest) {
    for (const field of ['name', 'description', 'version'].filter((key) => entry[key] !== manifest[key])) {
      addError(`${ENTRY_LABEL} field "${field}" must equal the ${field} in ${payloadLabel('plugin.json')}: ${JSON.stringify(manifest[field])}, not ${JSON.stringify(entry[field])}.`);
    }
  }
}

export function validateMarketplace(inventory, payload, manifest) {
  validateOtherCatalogs(inventory);
  const catalog = loadCatalog(inventory, payload);
  if (catalog) {
    validateCatalogFields(catalog);
    validateEntry(catalog, manifest);
  }
}
