# Enterprise AI Agent Skills Repository

This is a sample project demonstrating how to host and distribute AI Agent skills entirely within an internal enterprise network (without publishing to the public NPM registry).

## How to consume these skills in another project

Assuming this repository is hosted internally at `git@git.internal.com:my-company/agent-skills.git`, here are the different ways developers can install skills into their local projects:

### Available Skills
*   `frontend-expert`: Guidelines and context for building React components with Tailwind CSS.
*   `create-skill`: An interactive skill to help you rapidly scaffold and generate new agent skills in this repository.
*   `hello-world`: Prints Hello World as ASCII art followed by operating system details.

### Approach 1: Execute npx directly from Git (Recommended CLI way)
Developers can run NPM's executor against the git URL. No npm publishing is required!

```bash
npx git+ssh://git@git.internal.com:my-company/agent-skills.git add <skill-name>
```

*To test this locally in this exact folder, run:*
```bash
npx ./ add frontend-expert
```

### Approach 2: Use npx degit (No CLI logic needed)
If you don't want to maintain the `bin/install-skill.js` script, you can just use `degit` to pull the specific folder from Git.

```bash
npx degit git.internal.com:my-company/agent-skills/skills/frontend-expert .agents/skills/frontend-expert
```

### Approach 3: Git Submodules (Recommended for version locking)
If developers want their `frontend-expert` skill to automatically get updates when the central team modifies this repository, they can add this whole repo as a submodule.

```bash
git submodule add git@git.internal.com:my-company/agent-skills.git .agents/enterprise-skills
```

### Approach 4: Raw cURL script
You can host the `install.sh` in this repo and have developers run:

```bash
curl -s https://git.internal.com/raw/my-company/agent-skills/main/install.sh | bash -s frontend-expert
```
