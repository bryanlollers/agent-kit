# Architecture Review — supporting structures

## 14. Test architecture

- Assess whether architectural boundaries support appropriate isolated testing.
- Identify test infrastructure that unnecessarily couples unrelated features.
- Identify global fixtures and setup that obscure feature dependencies.
- Identify excessive reliance on internal implementation details across module boundaries.
- Assess whether integration tests exercise actual architectural contracts.
- Identify duplicated testing infrastructure without distinct responsibilities.
- Preserve meaningful coverage and necessary integration boundaries.

## 15. Configuration architecture

- Require clear ownership of application, environment and feature configuration.
- Identify conflicting configuration sources and duplicated authoritative values.
- Identify environment-specific behavior scattered across unrelated modules.
- Identify configuration dependencies that obscure initialization requirements.
- Identify unnecessary configuration layers and speculative options.
- Preserve deployment, security and framework-required configuration boundaries.
