// The layout of the plugin package. Installs copy the plugin root.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const PLUGIN_NAME = 'ai-team-orchestration';
export const SKILL_NAME = 'ai-team-orchestration';
export const PLUGIN_ROOT_PATH = `plugins/${PLUGIN_NAME}`;
export const PLUGIN_ROOT = path.join(REPO_ROOT, ...PLUGIN_ROOT_PATH.split('/'));
export const AGENTS_PATH = 'com.github.copilot/agents';
export const SKILL_PATH = `skills/${SKILL_NAME}`;
export const EXPECTED_AGENT_IDS = Object.freeze([
  'ai-team-dev',
  'ai-team-producer',
  'ai-team-qa',
]);
const SKILL_REFERENCES = Object.freeze([
  'anti-patterns.md',
  'brainstorm-format.md',
  'project-brief-template.md',
  'sprint-plan-template.md',
]);
// The MIT notice of github/awesome-copilot for the material that github/awesome-copilot#2946 added to
// the references. It stays in the skill folder, because a skill install copies only that folder.
export const SKILL_NOTICE = `${SKILL_PATH}/NOTICE`;
// The plugin root is the installed payload. Installs copy every file in it.
export const PLUGIN_FILES = Object.freeze([
  'README.md',
  'plugin.json',
  ...EXPECTED_AGENT_IDS.map((id) => `${AGENTS_PATH}/${id}.md`),
  `${SKILL_PATH}/SKILL.md`,
  ...SKILL_REFERENCES.map((fileName) => `${SKILL_PATH}/references/${fileName}`),
  SKILL_NOTICE,
].sort());
export const PLUGIN_DIRECTORIES = new Set(PLUGIN_FILES.flatMap((file) => {
  const parts = file.split('/');
  return parts.slice(1).map((_, index) => parts.slice(0, index + 1).join('/'));
}));

export function payloadLabel(relativePath) {
  return `${PLUGIN_ROOT_PATH}/${relativePath}`;
}
