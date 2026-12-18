# factory-pilot

A small Node.js service used to test the [software factory](https://github.com/faixanpervaix/software-factory) paved road end to end. It has no dependencies.

## How work flows

1. A PRD becomes a **Feature** issue (use the Feature template).
2. The spec, plan and tasks are approved (**Gate 1**), and each task becomes a **Task** issue.
3. Each task is delivered in one PR. CI and security checks must pass before it can merge (**Gate 2**).
4. Merging to `main` deploys to `dev`, then `staging`, then waits for approval before `prod` (**Gate 3**).

## Local development

```bash
npm start      # http://localhost:3000/health
npm run lint
npm test
```

## Pipeline

See [.github/workflows/pipeline.yml](.github/workflows/pipeline.yml). The reusable workflows it calls live in the factory repo. Deploys are placeholders (`echo`) until a cloud is connected.
