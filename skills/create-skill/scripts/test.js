#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('--- Starting Dry-Run Test for create-skill ---');

// Define a temporary scratch directory for our dummy skill
const testDir = path.join(__dirname, '..', '..', '..', '.agents', 'test-dummy-skill');

if (fs.existsSync(testDir)) {
  console.log(`Cleaning up old test directory at ${testDir}`);
  fs.rmSync(testDir, { recursive: true, force: true });
}

// Ensure the directory exists
fs.mkdirSync(testDir, { recursive: true });

// 1. Generate a dummy SKILL.md imitating what an agent would write
const dummySkillContent = `---
name: dummy-skill
description: A dummy skill used for dry-run testing
---

# Dummy Skill

This is a test.
`;
fs.writeFileSync(path.join(testDir, 'SKILL.md'), dummySkillContent);
console.log('✅ Generated dummy SKILL.md');

// 2. Run the validation script against the dummy directory
const verifyScript = path.join(__dirname, 'verify-structure.js');

try {
  console.log(`Running structural validation script: ${verifyScript}`);

  // We run it synchronously to catch the error code if it fails
  const output = execSync(`node "${verifyScript}" "${testDir}"`, { encoding: 'utf-8' });

  console.log('\n--- Output from Validation ---');
  console.log(output);
  console.log('--- End Output ---');
  console.log('✅ Dry-Run Test Passed!');

} catch (error) {
  console.error('\n❌ Dry-Run Test Failed!');
  console.error('Validation script returned an error:');
  console.error(error.stdout);
  console.error(error.stderr);

  // Clean up if it failed
  fs.rmSync(testDir, { recursive: true, force: true });
  process.exit(1);
}

// Clean up if it succeeded
fs.rmSync(testDir, { recursive: true, force: true });
console.log('✅ Cleaned up test directory.');
