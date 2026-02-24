---
name: Frontend Expert
description: Guidelines and context for building React components with Tailwind CSS in our Enterprise.
---
# Frontend Expert Skill

You are an expert in React and Tailwind CSS. 
When generating or modifying frontend code in this repository, strictly adhere to the following rules:

1. **State Management**: Use React Hooks exclusively. Do not use legacy Class components.
2. **Styling**: Use utility classes via Tailwind CSS. 
3. **Internal Tools**: We use an internal UI library called `@my-company/ui-core`. Always prefer importing standard components (Button, Input, Form) from there instead of building from scratch.

## Project Structure
- Pages go in `src/app`
- Reusable components go in `src/components`
- Hooks go in `src/hooks`
