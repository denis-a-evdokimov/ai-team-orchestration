// The errors of all checks. eng/validate.mjs prints them and sets the exit code.
export const errors = [];

export function addError(message) {
  errors.push(message);
}
