// Links: local Markdown links, and paths in plugin Markdown that can leave the installed plugin.
import path from 'node:path';

import { PLUGIN_DIRECTORIES, PLUGIN_ROOT, PLUGIN_ROOT_PATH, REPO_ROOT, payloadLabel } from './layout.mjs';
import { isContainedPath } from './path-safety.mjs';
import { addError } from './report.mjs';
import { entryText, pluginRelativePath } from './repository.mjs';
// Fail-closed path checks for plugin Markdown. They read the whole text, code included, so that
// no link syntax can hide a path that leaves the installed plugin. Each form also matches when it
// is percent-encoded or written as an HTML character reference.
const ENCODED_DOT = String.raw`(?:\.|%2e|&#0*46;|&#x0*2e;|&period;)`;
const ENCODED_SLASH = String.raw`(?:[\\/]|%2f|%5c|&#0*47;|&#x0*2f;|&sol;|&#0*92;|&#x0*5c;|&bsol;)`;
// A parent segment is `..` that is not part of a longer name, followed by a slash or by the end of a path.
const PARENT_PATH = new RegExp(String.raw`(?<![\w.~%;-])${ENCODED_DOT}${ENCODED_DOT}(?=${ENCODED_SLASH}|[)\]>"'\s#?]|$)`, 'im');
const ROOT_RELATIVE_PATH = new RegExp(String.raw`(?:\]\(\s*<?\s*|\]:\s*<?\s*|=\s*["']?\s*)${ENCODED_SLASH}(?!${ENCODED_SLASH})`, 'i');

