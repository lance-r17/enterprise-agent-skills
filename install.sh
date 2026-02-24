#!/bin/bash
# Simple shell script alternative to install skills without Node/npx

SKILL=$1

if [ -z "$SKILL" ]; then
  echo "Usage: ./install.sh <skill-name>"
  echo "Available skills: frontend-expert"
  exit 1
fi

TARGET_DIR=".agents/skills/$SKILL"
mkdir -p "$TARGET_DIR"

echo "Downloading skill [$SKILL] from enterprise Github..."

# In a real enterprise setup, you would use curl with a PAT (Personal Access Token)
# Example: curl -H "Authorization: token $GITHUB_PAT" -o "$TARGET_DIR/SKILL.md" -L "https://git.internal.com/raw/my-app/agent-skills/main/skills/$SKILL/SKILL.md"

# For this local mock, we just echo a success statement:
echo "✅ Skill $SKILL installed locally in $TARGET_DIR (mock)"
