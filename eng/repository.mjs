// Repository files: the inventory of the checkout and the text of its files.
import { createHash } from 'node:crypto';
import { readdirSync } from 'node:fs';
import path from 'node:path';

import { PLUGIN_ROOT } from './layout.mjs';
import { isContainedPath } from './path-safety.mjs';
import { readCheckedFile, readPayloadText } from './payload.mjs';
import { addError } from './report.mjs';
export function normalizedText(buffer) {
  return buffer.toString('utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
}

// Plugin files are read only through the vetted payload map.

export function walkRepository(directory, relativeDirectory, inventory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (relativeDirectory === '' && (entry.name === '.git' || entry.name === 'node_modules')) {
      continue;
    }

    const relativePath = relativeDirectory ? `${relativeDirectory}/${entry.name}` : entry.name;
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      inventory.directories.add(relativePath);
      walkRepository(absolutePath, relativePath, inventory);
    } else {
      inventory.entries.push({ absolutePath, relativePath, isFile: entry.isFile() });
      if (entry.isFile()) {
        inventory.files.add(relativePath);
      }
    }
  }
  return inventory;
}

export function pluginRelativePath(absolutePath) {
  return isContainedPath(PLUGIN_ROOT, absolutePath, false)
    ? path.relative(PLUGIN_ROOT, absolutePath).split(path.sep).join('/')
    : null;
}

const unreadableEntries = new Set();

export function reportUnreadable(entry, error) {
  if (!unreadableEntries.has(entry.relativePath)) {
    unreadableEntries.add(entry.relativePath);
    addError(`${entry.relativePath} could not be read (${error}).`);
  }
}

// Returns the text of a repository file. A plugin file is returned only if it passed the payload checks.
export function entryText(entry, payload) {
  const relativePath = pluginRelativePath(entry.absolutePath);
  if (relativePath !== null) {
    return readPayloadText(payload, relativePath);
  }
  if (!entry.isFile) {
    return null;
  }
  const { buffer, error } = readCheckedFile(entry.absolutePath, (fileStat) => (fileStat.isFile() ? null : 'skipped'));
  if (error) {
    reportUnreadable(entry, error);
  }
  return buffer ? buffer.toString('utf8') : null;
}

export function contentHash(text) {
  return createHash('sha256').update(text, 'utf8').digest('hex');
}
