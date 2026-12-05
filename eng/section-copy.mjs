// SKILL.md repeats a guidance section of the Producer agent. An agent that coordinates from the skill
// alone reads only SKILL.md, and a plugin cannot share one file between an agent and a skill.
// This check keeps the two copies identical. It fails closed: the files contain no HTML, each file has
// one exact heading line outside code blocks, no other line names the section, and the section is only a
// bullet list. Thus a code fence or a heading in another form cannot hide a difference. Like the other
// checks, it finds mistakes in reviewed changes; it is no defense against deliberate obfuscation, for
// example look-alike characters.

const BLANK = /^[ \t]*$/;
const LIST_ITEM = /^- \S/;
// A list item, or an indented continuation line of a list item.
const LIST_LINE = /^(?:- \S| {2,}\S)/;
// A heading of level 1 or 2 ends the section.
const SECTION_END = /^#{1,2}(?:[ \t]|$)/;
// A code fence: up to three spaces, then three or more backticks or tildes.
const FENCE = /^ {0,3}(`{3,}|~{3,})(.*)$/;
// Block-quote and list markers before the content of a line.
const CONTAINER_PREFIX = /^(?:[ \t]*(?:>|[-*+](?=[ \t])|\d{1,9}[.)](?=[ \t])))*[ \t]*/;
const ATX_HEADING = /^#{1,6}(?:[ \t]|$)/;
const SETEXT_UNDERLINE = /^ {0,3}(?:=+|-+)[ \t]*$/;

function opensFence(match) {
  return match !== null && !(match[1][0] === '`' && match[2].includes('`'));
}

function closesFence(match, fence) {
  return match !== null && match[1][0] === fence[0] && match[1].length >= fence.length && BLANK.test(match[2]);
}

// Returns, for each line, whether a fenced code block contains it. An unclosed fence runs to the end.
function fencedLines(lines) {
  let fence = null;
  return lines.map((line) => {
    const match = FENCE.exec(line);
    if (fence === null) {
      fence = opensFence(match) ? match[1] : null;
      return fence !== null;
    }
    if (closesFence(match, fence)) {
      fence = null;
    }
    return true;
  });
}

// A line names the section when its letters spell the section name, for example "- Blockers:" or
// "## _Blockers_", or when it is a heading that contains the name, for example "## [Blockers](#x)".
function namesSection(line, nextLine, heading) {
  const letters = (text) => text.replace(/[^\p{L}]/gu, '').toLowerCase();
  const isHeading = ATX_HEADING.test(line.replace(CONTAINER_PREFIX, ''))
    || (!BLANK.test(line) && SETEXT_UNDERLINE.test(nextLine ?? ''));
  return letters(line) === letters(heading)
    || (isHeading && new RegExp(`(?<!\\p{L})${heading}(?!\\p{L})`, 'iu').test(line));
}

// HTML blocks and comments can hide a fence or a heading from a line-based check.
function htmlErrors(label, lines) {
  return lines.flatMap((line, index) => (line.includes('<!--') || line.replace(CONTAINER_PREFIX, '').startsWith('<')
    ? [`${label} line ${index + 1} has HTML, which this check cannot read. The file must not contain HTML.`]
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

function otherNameErrors(label, lines, headingIndex, heading) {
  return lines.flatMap((line, index) => (index !== headingIndex && namesSection(line, lines[index + 1], heading)
    ? [`${label} line ${index + 1} also names the "${heading}" section. Keep one heading, exactly "## ${heading}".`]
    : []));
}

function listErrors(label, body, firstLineNumber, heading) {
  const first = body.findIndex((line) => !BLANK.test(line));
  const start = first !== -1 && !LIST_ITEM.test(body[first])
    ? [`${label} line ${firstLineNumber + first}: the "## ${heading}" section must start with a "- " list item.`]
    : [];
  return [...start, ...body.flatMap((line, index) => (BLANK.test(line) || LIST_LINE.test(line)
    ? []
    : [`${label} line ${firstLineNumber + index} is not part of a bullet list. The "## ${heading}" section may contain only a bullet list.`]))];
}

// Returns the errors and the section lines of one file.
function readSection(label, text, heading) {
  const lines = text.split('\n');
  const html = htmlErrors(label, lines);
  if (html.length > 0) {
    return { errors: html };
  }
  const fenced = fencedLines(lines);
  const starts = lines.flatMap((line, index) => (line === `## ${heading}` && !fenced[index] ? [index] : []));
  if (starts.length !== 1) {
    return { errors: [`${label} must contain exactly one line "## ${heading}" outside code blocks; it contains ${starts.length}.`] };
  }
  const end = lines.findIndex((line, index) => index > starts[0] && !fenced[index] && SECTION_END.test(line));
  const body = lines.slice(starts[0] + 1, end === -1 ? lines.length : end);
  const section = withoutBlankEnds(body);
  const errors = [
    ...otherNameErrors(label, lines, starts[0], heading),
    ...listErrors(label, body, starts[0] + 2, heading),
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