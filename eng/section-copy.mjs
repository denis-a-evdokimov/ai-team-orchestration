// SKILL.md repeats a guidance section of the Producer agent. An agent that coordinates from the skill
// alone reads only SKILL.md, and a plugin cannot share one file between an agent and a skill.
// This check keeps the two copies identical.

// A section ends at the next heading of level 1 or 2.
const SECTION_END = /^#{1,2}(?:[ \t]|$)/;

function sectionBody(text, heading) {
  const lines = text.split('\n');
  const starts = lines.flatMap((line, index) => (line === `## ${heading}` ? [index] : []));
  if (starts.length !== 1) {
    return { count: starts.length };
  }

  const rest = lines.slice(starts[0] + 1);
  const end = rest.findIndex((line) => SECTION_END.test(line));
  return { count: 1, body: rest.slice(0, end === -1 ? rest.length : end).join('\n').trim() };
}

// source and copy are { label, text } with LF line endings. A null text means that the payload check
// already reported the file.
export function sectionCopyErrors(heading, source, copy) {
  if (source.text === null || copy.text === null) {
    return [];
  }

  const errors = [];
  const bodies = [source, copy].map(({ label, text }) => {
    const { count, body } = sectionBody(text, heading);
    if (count !== 1) {
      errors.push(`${label} must contain exactly one "## ${heading}" section; it contains ${count}.`);
    } else if (body === '') {
      errors.push(`${label} has an empty "## ${heading}" section.`);
    }
    return body;
  });
  if (errors.length === 0 && bodies[0] !== bodies[1]) {
    const sourceLines = bodies[0].split('\n');
    const copyLines = bodies[1].split('\n');
    const index = sourceLines.findIndex((line, lineIndex) => line !== copyLines[lineIndex]);
    const firstDifference = (index === -1 ? sourceLines.length : index) + 1;
    errors.push(`${copy.label} "## ${heading}" section must equal the one in ${source.label}. They differ first in section line ${firstDifference}.`);
  }
  return errors;
}
