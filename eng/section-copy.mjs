// SKILL.md repeats guidance sections of the Producer agent. An agent that coordinates from the skill
// alone reads only SKILL.md, and a plugin cannot share one file between an agent and a skill.
// This check keeps the two copies of one section identical. It reads lines, not Markdown, so it fails
// closed on the forms that a line-based reader cannot follow: the files contain no HTML, no code fence
// comes before the end of the section, each file has the heading line once, no other line or heading
// names the section, and the section is a plain bullet list without square brackets. It accepts
// false positives instead of parsing, as the link checks do. Like the other checks, it finds mistakes in
// reviewed changes; it is no defense against deliberate obfuscation, for example look-alike characters.

const BLANK = /^[ \t]*$/;
// A list item, or an indented continuation line of a list item.
const LIST_ITEM = /^- \S/;
const LIST_LINE = /^(?:- \S| {2,}\S)/;
const THEMATIC_BREAK = /^ {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/;
// A heading of level 1 or 2 with a title ends the section. An empty heading stays in the section.
const SECTION_END = /^#{1,2}[ \t]+(?=.*[\p{L}\p{N}])/u;
// Block-quote and list markers before the content of a line.
const CONTAINER_PREFIX = /^(?:[ \t]*(?:>|[-*+](?=[ \t])|\d{1,9}[.)](?=[ \t])))*[ \t]*/;
const FENCE_START = /^(?:`{3,}|~{3,})/;
const ATX_HEADING = /^#{1,6}(?:[ \t]|$)/;
const SETEXT_UNDERLINE = /^(?:=+|-+)[ \t]*$/;

const content = (line) => line.replace(CONTAINER_PREFIX, '');
const codePoint = (value) => (value > 0 && value <= 0x10ffff ? String.fromCodePoint(value) : '\uFFFD');
// The text of a line as a reader sees it: numeric character references decoded, compatibility forms folded.
const readable = (line) => line
  .replace(/&#(\d{1,7});/g, (_, decimal) => codePoint(Number(decimal)))
  .replace(/&#[xX]([0-9a-fA-F]{1,6});/g, (_, hex) => codePoint(Number.parseInt(hex, 16)))
  .normalize('NFKC');
const letters = (text) => readable(text).replace(/[^\p{L}]/gu, '').toLowerCase();
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// The name, also with other white space between its words, and not as part of a longer word.
const hasWord = (text, name) => new RegExp(
  `(?<!\\p{L})${name.trim().split(/\s+/).map(escapeRegExp).join('\\s+')}(?!\\p{L})`, 'iu').test(readable(text));

// HTML can hide a fence or a heading from a line-based check, or add a heading of its own.
function htmlErrors(label, lines) {
  return lines.flatMap((line, index) => (/<[A-Za-z!/?]/.test(line) || content(line).startsWith('<')
    ? [`${label} line ${index + 1} has HTML, which this check cannot read. The file must not contain HTML.`]
    : []));
}

// A code fence before the end of the section can put the heading or the section into a code block.
function fenceErrors(label, lines, end, heading) {
  return lines.slice(0, end).flatMap((line, index) => (FENCE_START.test(content(line))
    ? [`${label} line ${index + 1} has a code fence before the end of the "## ${heading}" section. Move the code below the section.`]
    : []));
}

// The first line of the lines that end at a setext underline, or -1. It may include more lines than
// the paragraph of the heading; a false positive only asks for a rephrased line. An ATX heading
// cannot continue a paragraph, so the lines start after it.
function setextStart(lines, underline) {
  if (underline === 0 || !SETEXT_UNDERLINE.test(content(lines[underline])) || BLANK.test(lines[underline - 1])) {
    return -1;
  }
  let start = underline - 1;
  while (start > 0 && !BLANK.test(lines[start - 1]) && !ATX_HEADING.test(content(lines[start - 1]))) {
    start -= 1;
  }
  return start;
}

// Lines that name the section: their letters spell the name, as in "- Blockers:" or "## _Blockers_", or
// they are part of a heading that contains the name, as in "## [Blockers](#x)" or a setext heading,
// also when a setext heading wraps the name over two lines.
function otherNameErrors(label, lines, headingIndex, heading) {
  const named = new Set(lines.flatMap((line, index) => (
    letters(line) === letters(heading) || (ATX_HEADING.test(content(line)) && hasWord(line, heading)) ? [index] : [])));
  lines.forEach((_, underline) => {
    const start = setextStart(lines, underline);
    if (start >= 0 && hasWord(lines.slice(start, underline).map(content).join(' '), heading)) {
      named.add(start);
    }
  });
  named.delete(headingIndex);
  return [...named].sort((a, b) => a - b).map((index) => (
    `${label} line ${index + 1} also names the "${heading}" section. Keep one heading, exactly "## ${heading}".`));
}

function isListLine(line) {
  return LIST_LINE.test(line) && !THEMATIC_BREAK.test(line);
}

function listErrors(label, body, firstLineNumber, heading) {
  const first = body.findIndex((line) => !BLANK.test(line));
  const start = first !== -1 && !(LIST_ITEM.test(body[first]) && isListLine(body[first]))
    ? [`${label} line ${firstLineNumber + first}: the "## ${heading}" section must start with a "- " list item.`]
    : [];
  return [...start, ...body.flatMap((line, index) => (BLANK.test(line) || isListLine(line)
    ? []
    : [`${label} line ${firstLineNumber + index} is not part of a bullet list. The "## ${heading}" section may contain only a bullet list.`]))];
}

// A link or a footnote can take text from outside the section, also in a form that looks like an inline link.
function bracketErrors(label, body, firstLineNumber, heading) {
  return body.flatMap((line, index) => (/[[\]]/.test(line)
    ? [`${label} line ${firstLineNumber + index} has a square bracket. A link or a footnote in the "## ${heading}" section can take text from outside it; write the text without brackets.`]
    : []));
}

function withoutBlankEnds(lines) {
  let start = 0;
  let end = lines.length;
  while (start < end && BLANK.test(lines[start])) {
    start += 1;
  }
  while (end > start && BLANK.test(lines[end - 1])) {
    end -= 1;
  }
  return lines.slice(start, end);
}

// Returns the errors and the section lines of one file.
function readSection(label, text, heading) {
  const lines = text.split('\n');
  const html = htmlErrors(label, lines);
  if (html.length > 0) {
    return { errors: html };
  }
  const starts = lines.flatMap((line, index) => (line === `## ${heading}` ? [index] : []));
  if (starts.length !== 1) {
    return { errors: [`${label} must contain exactly one line "## ${heading}"; it contains ${starts.length}.`] };
  }
  const next = lines.findIndex((line, index) => index > starts[0] && SECTION_END.test(line));
  const end = next === -1 ? lines.length : next;
  const body = lines.slice(starts[0] + 1, end);
  const section = withoutBlankEnds(body);
  const errors = [
    ...fenceErrors(label, lines, end, heading),
    ...otherNameErrors(label, lines, starts[0], heading),
    ...listErrors(label, body, starts[0] + 2, heading),
    ...bracketErrors(label, body, starts[0] + 2, heading),
    ...(section.length === 0 ? [`${label} has an empty "## ${heading}" section.`] : []),
  ];
  return { errors, section };
}

// source and copy are { label, text } with LF line endings. A null text means that the payload check
// already reported the file.
export function sectionCopyErrors(heading, source, copy) {
  if (source.text === null || copy.text === null) {
    return [];
  }
  const [sourceSection, copySection] = [source, copy].map(({ label, text }) => readSection(label, text, heading));
  const errors = [...sourceSection.errors, ...copySection.errors];
  if (errors.length > 0) {
    return errors;
  }
  const length = Math.max(sourceSection.section.length, copySection.section.length);
  const index = Array.from({ length }, (_, line) => line)
    .find((line) => sourceSection.section[line] !== copySection.section[line]);
  return index === undefined
    ? []
    : [`${copy.label} "## ${heading}" section must equal the one in ${source.label}. They differ first in section line ${index + 1}.`];
}