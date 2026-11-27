# Project Architecture Rules

- Keep AI Gateway calls and prompts inside validated TanStack server-function handlers so customer descriptions and gateway credentials stay server-side.
- Keep the troubleshooting experience in its own route and call the validated recommendation function with useServerFn, so the interaction stays addressable while AI execution remains server-side.