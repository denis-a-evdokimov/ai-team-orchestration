// Payload: the files in the plugin root, which an install copies.
import {
  closeSync,
  constants,
  fstatSync,
  lstatSync,
  openSync,
  readFileSync,
  readdirSync,
} from 'node:fs';
import path from 'node:path';

import { PLUGIN_DIRECTORIES, PLUGIN_FILES, PLUGIN_ROOT, PLUGIN_ROOT_PATH, REPO_ROOT, payloadLabel } from './layout.mjs';
import { assertManagedDirectory, createRootInfo } from './path-safety.mjs';
import { addError } from './report.mjs';
// Keep a byte order mark visible: the Awesome Copilot gates reject a manifest that starts with one.
const UTF8_DECODER = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
// O_NONBLOCK keeps a named pipe from blocking the open on POSIX systems.
const OPEN_READ_FLAGS = constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0);
const PAYLOAD_FILE_MAX_BYTES = 5 * 1024 * 1024;

function decodePayloadText(buffer) {
  try {
    return UTF8_DECODER.decode(buffer).replace(/\r\n?/g, '\n');
  } catch {
    return null;
  }
}

// Checks and reads a file through one descriptor, so that the check and the read see the same file.
export function readCheckedFile(absolutePath, rejectReason) {
  let descriptor;
  try {
    descriptor = openSync(absolutePath, OPEN_READ_FLAGS);
    const reason = rejectReason(fstatSync(descriptor));
    return reason ? { reason } : { buffer: readFileSync(descriptor) };
  } catch (error) {
    return { error: error.code ?? error.message };
  } finally {
    if (descriptor !== undefined) {
      closeSync(descriptor);
    }
  }
}

function payloadRejectReason(fileStat) {
  if (!fileStat.isFile()) {
    return 'must be a regular file or directory.';
  }
  if (fileStat.nlink !== 1) {
    return 'must not be hard-linked.';
  }
  return fileStat.size > PAYLOAD_FILE_MAX_BYTES ? `exceeds the ${PAYLOAD_FILE_MAX_BYTES}-byte file limit.` : null;
}

// Payload: every installed file must be an expected, regular, non-linked UTF-8 file.
// Later checks read plugin files only through the vetted payload map.

function collectPayloadFiles(directory, relativeDirectory, files) {
  for (const name of readdirSync(directory).sort()) {
    const relativePath = relativeDirectory ? `${relativeDirectory}/${name}` : name;
    const absolutePath = path.join(directory, name);
    const entryStat = lstatSync(absolutePath);
    if (entryStat.isSymbolicLink()) {
      addError(`${payloadLabel(relativePath)} must not be a symbolic link, junction, or reparse point.`);
    } else if (entryStat.isDirectory() && PLUGIN_DIRECTORIES.has(relativePath)) {
      collectPayloadFiles(absolutePath, relativePath, files);
    } else if (entryStat.isDirectory()) {
      addError(`${payloadLabel(relativePath)} is not part of the plugin file set. Installs copy every file in ${PLUGIN_ROOT_PATH}.`);
    } else if (!entryStat.isFile()) {
      addError(`${payloadLabel(relativePath)} must be a regular file or directory.`);
    } else {
      files.push(relativePath);
    }
  }
  return files;
}

function readPayloadFile(payload, relativePath) {
  const label = payloadLabel(relativePath);
  const { buffer, reason, error } = readCheckedFile(path.join(PLUGIN_ROOT, ...relativePath.split('/')), payloadRejectReason);
  const contents = buffer ? decodePayloadText(buffer) : null;
  if (error) {
    addError(`${label} could not be read (${error}).`);
  } else if (reason) {
    addError(`${label} ${reason}`);
  } else if (contents === null) {
    addError(`${label} is not valid UTF-8.`);
  } else if (contents.startsWith('\uFEFF')) {
    addError(`${label} must not start with a UTF-8 byte order mark.`);
  } else {
    payload.set(relativePath, contents);
  }
}

export function validatePayload() {
  const payload = new Map();
  try {
    assertManagedDirectory(createRootInfo(REPO_ROOT, 'Repository root'), PLUGIN_ROOT_PATH, PLUGIN_ROOT_PATH);
  } catch (error) {
    addError(error.message);
    return payload;
  }

  const expectedFiles = new Set(PLUGIN_FILES);
  const candidates = collectPayloadFiles(PLUGIN_ROOT, '', []);
  for (const relativePath of candidates.filter((file) => !expectedFiles.has(file))) {
    addError(`${payloadLabel(relativePath)} is not part of the plugin file set. Installs copy every file in ${PLUGIN_ROOT_PATH}.`);
  }
  for (const relativePath of candidates.filter((file) => expectedFiles.has(file))) {
    readPayloadFile(payload, relativePath);
  }
  for (const relativePath of PLUGIN_FILES.filter((file) => !candidates.includes(file))) {
    addError(`${payloadLabel(relativePath)} is missing or is not a regular file.`);
  }
  return payload;
}
export function readPayloadText(payload, relativePath) {
  return payload.get(relativePath) ?? null;
}
