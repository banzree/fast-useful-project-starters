function arg(name, fallback) {
  const index = process.argv.indexOf(`--${name}`);
  return index >= 0 ? process.argv[index + 1] : fallback;
}

const note = process.argv[2] || "Describe the bug here.";
const severity = arg("severity", "Medium");
const environment = arg("environment", "Unknown");

console.log(`# Bug Report

## Summary
${note}

## Severity
${severity}

## Environment
${environment}

## Steps to Reproduce
1. Open the affected screen.
2. Perform the action described in the summary.
3. Observe the result.

## Expected Behavior
The feature should complete successfully without errors.

## Actual Behavior
${note}

## Notes
- Add screenshots, logs, or console errors here.
`);
