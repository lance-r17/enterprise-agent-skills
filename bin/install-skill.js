#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const [, , command, skillName] = process.argv;

if (command !== 'add' || !skillName) {
  console.error('\n❌ Usage: npx install-skill add <skill-name>\n');
  console.error('Available skills: create-skill, hello-world');
  process.exit(1);
}

// Path where the skills are located inside this repository
const sourcePath = path.join(__dirname, '..', 'skills', skillName);

// Target path in the consumer's repository (e.g. their frontend project)
const targetPath = path.join(process.cwd(), '.agents', 'skills', skillName);

if (!fs.existsSync(sourcePath)) {
  console.error(`\n❌ Skill '${skillName}' not found in the enterprise registry.\n`);
  process.exit(1);
}

try {
  // Ensure the target directory exists and copy the skill content
  fs.cpSync(sourcePath, targetPath, { recursive: true });
  console.log(`\n✅ Successfully installed the '${skillName}' skill!`);
  console.log(`📁 Location: .agents/skills/${skillName}/SKILL.md\n`);
} catch (err) {
  console.error(`\n❌ Failed to install skill: ${err.message}\n`);
}