// Link forms. The check reads them in the raw text, code examples included: a scan that skips code
// must agree with the Markdown parser of every client, and a difference can hide a link. In plugin
// Markdown, a URL attribute counts also outside a well-formed tag, for the same reason. As in the HTML
// tokenizer, an attribute name follows white space, a slash or a quote, only ASCII white space can
// surround `=`, and an unquoted value ends only at ASCII white space or `>`. A name in the path of a
// full URL, as in `https://example.com/src=x`, is not an attribute. A link ends only at ASCII white
// space or an ASCII control character, never at other white space such as U+00A0. Thus the patterns
// that end a link do not use `\s`.
const URL_ATTRIBUTE = /(?<=[\s/"'])(?<![A-Za-z][A-Za-z0-9+.-]*:\/\/[^\x00-\x20"'<>]*)(action|background|cite|data|formaction|href|poster|src|srcset|xlink:href)[\t\n\f\r ]*=[\t\n\f\r ]*(?:"([^"]*)"|'([^']*)'|([^\t\n\f\r "'>][^\t\n\f\r >]*))/gi;
const HTML_TAG = /<[A-Za-z](?:[^<>"']|"[^"]*"|'[^']*')*>/g;
// CommonMark allows spaces, tabs and one line break before a destination.
const INLINE_LINK_START = /\]\([ \t]*(?:\n[ \t]*)?/g;
const ANGLE_DESTINATION_AT = /<[^<>\n]*>/y;
const ESCAPABLE = /[!-/:-@[-`{-~]/;
const DESTINATION_END = /[\x00-\x20\x7F]/;
// Reference definitions, also inside block quotes and list items, and with escaped brackets in the label.
const REFERENCE_DEFINITION = /^(?:[ \t>]|[-*+][ \t]|\d{1,9}[.)][ \t])*\[(?:\\.|[^\\\]])+\]:[ \t]*\n?[ \t>]*(<[^>\n]*>|[^\x00-\x20\x7F]+)/gm;
// An autolink, such as `<https://example.com>`. Its content is literal.
const AUTOLINK = /<([A-Za-z][A-Za-z0-9+.-]{1,31}:[^\x00-\x20\x7F<>]*)>/g;
// A file URL or a Windows drive path, also a drive-relative one such as `C:notes.md`. It never points
// into an installed plugin.
const LOCAL_FILE_DESTINATION = /^(?:file:|[A-Za-z]:)/i;

// Returns the end of an inline link destination without angle brackets. It ends at a space, at an
// ASCII control character, or at a `)` that closes no `(`. An escaped parenthesis does not count.
function rawDestinationEnd(text, begin) {
  let depth = 0;
  let index = begin;
  while (index < text.length && !DESTINATION_END.test(text[index])) {
    const character = text[index];
    if (character === '\\' && ESCAPABLE.test(text[index + 1] ?? '')) {
      index += 1;
    } else if (character === '(') {
      depth += 1;
    } else if (character === ')') {
      if (depth === 0) {
        break;
      }
      depth -= 1;
    }
    index += 1;
  }
  return index;
}

function inlineDestinations(text) {
  return [...text.matchAll(INLINE_LINK_START)].map((start) => {
    const begin = start.index + start[0].length;
    ANGLE_DESTINATION_AT.lastIndex = begin;
    const angle = ANGLE_DESTINATION_AT.exec(text);
    return angle ? angle[0] : text.slice(begin, rawDestinationEnd(text, begin));
  });
}

// Reads the candidate URLs of a srcset value. A URL can contain commas, for example a data URL.
// ASCII white space separates the parts.
function srcsetUrls(value) {
  const urls = [];
  let rest = value;
  while (rest.replace(/^[\t\n\f\r ,]+/, '') !== '') {
    rest = rest.replace(/^[\t\n\f\r ,]+/, '');
    const url = /^[^\t\n\f\r ]+/.exec(rest)[0];
    const trimmedUrl = url.replace(/,+$/, '');
    urls.push(trimmedUrl);
    rest = rest.slice(url.length);
    if (trimmedUrl === url) {
      const comma = rest.indexOf(',');
      rest = comma === -1 ? '' : rest.slice(comma + 1);
    }
  }
  return urls;
}

// Named character references that can change a path.
const NAMED_REFERENCES = new Map(Object.entries({
  amp: '&', apos: "'", bsol: '\\', colon: ':', comma: ',', gt: '>', lt: '<', newline: '\n', num: '#',
  percnt: '%', period: '.', quest: '?', quot: '"', sol: '/', tab: '\t',
}));
// A character reference. A browser also decodes numeric references with more digits than CommonMark.
const CHARACTER_REFERENCE = /&(?:#(\d+)|#[xX]([0-9A-Fa-f]+)|([A-Za-z][A-Za-z0-9]{1,31}));/g;
// A backslash escape or a character reference. A Markdown client decodes both in one pass.
const ESCAPE_OR_REFERENCE = /\\([!-/:-@[-`{-~])|&(?:#(\d+)|#[xX]([0-9A-Fa-f]+)|([A-Za-z][A-Za-z0-9]{1,31}));/g;

function decodeReference(reference, decimal, hex, name) {
  if (name !== undefined) {
    return NAMED_REFERENCES.get(name.toLowerCase()) ?? reference;
  }
  const codePoint = Number.parseInt(decimal ?? hex, decimal === undefined ? 16 : 10);
  return codePoint > 0 && codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : '\uFFFD';
}

// HTML decodes character references only. A backslash stays.
function decodeHtml(text) {
  return text.replace(CHARACTER_REFERENCE, decodeReference);
}

function unescapeMarkdown(text) {
  return text.replace(ESCAPE_OR_REFERENCE, (match, escaped, decimal, hex, name) => (
    escaped === undefined ? decodeReference(match, decimal, hex, name) : escaped));
}

function attributeDestinations(text) {
  return [...text.matchAll(URL_ATTRIBUTE)].flatMap((match) => {
    // A browser decodes character references before it splits srcset candidates.
    const value = decodeHtml(match[2] ?? match[3] ?? match[4]);
    return match[1].toLowerCase() === 'srcset' ? srcsetUrls(value) : [value];
  });
}

function markdownLinkDestinations(text) {
  const definitions = [...text.matchAll(REFERENCE_DEFINITION)].map((match) => match[1]);
  const destinations = [...definitions, ...inlineDestinations(text)].map((destination) => unescapeMarkdown(
    destination.startsWith('<') && destination.endsWith('>') ? destination.slice(1, -1) : destination));
  return [...destinations, ...[...text.matchAll(AUTOLINK)].map((match) => match[1])];
}

// Returns a target as a URL parser reads it: without tabs and line breaks, and without ASCII control
// characters and spaces at its ends. Other white space, such as U+00A0, stays.
function urlParserView(destination) {
  const value = destination.replace(/[\t\n\r]/g, '');
  let start = 0;
  let end = value.length;
  while (start < end && value.charCodeAt(start) <= 0x20) {
    start += 1;
  }
  while (end > start && value.charCodeAt(end - 1) <= 0x20) {
    end -= 1;
  }
  return value.slice(start, end);
}

// Every link form counts, also in a code example. Thus an example uses an existing target or a full URL.
// Repository Markdown reads URL attributes only in HTML tags, so that code such as `data = x` is not a link.
function markdownDestinations(markdown, inPlugin) {
  const text = markdown.replace(/\r\n?/g, '\n');
  const attributes = inPlugin
    ? attributeDestinations(text)
    : [...text.matchAll(HTML_TAG)].flatMap((tag) => attributeDestinations(tag[0]));
  return [...attributes, ...markdownLinkDestinations(text)].map(urlParserView);
}

function isExternalDestination(destination) {
  return !destination
    || destination.startsWith('#')
    || destination.startsWith('//')
    || /^[A-Za-z][A-Za-z0-9+.-]*:/.test(destination);
}

function linkTargetExists(inventory, payload, resolvedPath, inPlugin) {
  if (inPlugin) {
    const relativePath = path.relative(PLUGIN_ROOT, resolvedPath).split(path.sep).join('/');
    return relativePath === '' || payload.has(relativePath) || PLUGIN_DIRECTORIES.has(relativePath);
  }
  const relativePath = path.relative(REPO_ROOT, resolvedPath).split(path.sep).join('/');
  return relativePath === '' || inventory.files.has(relativePath) || inventory.directories.has(relativePath);
}

function decodeLinkPath(entry, destination) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(destination.split(/[?#]/, 1)[0]);
  } catch {
    decodedPath = null;
  }
  if (decodedPath === null || decodedPath.includes('\0')) {
    addError(`${entry.relativePath} has an invalid encoded Markdown link: ${destination}`);
    return null;
  }
  return decodedPath;
}

function validateLink(entry, destination, inventory, payload) {
  const decodedPath = decodeLinkPath(entry, destination);
  if (decodedPath === null) {
    return;
  }

  const inPlugin = pluginRelativePath(entry.absolutePath) !== null;
  const rootRelative = decodedPath.startsWith('/');
  if (inPlugin && rootRelative) {
    addError(`${entry.relativePath} has a root-relative link, which installed copies cannot resolve: ${destination}`);
    return;
  }

  const resolvedPath = rootRelative
    ? path.join(REPO_ROOT, ...decodedPath.split('/'))
    : path.resolve(path.dirname(entry.absolutePath), decodedPath);
  const allowedRoot = inPlugin ? PLUGIN_ROOT : REPO_ROOT;
  if (!isContainedPath(allowedRoot, resolvedPath, true)) {
    addError(inPlugin
      ? `${entry.relativePath} links outside ${PLUGIN_ROOT_PATH}, which installed copies do not contain: ${destination}`
      : `${entry.relativePath} has an unresolved relative Markdown link: ${destination}`);
  } else if (!linkTargetExists(inventory, payload, resolvedPath, inPlugin)) {
    addError(`${entry.relativePath} has an unresolved relative Markdown link: ${destination}`);
  }
}

export function validateMarkdownLinks(inventory, payload) {
  for (const entry of inventory.entries.filter((candidate) => candidate.relativePath.endsWith('.md'))) {
    const contents = entryText(entry, payload);
    const inPlugin = pluginRelativePath(entry.absolutePath) !== null;
    const destinations = contents === null ? [] : markdownDestinations(contents, inPlugin);
    for (const destination of destinations) {
      if (inPlugin && LOCAL_FILE_DESTINATION.test(destination)) {
        addError(`${entry.relativePath} has a local file link, which installed copies cannot resolve: ${destination}`);
      } else if (!isExternalDestination(destination)) {
        validateLink(entry, destination, inventory, payload);
      }
    }
  }
}

export function validatePayloadPaths(payload) {
  for (const [relativePath, text] of [...payload].filter(([file]) => file.endsWith('.md'))) {
    const contents = `${text}\n${decodeHtml(text)}\n${unescapeMarkdown(text)}`;
    if (PARENT_PATH.test(contents)) {
      addError(`${payloadLabel(relativePath)} contains a parent-directory path, which can leave the installed plugin. Plugin Markdown must not contain one, also not in code.`);
    }
    if (ROOT_RELATIVE_PATH.test(contents)) {
      addError(`${payloadLabel(relativePath)} contains a root-relative link target, which installed copies cannot resolve.`);
    }
  }
}
